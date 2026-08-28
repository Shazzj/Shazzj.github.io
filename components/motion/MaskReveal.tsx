"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { useBootDone } from "@/components/Boot";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * The site's signature entrance: each line of display type is clipped by its
 * own box and slides up into place.
 *
 * Lines come in as an array rather than as a string, so the break points are a
 * design decision instead of whatever width the viewport happens to be. A
 * headline that rewraps mid-animation looks broken.
 *
 * `waitForBoot` holds the animation until the load screen has lifted — used
 * above the fold, where a viewport trigger has already fired by the time the
 * visitor can see anything.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

const line: Variants = {
  hidden: { y: "105%" },
  show: { y: "0%", transition: { duration: 0.85, ease: EASE } },
};

export function MaskReveal({
  lines,
  className,
  lineClassName,
  stagger = 0.08,
  delay = 0,
  waitForBoot = false,
  as = "span",
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  stagger?: number;
  delay?: number;
  waitForBoot?: boolean;
  as?: "span" | "h1" | "h2" | "h3" | "p" | "div";
}) {
  const bootDone = useBootDone();
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const Tag = motion[as] as typeof motion.span;

  // Under reduced motion, and before hydration, the finished state is the only
  // state. `.mask-line > span` hides the text in CSS, and `.no-motion` on the
  // wrapper puts it straight back — so nothing is ever stuck off-screen.
  if (reduced) {
    return (
      <Tag className={`no-motion ${className ?? ""}`}>
        {lines.map((content, i) => (
          <span key={i} className={`mask-line ${lineClassName ?? ""}`}>
            <span>{content}</span>
          </span>
        ))}
      </Tag>
    );
  }

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };

  return (
    <Tag
      className={className}
      variants={container}
      initial="hidden"
      // Above the fold this is driven by the boot screen; everywhere else it
      // is driven by the viewport. `once` because a headline that replays on
      // every scroll-past stops being an entrance and becomes a tic.
      {...(waitForBoot
        ? { animate: bootDone ? "show" : "hidden" }
        : { whileInView: "show", viewport: { once: true, amount: 0.4 } })}
    >
      {lines.map((content, i) => (
        <span key={i} className={`mask-line ${lineClassName ?? ""}`}>
          <motion.span variants={line} className="block will-change-transform">
            {content}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
