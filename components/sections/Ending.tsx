"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { ENDING } from "@/lib/story";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * The last beat before contact.
 *
 * A rule from 2021 to now, and then past it. The third mark is a question mark
 * and the rule keeps going after it — the whole point of the site is the
 * direction, not the tally, and the drawing has to agree with the sentence.
 */
export function Ending() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "center 0.55"] });
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [start, now, next] = ENDING.marks;

  return (
    <section ref={ref} className="border-t border-line px-5 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="relative">
          {/* The rule, drawing itself left to right. */}
          <motion.span
            aria-hidden
            style={reduced ? { scaleX: 1 } : { scaleX: draw }}
            className="absolute left-0 top-[9px] block h-px w-full origin-left bg-line-strong"
          />

          <ol className="relative flex items-start justify-between">
            {[start, now, next].map((mark, i) => (
              <li key={mark} className={i === 1 ? "text-center" : i === 2 ? "text-right" : ""}>
                <span
                  aria-hidden
                  className={`mb-6 block size-[9px] ${
                    i === 2 ? "ml-auto bg-accent" : i === 1 ? "mx-auto bg-text" : "bg-text"
                  }`}
                />
                <span
                  className={`mono-label ${i === 2 ? "text-accent-text" : "text-muted"}`}
                >
                  {mark}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <MaskReveal
          as="p"
          className="mt-20 max-w-[16ch] font-display text-[clamp(38px,8vw,124px)] text-text md:mt-28"
          lines={[...ENDING.line]}
        />
      </div>
    </section>
  );
}
