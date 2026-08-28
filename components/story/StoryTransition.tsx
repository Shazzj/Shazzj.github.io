"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * The pivot between chapters.
 *
 * These are the lines that carry the story from one part of the career to the
 * next — "Then I stopped building assignments and started building systems."
 * They get a whole screen and nothing else on it, because a sentence that has
 * to turn the narrative needs room to land.
 *
 * A rule draws itself across the viewport as the line arrives, and the type
 * drifts up slightly slower than the page scrolls. That small difference in
 * rate is what makes it feel like a camera move rather than a div appearing.
 */
export function StoryTransition({
  lines,
  align = "left",
  kicker,
  size = "lg",
}: {
  lines: string[];
  align?: "left" | "center";
  kicker?: string;
  size?: "lg" | "xl";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  // Type moves against the scroll — a small counter-drift, not a parallax show.
  const y = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  const ruleScale = useTransform(scrollYProgress, [0.15, 0.5], [0, 1]);

  return (
    <div
      ref={ref}
      className="relative flex min-h-[72svh] items-center px-5 py-24 md:min-h-[84svh] md:px-8"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <motion.span
          aria-hidden
          style={reduced ? undefined : { scaleX: ruleScale }}
          className="mb-12 block h-px w-full origin-left bg-accent"
        />

        <motion.div style={reduced ? undefined : { y }} className={align === "center" ? "text-center" : ""}>
          {kicker && <p className="mono-label mb-8 text-muted">{kicker}</p>}
          <MaskReveal
            as="p"
            className={`font-display text-text ${
              size === "xl"
                ? "max-w-[20ch] text-[clamp(36px,7.6vw,120px)]"
                : "max-w-[22ch] text-[clamp(30px,5.6vw,86px)]"
            } ${align === "center" ? "mx-auto" : ""}`}
            lines={lines}
            stagger={0.09}
          />
        </motion.div>
      </div>
    </div>
  );
}
