"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { useMediaQuery } from "@/lib/use-media-query";

const EASE = [0.16, 1, 0.3, 1] as const;

export type SceneStep = {
  id: string;
  label: string;
  title: string;
  body: string;
};

/**
 * Sticky storytelling: one visual holds still while the copy beside it moves.
 *
 * The scene is a tall track. A `position: sticky` pane pins the visual for the
 * length of it, and the steps scroll past on the other side. The pane is told
 * which step is active and renders accordingly — a phone changing screens, a
 * diagram lighting a different path.
 *
 * **The active index is state; the scroll position is not.** `useMotionValueEvent`
 * watches progress on the motion value and only calls `setState` when the
 * derived *index* actually changes — so a four-step scene re-renders four
 * times across its whole scroll, not sixty times a second. Binding React state
 * straight to scroll is the single easiest way to make a page like this stutter.
 *
 * Sticky is desktop-only. On a phone the pane would eat the viewport and the
 * copy would have nowhere to go, so the steps simply stack with the visual
 * repeated above each one — same story, no hijack.
 */
export function StickyScene({
  steps,
  children,
  className,
  /** Viewport heights of scroll per step. Lower = faster. */
  pace = 0.9,
  side = "right",
}: {
  steps: SceneStep[];
  /** Rendered inside the sticky pane, told which step is active. */
  children: (activeIndex: number) => ReactNode;
  className?: string;
  pace?: number;
  side?: "left" | "right";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const sticky = isDesktop && !reduced;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!sticky) return;
    const next = Math.min(steps.length - 1, Math.max(0, Math.floor(p * steps.length * 0.999)));
    // Guarded: this fires every frame, the setState must not.
    setActive((current) => (current === next ? current : next));
  });

  if (!sticky) {
    // Two things matter in the stacked version and neither is obvious.
    //
    // Copy comes *before* its visual, matching the desktop reading order
    // (copy left, visual right). With the visual first, every image reads as
    // belonging to the step above it.
    //
    // And the visual renders once, on the first step. Repeating one phone four
    // times down a phone screen is four times the bytes to say the same thing,
    // and it makes the section feel padded rather than paced.
    return (
      <div className={`px-5 md:px-8 ${className ?? ""}`}>
        <div className="mx-auto max-w-[1600px]">
          {steps.map((step, i) => (
            <div key={step.id} className={i === 0 ? "" : "mt-16"}>
              <StepBody step={step} index={i} total={steps.length} active />
              {i === 0 && <div className="mt-12">{children(0)}</div>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`relative px-5 md:px-8 ${className ?? ""}`}
      style={{ height: `${steps.length * pace * 100 + 40}svh` }}
    >
      <div className="sticky top-0 mx-auto flex h-svh max-w-[1600px] items-center">
        <div
          className={`grid w-full items-center gap-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] ${
            side === "left" ? "" : "lg:[&>*:first-child]:order-2"
          }`}
        >
          {/* Copy column — all steps stacked, only the active one lit. */}
          <div className="relative">
            {steps.map((step, i) => (
              <motion.div
                key={step.id}
                animate={{ opacity: i === active ? 1 : 0, y: i === active ? 0 : 14 }}
                transition={{ duration: 0.5, ease: EASE }}
                aria-hidden={i !== active}
                className={i === 0 ? "" : "absolute inset-0"}
                style={{ pointerEvents: i === active ? "auto" : "none" }}
              >
                <StepBody step={step} index={i} total={steps.length} active={i === active} />
              </motion.div>
            ))}
          </div>

          {/* Visual column — pinned, contents swap. */}
          <div className="relative flex items-center justify-center">{children(active)}</div>
        </div>
      </div>
    </div>
  );
}

function StepBody({
  step,
  index,
  total,
  active,
}: {
  step: SceneStep;
  index: number;
  total: number;
  active: boolean;
}) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <span className="mono-label text-accent-text">{step.label}</span>
        <span className="h-px flex-1 bg-line" />
        <span className="mono-label text-muted">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-7 max-w-[16ch] font-display text-[clamp(26px,3.6vw,52px)] text-text">
        {step.title}
      </h3>
      <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.7] text-muted md:text-[18px]">
        {step.body}
      </p>
      <span
        aria-hidden
        className={`mt-8 block h-px origin-left bg-accent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          active ? "scale-x-100" : "scale-x-0"
        }`}
      />
    </div>
  );
}
