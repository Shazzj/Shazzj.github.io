"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { attachPointer, pointer } from "@/lib/pointer";
import { onTick } from "@/lib/ticker";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * Two-part pointer: an accent disc that tracks closely, and a ring that lags
 * behind it. The gap between the two is the whole effect — the ring stretches
 * out on a fast flick and settles back when the pointer stops.
 *
 * Position comes from the shared pointer store, read once per frame on the
 * shared ticker, so the cursor and the background field are driven by exactly
 * one set of events and stay in step. A `pointermove` handler that called
 * `setState` would re-render the tree at 120Hz.
 *
 * Pointer-fine devices only.
 */
export function Cursor() {
  const fine = useMediaQuery("(pointer: fine)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const enabled = fine && !reduced;

  const [visible, setVisible] = useState(false);
  const [hot, setHot] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const dotX = useSpring(x, { stiffness: 900, damping: 60, mass: 0.4 });
  const dotY = useSpring(y, { stiffness: 900, damping: 60, mass: 0.4 });
  const ringX = useSpring(x, { stiffness: 180, damping: 26, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 180, damping: 26, mass: 0.6 });

  useEffect(() => {
    if (!enabled) return;
    const release = attachPointer();
    document.documentElement.classList.add("has-cursor");

    let placed = false;
    const releaseTick = onTick(() => {
      if (!pointer.seen) return;
      if (!placed) {
        // Jump both springs to the first known position, so the cursor never
        // flies in from the top-left corner on the first move.
        placed = true;
        dotX.jump(pointer.x);
        dotY.jump(pointer.y);
        ringX.jump(pointer.x);
        ringY.jump(pointer.y);
        setVisible(true);
      }
      x.set(pointer.x);
      y.set(pointer.y);
    });

    const onOver = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest?.(
        "a, button, [role='button'], [data-cursor='grow']",
      );
      setHot(Boolean(target));
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);

    return () => {
      releaseTick();
      release();
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
    };
  }, [enabled, x, y, dotX, dotY, ringX, ringY]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[149] size-10 rounded-full border border-accent"
        style={{ x: ringX, y: ringY, marginLeft: -20, marginTop: -20 }}
        animate={{
          opacity: visible ? (hot ? 0 : 0.55) : 0,
          scale: hot ? 0.4 : 1,
        }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[150] size-2.5 rounded-full bg-accent"
        style={{ x: dotX, y: dotY, marginLeft: -5, marginTop: -5 }}
        animate={{ opacity: visible ? 1 : 0, scale: hot ? 3.2 : 1 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
    </>
  );
}
