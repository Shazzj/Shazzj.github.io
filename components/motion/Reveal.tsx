"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { useBootDone } from "@/components/Boot";
import { useMediaQuery } from "@/lib/use-media-query";

const EASE = [0.16, 1, 0.3, 1] as const;

type Dir = "up" | "left" | "none";

const OFFSET: Record<Dir, { x?: number; y?: number }> = {
  up: { y: 24 },
  left: { x: -24 },
  none: {},
};

/**
 * Fade + slide a block in when it enters the viewport. The workhorse for body
 * copy, rows and anything that isn't a headline.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  from = "up",
  waitForBoot = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: Dir;
  waitForBoot?: boolean;
}) {
  const bootDone = useBootDone();
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...OFFSET[from] }}
      transition={{ duration: 0.85, ease: EASE, delay }}
      {...(waitForBoot
        ? { animate: bootDone ? { opacity: 1, x: 0, y: 0 } : undefined }
        : {
            whileInView: { opacity: 1, x: 0, y: 0 },
            viewport: { once: true, amount: 0.25 },
          })}
    >
      {children}
    </motion.div>
  );
}

/**
 * Same idea applied to a list. The parent orchestrates; children opt in with
 * `<StaggerItem>`, which lets a grid stagger without the parent knowing
 * anything about what it contains.
 */
export function Stagger({
  children,
  className,
  stagger = 0.07,
  delay = 0,
  amount = 0.15,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  amount?: number;
}) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  if (reduced) return <div className={className}>{children}</div>;

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div variants={staggerItem} className={className}>
      {children}
    </motion.div>
  );
}
