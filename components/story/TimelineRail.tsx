"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { TIMELINE } from "@/lib/story";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * The origin timeline.
 *
 * Deliberately not a resume component. There are no job titles, no company
 * names and no month ranges — each year gets a phrase for what changed and a
 * sentence of what that meant. The year itself is set at display size, so the
 * page reads as a sequence of moments rather than a table of employment.
 *
 * A rule runs the length of it and fills as you scroll, which is the only part
 * that behaves like a progress indicator.
 */
export function TimelineRail() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative mt-20 md:mt-28">
      {/* The rail. Sits in the gutter on desktop, hugs the left edge on mobile. */}
      <div aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-line md:left-[6px]">
        <motion.span
          style={reduced ? { scaleY: 1 } : { scaleY: fill }}
          className="block h-full w-full origin-top bg-accent"
        />
      </div>

      <ol className="flex flex-col">
        {TIMELINE.map((entry, i) => (
          <motion.li
            key={entry.year}
            initial={reduced ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.04 }}
            className="relative pb-16 pl-8 last:pb-0 md:pb-24 md:pl-24"
          >
            {/* Node on the rail. */}
            <span
              aria-hidden
              className="absolute left-[-3px] top-[14px] size-[7px] bg-accent md:left-[3px]"
            />

            <div className="grid gap-4 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-14">
              <span className="font-display text-[clamp(34px,5.4vw,76px)] leading-none text-text/25 md:w-[3.6ch]">
                {entry.year}
              </span>
              <div className="md:pt-3">
                <h3 className="mono-label text-accent-text">{entry.label}</h3>
                <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.7] text-muted md:text-[18px]">
                  {entry.body}
                </p>
              </div>
              {/* What he was actually holding that year. Fills the right half
                  of the row, which otherwise read as an unfinished layout
                  rather than as deliberate whitespace. */}
              <ul className="flex flex-wrap gap-2 md:flex-col md:items-end md:pt-4">
                {entry.tags.map((tag) => (
                  <li key={tag} className="mono-label text-muted">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            <span className="sr-only">{i + 1} of {TIMELINE.length}</span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
