"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * A vertical progress rule on the right edge rather than the usual bar across
 * the top — it reads as part of the layout's margin instead of as chrome.
 */
export function ScrollMeter() {
  const { scrollYProgress } = useScroll();
  // Smoothed, because raw scroll progress on a trackpad is jittery enough to
  // be visible on a 28vh rule.
  const scaleY = useSpring(scrollYProgress, { stiffness: 260, damping: 40, mass: 0.4 });

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed right-5 top-1/2 z-[70] hidden h-[26vh] w-px -translate-y-1/2 bg-line-strong lg:block"
    >
      <motion.span
        className="block h-full w-full origin-top bg-accent"
        style={{ scaleY }}
      />
    </div>
  );
}
