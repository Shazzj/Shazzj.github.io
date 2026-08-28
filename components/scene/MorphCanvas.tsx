"use client";

import type { MotionValue } from "framer-motion";
import { useEffect, useRef } from "react";
import { createProgram, type GL } from "@/lib/gl/core";
import { attachPointer, pointer } from "@/lib/pointer";
import { themeValue } from "@/lib/theme";

/**
 * The morphing particle renderer behind every cinematic scene.
 *
 * One population of GL points is handed a sequence of formations, and a scroll
 * progress MotionValue scrubs the population through them. Segment boundaries
 * re-upload the from/to attribute buffers (a few dozen KB, imperceptible); in
 * between, the entire morph runs in the vertex shader with a per-particle
 * stagger so a transition arrives as a swarm rather than a lockstep tween.
 *
 * Deliberately still not three.js. Points with a soft-disc fragment shader are
 * one draw call and ~150 lines; a scene graph buys nothing here and costs a
 * dependency the repo has spent two versions avoiding.
 *
 * Progress is read inside the render loop via `.get()`, never through React:
 * this component renders exactly once per mount regardless of scroll.
 *
 * The loop is gated three ways: an IntersectionObserver stops it entirely when
 * the scene is off screen, `document.hidden` pauses it in background tabs, and
 * a device-pixel cap keeps a 5K display from paying per-pixel for what is
 * fundamentally a per-point effect.
 */
export function MorphCanvas({
  formations,
  progress,
  accentRate = 0.06,
  camera,
  className,
}: {
  formations: Float32Array[];
  progress: MotionValue<number>;
  /** Fraction of particles tinted accent. */
  accentRate?: number;
  /** Optional camera scrub: progress → zoom and pan, evaluated per frame. */
  camera?: (p: number) => { zoom: number; x: number; y: number };
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Latest camera/formations, readable from inside the render loop without
  // retearing the GL context. Written from an effect, never during render.
  const cameraRef = useRef(camera);
  const formationsRef = useRef(formations);
  useEffect(() => {
    cameraRef.current = camera;
    formationsRef.current = formations;
  }, [camera, formations]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl: GL | null = canvas.getContext("webgl2", {
      alpha: true,
      depth: false,
      stencil: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) return; // Transparent canvas; the scene's HTML still tells the story.

    const program = createProgram(gl, VS, FS);
    if (!program) return;
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const count = formationsRef.current[0].length / 3;

    // Static per-particle seeds; from/to swap as the scrub crosses segments.
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const v = Math.sin(i * 127.1) * 43758.5453;
      seeds[i] = v - Math.floor(v);
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const seedBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
    gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 1, gl.FLOAT, false, 0, 0);

    const fromBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, fromBuf);
    gl.bufferData(gl.ARRAY_BUFFER, formationsRef.current[0], gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);

    const toBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, toBuf);
    gl.bufferData(gl.ARRAY_BUFFER, formationsRef.current[Math.min(1, formationsRef.current.length - 1)], gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 0, 0);

    const u = {
      mix: gl.getUniformLocation(program, "uMix"),
      aspect: gl.getUniformLocation(program, "uAspect"),
      dpr: gl.getUniformLocation(program, "uDpr"),
      time: gl.getUniformLocation(program, "uTime"),
      theme: gl.getUniformLocation(program, "uTheme"),
      accentRate: gl.getUniformLocation(program, "uAccentRate"),
      pointer: gl.getUniformLocation(program, "uPointer"),
      cam: gl.getUniformLocation(program, "uCam"),
    };

    let width = 0, height = 0, dpr = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      // Pixel budget: points don't need retina on a 5K panel.
      const budget = 2_400_000;
      const scale = Math.min(1, Math.sqrt(budget / (rect.width * rect.height * dpr * dpr)));
      dpr *= scale;
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (w === width && h === height) return;
      width = w; height = h;
      canvas.width = w; canvas.height = h;
      gl.viewport(0, 0, w, h);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let segment = 0;
    const uploadSegment = (seg: number) => {
      const f = formationsRef.current;
      const last = f.length - 1;
      gl.bindBuffer(gl.ARRAY_BUFFER, fromBuf);
      gl.bufferData(gl.ARRAY_BUFFER, f[Math.min(seg, last)], gl.DYNAMIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, toBuf);
      gl.bufferData(gl.ARRAY_BUFFER, f[Math.min(seg + 1, last)], gl.DYNAMIC_DRAW);
    };

    let visible = false;
    let raf = 0;
    const start = performance.now();
    let theme = themeValue();
    const releasePointer = attachPointer();

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      resize();

      const segments = Math.max(1, formationsRef.current.length - 1);
      const p = Math.min(1, Math.max(0, progress.get()));
      const f = Math.min(segments - 1e-4, p * segments);
      const seg = Math.floor(f);
      if (seg !== segment) { segment = seg; uploadSegment(seg); }

      theme += (themeValue() - theme) * 0.08;
      const cam = cameraRef.current?.(p) ?? { zoom: 1, x: 0, y: 0 };
      const aspect = width / height;

      gl.useProgram(program);
      gl.bindVertexArray(vao);
      gl.uniform1f(u.mix, f - seg);
      gl.uniform1f(u.aspect, aspect);
      gl.uniform1f(u.dpr, dpr);
      gl.uniform1f(u.time, (now - start) / 1000);
      gl.uniform1f(u.theme, theme);
      gl.uniform1f(u.accentRate, accentRate);
      gl.uniform2f(u.pointer, pointer.u * 2 - 1, pointer.v * 2 - 1);
      gl.uniform3f(u.cam, cam.zoom, cam.x, cam.y);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
    };
    raf = requestAnimationFrame(frame);

    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      releasePointer();
      window.removeEventListener("resize", resize);
      gl.deleteBuffer(seedBuf);
      gl.deleteBuffer(fromBuf);
      gl.deleteBuffer(toBuf);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      // No loseContext(): same dev-remount trap documented in FieldCanvas.
    };
  }, [progress, accentRate]);

  return <canvas ref={canvasRef} aria-hidden className={`block h-full w-full ${className ?? ""}`} />;
}

const VS = /* glsl */ `#version 300 es
precision highp float;
layout(location = 0) in float aSeed;
layout(location = 1) in vec3 aFrom;
layout(location = 2) in vec3 aTo;
uniform float uMix, uAspect, uDpr, uTime, uAccentRate;
uniform vec2 uPointer;
uniform vec3 uCam; // zoom, panX, panY
out float vDepth, vAccent, vSeed;

void main() {
  // Staggered ease: each particle departs on its own beat, so a formation
  // change reads as a swarm settling rather than a single rigid tween.
  float t = clamp((uMix - aSeed * 0.28) / 0.72, 0.0, 1.0);
  t = t * t * (3.0 - 2.0 * t);
  vec3 p = mix(aFrom, aTo, t);

  // Idle breath, so a held frame is alive without being busy.
  p.xy += vec2(sin(uTime * 0.6 + aSeed * 40.0), cos(uTime * 0.5 + aSeed * 31.0)) * 0.006;

  // Camera, then aspect-preserving projection with comfortable margins.
  vec2 scene = (p.xy - uCam.yz) * uCam.x;
  vec2 clip = vec2(scene.x * 1.55 / uAspect, scene.y * 0.9);
  // Depth parallax: nearer particles ride the camera slightly harder.
  clip *= 1.0 + p.z * 0.06 * (uCam.x - 1.0);

  // Pointer repulsion, done in clip space so it needs no inverse projection:
  // the field bends away from the hand, harder for nearer particles.
  vec2 d = clip - uPointer;
  float push = exp(-dot(d, d) * 10.0) * (0.05 + p.z * 0.05);
  clip += normalize(d + vec2(1e-4)) * push;

  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = (1.6 + p.z * 3.2) * uDpr * clamp(uCam.x, 0.75, 1.6);
  vDepth = p.z;
  vSeed = aSeed;
  vAccent = step(1.0 - uAccentRate, aSeed);
}`;

const FS = /* glsl */ `#version 300 es
precision highp float;
in float vDepth, vAccent, vSeed;
uniform float uTheme, uTime;
out vec4 frag;

const vec3 MARK_DARK  = vec3(0.925, 0.929, 0.937);
const vec3 MARK_LIGHT = vec3(0.078, 0.086, 0.102);
const vec3 ACCENT     = vec3(0.800, 1.000, 0.000);

void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float d = dot(c, c);
  if (d > 1.0) discard;
  float soft = 1.0 - smoothstep(0.4, 1.0, d);
  float twinkle = 0.75 + 0.25 * sin(uTime * 1.4 + vSeed * 50.0);
  vec3 col = mix(mix(MARK_DARK, MARK_LIGHT, uTheme), ACCENT, vAccent);
  float alpha = soft * (0.28 + vDepth * 0.6) * twinkle * (1.0 + vAccent * 0.6);
  frag = vec4(col, alpha);
}`;
