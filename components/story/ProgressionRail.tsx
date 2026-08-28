"use client";

import { motion } from "framer-motion";
import { PROGRESSION } from "@/lib/story";
import { useMediaQuery } from "@/lib/use-media-query";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Data → Cyber → Automation → Agentic AI → Architecture.
 *
 * The point of this section is *movement toward* something, so it is built as a
 * single connected run rather than five cards. Each step's connector draws
 * itself as the step arrives, so the chain visibly assembles on the way down —
 * you watch the career get closer to designing whole systems instead of reading
 * that it did.
 *
 * On desktop it runs horizontally, one column per step. On a phone that would
 * be five 18%-wide columns of unreadable text, so it becomes a vertical run
 * with the connector down the left.
 */
export function ProgressionRail() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <ol className="mt-16 grid gap-x-6 gap-y-12 md:mt-24 lg:grid-cols-5">
      {PROGRESSION.map((step, i) => (
        <motion.li
          key={step.id}
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
          className="relative"
        >
          {/* Connector. Horizontal on desktop, absent on the last step. */}
          {i < PROGRESSION.length - 1 && (
            <motion.span
              aria-hidden
              initial={reduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 + 0.25 }}
              className="absolute left-0 top-0 hidden h-px w-full origin-left bg-line-strong lg:block"
            />
          )}
          <span aria-hidden className="absolute left-0 top-0 h-px w-full bg-line lg:hidden" />

          <div className="pt-6">
            <div className="flex items-baseline gap-3">
              <span className="mono-label text-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                aria-hidden
                className="inline-block size-[6px] shrink-0 translate-y-[-1px] bg-accent"
              />
            </div>
            <h3 className="mt-5 font-display text-[clamp(22px,2.4vw,30px)] text-text">
              {step.label}
            </h3>
            <p className="mt-4 max-w-[38ch] text-[14px] leading-[1.7] text-muted">
              {step.body}
            </p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
