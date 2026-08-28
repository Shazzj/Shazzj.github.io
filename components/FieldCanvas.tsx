"use client";

import { useEffect, useRef } from "react";
import {
  bindTarget,
  createPingPong,
  createProgram,
  drawFullscreen,
  FULLSCREEN_VS,
  uniforms,
  type GL,
} from "@/lib/gl/core";
import { FIELD_FS, TRAIL_FS } from "@/lib/gl/shaders";
import { attachPointer, consumeMotion, consumeScroll, pointer, scroll } from "@/lib/pointer";
import { onTick } from "@/lib/ticker";
import { themeValue } from "@/lib/theme";
import { useMediaQuery } from "@/lib/use-media-query";
import { useBootDone } from "./Boot";

/**
 * Roughly how many device pixels the field may shade per frame. This — not the
 * device's reported DPR — is what sets the resolution, so a 5K display renders
 * at a lower effective DPR rather than at a lower frame rate.
 */
const PIXEL_BUDGET = 2_100_000;

/**
 * Phones report a DPR of 3 on a GPU nothing like a desktop's, so they get a
 * smaller budget. Coarse pointer is the useful signal — it catches tablets too,
 * and a touch device cannot paint into the trail anyway.
 */
const TOUCH_PIXEL_BUDGET = 900_000;

/** The trail buffer is a blur of a blur; it does not need to be sharp. */
const TRAIL_SCALE = 0.3;

const TRAIL_UNIFORMS = [
  "uPrev",
  "uTexel",
  "uPointer",
  "uPointerVel",
  "uAspect",
  "uDt",
  "uActive",
] as const;

const FIELD_UNIFORMS = [
  "uTrail",
  "uAspect",
  "uTime",
  "uScroll",
  "uScrollVel",
  "uIntro",
  "uTheme",
  "uParallax",
  "uDepth",
] as const;

function resolution(width: number, height: number) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const budget = window.matchMedia("(pointer: coarse)").matches
    ? TOUCH_PIXEL_BUDGET
    : PIXEL_BUDGET;
  const scale = Math.min(1, Math.sqrt(budget / (width * height * dpr * dpr)));
  return {
    w: Math.max(1, Math.round(width * dpr * scale)),
    h: Math.max(1, Math.round(height * dpr * scale)),
  };
}

/**
 * The page's background, rendered live.
 *
 * A fixed full-viewport canvas behind everything: a lattice of marks with data
 * running through it, and a fluid trail the pointer paints into that lattice so
 * it bends and lights up in accent around the cursor. Scroll translates the
 * whole field and drags the travelling heads, so the background belongs to the
 * page instead of sitting still behind it.
 *
 * Degrades in three steps, and every one lands on something finished:
 *   - no WebGL2      -> nothing renders, the CSS `StaticField` grid stays
 *   - reduced motion -> one static frame, no loop, no pointer response
 *   - otherwise      -> the full thing
 */
export function FieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const bootDone = useBootDone();
  // The render loop reads this ref every frame instead of closing over the
  // value, so the boot screen finishing does not tear down and rebuild the GL
  // context. Written from an effect, never during render.
  const bootRef = useRef(false);
  useEffect(() => {
    bootRef.current = bootDone;
  }, [bootDone]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // `alpha: false` means the drawing buffer starts opaque black, so any path
    // that bails after the context exists has to take the canvas out of the
    // picture — otherwise a failed shader shows up as a black page.
    const giveUp = () => {
      canvas.style.display = "none";
    };

    const gl: GL | null = canvas.getContext("webgl2", {
      alpha: false,
      depth: false,
      stencil: false,
      antialias: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: process.env.NODE_ENV !== "production",
    });
    // No context at all leaves the canvas transparent on its own and <html>'s
    // ground colour shows through. Nothing to clean up.
    if (!gl) return;

    const trailProgram = createProgram(gl, FULLSCREEN_VS, TRAIL_FS);
    const fieldProgram = createProgram(gl, FULLSCREEN_VS, FIELD_FS);
    if (!trailProgram || !fieldProgram) {
      giveUp();
      return;
    }

    const trailU = uniforms(gl, trailProgram, TRAIL_UNIFORMS);
    const fieldU = uniforms(gl, fieldProgram, FIELD_UNIFORMS);

    // WebGL2 insists on a bound VAO even when the vertex shader reads no
    // attributes, so this empty one exists purely to satisfy that.
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    let width = 0;
    let height = 0;
    const trail = createPingPong(gl, 2, 2);

    const resize = () => {
      const next = resolution(window.innerWidth, window.innerHeight);
      if (next.w === width && next.h === height) return;
      width = next.w;
      height = next.h;
      canvas.width = width;
      canvas.height = height;
      trail.resize(
        Math.max(2, Math.round(width * TRAIL_SCALE)),
        Math.max(2, Math.round(height * TRAIL_SCALE)),
      );
    };
    resize();

    const motion = { u: 0, v: 0 };
    // Smoothed pointer, used for layer parallax. Raw pointer position would
    // make the whole background snap on every mouse jump; this is a critically
    // damped follow, so the depth reads as a camera and not as a jitter.
    let parallaxX = 0;
    let parallaxY = 0;
    // Coarse-pointer devices get the near layer only. The far lattice is a
    // second full-screen pass of hashes and a noise sample, and a phone has
    // neither the GPU budget for it nor a pointer to parallax it with.
    const depth = window.matchMedia("(pointer: coarse)").matches ? 0 : 1;
    let scrollVel = 0;
    let elapsed = 0;
    let intro = 0;
    // Eased rather than switched, so the light/dark swap is a fade across the
    // whole field instead of a hard cut against the CSS transition.
    let theme = themeValue();
    let lost = false;

    const render = (dt: number) => {
      if (lost || width === 0) return;
      const aspect = width / height;

      // ── Pass 1: advance the trail ──
      const src = trail.src;
      const dst = trail.dst;
      bindTarget(gl, dst, width, height);
      gl.useProgram(trailProgram);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, src.tex);
      gl.uniform1i(trailU.uPrev, 0);
      gl.uniform2f(trailU.uTexel, 1 / src.width, 1 / src.height);
      gl.uniform2f(trailU.uPointer, pointer.u, pointer.v);
      gl.uniform2f(trailU.uPointerVel, motion.u, motion.v);
      gl.uniform1f(trailU.uAspect, aspect);
      gl.uniform1f(trailU.uDt, dt);
      gl.uniform1f(trailU.uActive, pointer.seen && pointer.inside ? 1 : 0);
      drawFullscreen(gl);
      trail.swap();

      // ── Pass 2: composite the page background ──
      bindTarget(gl, null, width, height);
      gl.useProgram(fieldProgram);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, trail.src.tex);
      gl.uniform1i(fieldU.uTrail, 0);
      gl.uniform1f(fieldU.uAspect, aspect);
      gl.uniform1f(fieldU.uTime, elapsed);
      gl.uniform1f(fieldU.uScroll, scroll.progress);
      gl.uniform1f(fieldU.uScrollVel, scrollVel);
      gl.uniform1f(fieldU.uIntro, intro);
      gl.uniform1f(fieldU.uTheme, theme);
      gl.uniform2f(fieldU.uParallax, parallaxX * aspect, parallaxY);
      gl.uniform1f(fieldU.uDepth, depth);
      drawFullscreen(gl);
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      giveUp();
    };
    canvas.addEventListener("webglcontextlost", onContextLost);
    window.addEventListener("resize", resize, { passive: true });

    let releasePointer: (() => void) | null = null;
    let releaseTick: (() => void) | null = null;

    if (reduced) {
      // One frame, drawn at the resolved state. No loop, no pointer, no
      // twinkle — but a finished-looking field rather than a blank one.
      intro = 1;
      theme = themeValue();
      render(1 / 60);
    } else {
      // First frame drawn synchronously with `uIntro` at 0, which resolves to
      // flat ground colour — identical to the CSS background, so there is no
      // black frame between the canvas appearing and the loop starting.
      render(1 / 60);
      releasePointer = attachPointer();
      document.documentElement.classList.add("gl-field");

      const step = (dt: number) => {
        elapsed += dt;
        resize();
        consumeMotion(motion);
        const target = consumeScroll() / dt;
        scrollVel += (target - scrollVel) * Math.min(1, dt * 6);
        // Both of these are exponential approaches to a target rather than
        // tweens, so they are correct at any frame rate and can be retargeted
        // mid-flight without bookkeeping.
        if (bootRef.current) intro += (1 - intro) * Math.min(1, dt * 1.6);
        theme += (themeValue() - theme) * Math.min(1, dt * 5);
        // Target is the pointer as an offset from centre, -0.5..0.5.
        const targetX = pointer.seen ? pointer.u - 0.5 : 0;
        const targetY = pointer.seen ? pointer.v - 0.5 : 0;
        parallaxX += (targetX - parallaxX) * Math.min(1, dt * 2.4);
        parallaxY += (targetY - parallaxY) * Math.min(1, dt * 2.4);
        render(dt);
      };

      if (process.env.NODE_ENV !== "production") {
        // Lets a headless check drive frames without waiting on rAF, which a
        // background window throttles to nothing.
        (window as unknown as Record<string, unknown>).__fieldStep = step;
      }

      releaseTick = onTick((dt) => {
        if (document.hidden) return;
        step(dt);
      });
    }

    return () => {
      releaseTick?.();
      releasePointer?.();
      document.documentElement.classList.remove("gl-field");
      canvas.removeEventListener("webglcontextlost", onContextLost);
      window.removeEventListener("resize", resize);
      trail.dispose();
      gl.deleteProgram(trailProgram);
      gl.deleteProgram(fieldProgram);
      gl.deleteVertexArray(vao);
      // Deliberately no `WEBGL_lose_context.loseContext()`. A canvas hands back
      // the *same* context object on every `getContext` call, so killing it
      // means React's dev-mode remount — and any future remount — re-runs this
      // effect against a dead context and silently renders nothing. The
      // deletes above already release the GPU memory.
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 block h-full w-full"
    />
  );
}
