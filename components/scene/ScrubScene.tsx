"use client";

import { motion, useMotionValueEvent, useScroll, type MotionValue } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { useMediaQuery } from "@/lib/use-media-query";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The pinned-scene primitive every cinematic sequence is built on.
 *
 * A tall scroll track pins a full-viewport stage with `position: sticky`, and
 * hands the scene two things: the raw scroll progress as a MotionValue for
 * anything that scrubs continuously (particle morphs, drawn paths, camera
 * push), and a coarse stage index as React state for anything discrete
 * (captions, node reveals).
 *
 * **Progress is a MotionValue; the stage index is the only state.** The
 * particle canvas and SVG paths subscribe to the MotionValue and read it inside
 * their own render loops, so a 400vh scrub re-renders React only at stage
 * boundaries, a handful of times, instead of sixty times a second. Binding
 * React state to scroll is the one reliable way to make a page like this
 * stutter, so the primitive makes it structurally hard to do.
 *
 * On phones and under reduced motion the pin disappears entirely: `fallback`
 * renders instead, as ordinary stacked content telling the same story. A
 * hijacked 400vh scrub on a phone is misery, and reduced motion means exactly
 * what it says.
 */
export function ScrubScene({
  stages,
  perStage = 85,
  children,
  fallback,
  className,
  id,
}: {
  /** Number of discrete beats the scene walks through. */
  stages: number;
  /** Scroll length per beat, in vh. Total pin = stages * perStage. */
  perStage?: number;
  children: (progress: MotionValue<number>, stage: number) => ReactNode;
  /** Stacked, unpinned version for phones and reduced motion. */
  fallback: ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const pinned = isDesktop && !reduced;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!pinned) return;
    const next = Math.min(stages - 1, Math.max(0, Math.floor(p * stages * 0.999)));
    setStage((current) => (current === next ? current : next));
  });

  if (!pinned) {
    return (
      <section id={id} className={className}>
        {fallback}
      </section>
    );
  }

  return (
    <section
      id={id}
      ref={ref}
      className={`relative ${className ?? ""}`}
      style={{ height: `${stages * perStage + 60}vh` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {children(scrollYProgress, stage)}
      </div>
    </section>
  );
}

/**
 * A caption that belongs to one stage of a scrubbed scene: label, rule, and a
 * sentence, cross-fading as the stage index moves. All stages render stacked
 * in the same grid cell so the column never changes height mid-scene.
 */
export function StageCaption({
  active,
  index,
  total,
  label,
  detail,
  align = "left",
}: {
  active: boolean;
  index: number;
  total: number;
  label: string;
  detail: string;
  align?: "left" | "right";
}) {
  return (
    <motion.div
      animate={{ opacity: active ? 1 : 0, y: active ? 0 : 12 }}
      transition={{ duration: 0.45, ease: EASE }}
      aria-hidden={!active}
      className={`col-start-1 row-start-1 ${align === "right" ? "text-right" : ""}`}
      style={{ pointerEvents: active ? "auto" : "none" }}
    >
      <div className={`flex items-center gap-4 ${align === "right" ? "flex-row-reverse" : ""}`}>
        <span className="mono-label text-accent-text">{label}</span>
        <span className="h-px flex-1 bg-line" />
        <span className="mono-label text-muted">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>
      <p className={`mt-5 max-w-[44ch] text-[15px] leading-[1.7] text-muted md:text-[17px] ${align === "right" ? "ml-auto" : ""}`}>
        {detail}
      </p>
    </motion.div>
  );
}

/** The stacked (mobile / reduced motion) rendering of a stage list. */
export function StageList({
  stages,
  children,
}: {
  stages: ReadonlyArray<{ id: string; label: string; detail: string }>;
  children?: ReactNode;
}) {
  return (
    <div className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-[1600px]">
        {children}
        <ol className="mt-6 flex flex-col">
          {stages.map((stage, i) => (
            <li key={stage.id} className="flex items-baseline gap-4 border-t border-line py-5">
              <span className="mono-label w-6 shrink-0 text-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="mono-label text-accent-text">{stage.label}</p>
                <p className="mt-2 max-w-[52ch] text-[14px] leading-[1.65] text-muted">
                  {stage.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
