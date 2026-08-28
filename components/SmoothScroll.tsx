"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { onTick } from "@/lib/ticker";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Smooth scrolling, driven by the shared ticker so the WebGL field's scroll
 * offset advances in the same frame the page actually moves.
 *
 * Lenis drives real scroll rather than transforming a wrapper, so `window`
 * scroll listeners, anchor links and `IntersectionObserver` all keep working —
 * which is why `lib/pointer.ts` can just listen to `scroll` and be right.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      syncTouch: false,
    });
    window.__lenis = lenis;

    // Lenis wants milliseconds; the ticker hands out the rAF timestamp.
    const release = onTick((_delta, time) => lenis.raf(time));

    return () => {
      release();
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return <>{children}</>;
}

/** Scroll to an element id, clearing the fixed top bar. */
export function scrollToId(id: string) {
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(`#${id}`, { offset: -72 });
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }
}
