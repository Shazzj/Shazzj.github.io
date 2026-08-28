"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { scrollToId } from "@/components/SmoothScroll";
import { useMediaQuery } from "@/lib/use-media-query";
import { CONTENTS, INTRO } from "@/lib/story";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The contents page.
 *
 * Twenty four thousand pixels of story needs a map, or the visitor is scrolling
 * on faith. This sits directly under the hero and doubles as the argument in
 * miniature: read the six hooks in order and you have the shape of the career
 * before you have seen a single project.
 *
 * It is also the fastest route for the visitor who did not come here to be told
 * a story. A recruiter can jump straight to the archive; the chapters are still
 * there for anyone who wants them.
 */
export function Contents() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <section className="relative border-b border-line px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-center gap-4">
          <span className="mono-label text-accent-text">Contents</span>
          <span className="h-px flex-1 bg-line" />
          <span className="mono-label text-muted">{INTRO.scrollCue}</span>
        </div>

        <ol className="mt-10 flex flex-col">
          {CONTENTS.map((chapter, i) => (
            <motion.li
              key={chapter.id}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.05 }}
            >
              <Link
                href={`/#${chapter.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToId(chapter.id);
                }}
                className="group relative isolate grid items-baseline gap-x-8 gap-y-2 border-t border-line py-6 md:grid-cols-[auto_minmax(0,0.8fr)_minmax(0,1.2fr)_auto] md:py-8"
              >
                {/* The rule overwrites itself in accent on hover, the same
                    device the project cards use. One vocabulary, not two. */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />

                <span className="mono-label text-muted">{chapter.index}</span>

                <span className="font-display text-[clamp(26px,4vw,52px)] leading-[1] text-text transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:translate-x-2">
                  {chapter.title}
                </span>

                <span className="max-w-[52ch] text-[14px] leading-[1.65] text-muted md:text-[16px]">
                  {chapter.hook}
                </span>

                <span
                  aria-hidden
                  className="hidden text-[22px] leading-none text-accent-text opacity-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100 md:block"
                >
                  ↓
                </span>
              </Link>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
