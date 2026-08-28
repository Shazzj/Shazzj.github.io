"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * Pulls its child toward the pointer while the pointer is near, and springs it
 * back on the way out.
 *
 * The one thing every award-shelf site has in common is that nothing arrives
 * instantly — everything is chasing a target. This is the cheapest place to
 * buy that feeling.
 *
 * The listener is on `window`, not on the element: the pull has to start
 * *before* the pointer arrives, or it is just a hover state. `radius` is how
 * far outside the element's own box that reach extends.
 *
 * Pointer-fine devices only. On touch there is no hover to anticipate, and a
 * button that has drifted off its own hit area is a bug, not a flourish.
 */
export function Magnetic({
  children,
  strength = 0.3,
  radius = 80,
  className,
}: {
  children: ReactNode;
  strength?: number;
  radius?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const fine = useMediaQuery("(pointer: fine)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const enabled = fine && !reduced;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 210, damping: 20, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 210, damping: 20, mass: 0.35 });

  useEffect(() => {
    if (!enabled) return;
    let engaged = false;

    const onMove = (event: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      const inside =
        Math.abs(dx) < box.width / 2 + radius && Math.abs(dy) < box.height / 2 + radius;

      if (inside) {
        engaged = true;
        x.set(dx * strength);
        y.set(dy * strength);
      } else if (engaged) {
        engaged = false;
        x.set(0);
        y.set(0);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, radius, strength, x, y]);

  if (!enabled) return <span className={className}>{children}</span>;

  return (
    <motion.span
      ref={ref}
      className={`inline-block will-change-transform ${className ?? ""}`}
      style={{ x: sx, y: sy }}
    >
      {children}
    </motion.span>
  );
}
