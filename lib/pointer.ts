/**
 * One set of pointer/scroll listeners for the whole page.
 *
 * The WebGL field and the cursor both need pointer position every frame, and
 * neither wants it as React state — a `setState` per `pointermove` would
 * re-render the tree at 120Hz. So this is a module-level store of plain
 * numbers that consumers read inside their own render loop.
 *
 * Motion (pointer delta, scroll delta) is *accumulated* and read with
 * `consumeMotion()` / `consumeScroll()`, which zero the accumulator. That
 * makes it frame-rate correct: three pointer events between two frames
 * contribute their whole travel, not just the last hop.
 */

export type Pointer = {
  /** Viewport position in CSS pixels. */
  x: number;
  y: number;
  /** Viewport position as 0..1 UV, y measured from the bottom (GL convention). */
  u: number;
  v: number;
  /** True once the pointer has moved at least once, false when it leaves. */
  seen: boolean;
  inside: boolean;
};

export const pointer: Pointer = { x: 0, y: 0, u: 0.5, v: 0.5, seen: false, inside: true };

let motionU = 0;
let motionV = 0;
let scrollDelta = 0;
let lastScrollY = 0;

/** Page scroll progress, 0 at the top and 1 at the bottom. */
export const scroll = { y: 0, progress: 0 };

let refs = 0;
let detach: (() => void) | null = null;

function onMove(event: PointerEvent) {
  const u = event.clientX / window.innerWidth;
  const v = 1 - event.clientY / window.innerHeight;
  if (pointer.seen) {
    motionU += u - pointer.u;
    motionV += v - pointer.v;
  }
  pointer.x = event.clientX;
  pointer.y = event.clientY;
  pointer.u = u;
  pointer.v = v;
  pointer.seen = true;
  pointer.inside = true;
}

function onLeave() {
  pointer.inside = false;
}

function onEnter() {
  pointer.inside = true;
}

function onScroll() {
  const y = window.scrollY;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  scrollDelta += (y - lastScrollY) / Math.max(1, window.innerHeight);
  lastScrollY = y;
  scroll.y = y;
  scroll.progress = Math.min(1, Math.max(0, y / max));
}

/**
 * Start (or join) the shared listeners. Returns a release function; the
 * listeners come down when the last consumer releases.
 */
export function attachPointer(): () => void {
  refs += 1;
  if (refs === 1) {
    lastScrollY = window.scrollY;
    onScroll();
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);
    // Lenis transforms nothing — it drives real scroll — so the native event
    // is the correct source here and works with smooth scrolling disabled too.
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    detach = () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }

  let released = false;
  return () => {
    if (released) return;
    released = true;
    refs -= 1;
    if (refs === 0) {
      detach?.();
      detach = null;
    }
  };
}

/** Pointer travel in UV since the last call, then reset. */
export function consumeMotion(out: { u: number; v: number }) {
  out.u = motionU;
  out.v = motionV;
  motionU = 0;
  motionV = 0;
  return out;
}

/** Scroll travel in viewport-heights since the last call, then reset. */
export function consumeScroll() {
  const delta = scrollDelta;
  scrollDelta = 0;
  return delta;
}
