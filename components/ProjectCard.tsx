"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/lib/projects";
import { Tag } from "./ui";
import { useMediaQuery } from "@/lib/use-media-query";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Hover is one orchestrated state, not four independent transitions.
 *
 * The card declares `whileHover="hot"` once and every moving part — the rule
 * that fills, the title that shifts, the arrow that travels — is a variant
 * child of it. That is what keeps them in step: four separate CSS transitions
 * with four separate durations always end up feeling like four separate
 * things happening near each other.
 */
const rule = {
  rest: { scaleX: 0 },
  hot: { scaleX: 1, transition: { duration: 0.7, ease: EASE } },
};
const shift = {
  rest: { x: 0 },
  hot: { x: 8, transition: { duration: 0.6, ease: EASE } },
};
const arrow = {
  rest: { x: 0, y: 0, opacity: 0.45 },
  hot: { x: 4, y: -4, opacity: 1, transition: { duration: 0.5, ease: EASE } },
};

/** One of the four headliners. Big, quiet, and mostly whitespace. */
export function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <motion.article
      initial="rest"
      whileHover={reduced ? undefined : "hot"}
      whileFocus={reduced ? undefined : "hot"}
      animate="rest"
      className="group relative isolate flex h-full flex-col border-t border-line pt-6"
    >
      {/* The hairline overwrites itself in accent, left to right. */}
      <motion.span
        aria-hidden
        variants={rule}
        className="absolute inset-x-0 top-0 h-px origin-left bg-accent"
      />

      <div className="flex items-start justify-between gap-6">
        <span className="mono-label text-muted">{String(index + 1).padStart(2, "0")}</span>
        <span className="mono-label text-right text-muted">{project.kind}</span>
      </div>

      <motion.h3
        variants={shift}
        className="mt-10 font-display text-[clamp(32px,5.2vw,60px)] text-text"
      >
        {project.title}
      </motion.h3>

      <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.7] text-muted md:text-[17px]">
        {project.summary}
      </p>

      <div className="mt-7 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      <div className="mt-auto flex items-end justify-between gap-6 pt-10">
        {/* Stretched link: the whole card is the hit area, but the accessible
            name and the focus ring stay on this one small element. */}
        <Link
          href={`/work/${project.slug}`}
          className="mono-label text-text before:absolute before:inset-0 before:content-['']"
        >
          View project
        </Link>
        <motion.span variants={arrow} aria-hidden className="text-2xl leading-none text-accent-text">
          ↗
        </motion.span>
      </div>
    </motion.article>
  );
}

/** A row in the filterable index. Denser: title, one line, tags. */
export function GridCard({ project }: { project: Project }) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <motion.article
      layout={!reduced}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="group relative isolate h-full"
    >
      <motion.div
        initial="rest"
        whileHover={reduced ? undefined : "hot"}
        whileFocus={reduced ? undefined : "hot"}
        animate="rest"
        className="relative flex h-full flex-col border-t border-line px-1 pb-8 pt-5"
      >
        <motion.span
          aria-hidden
          variants={rule}
          className="absolute inset-x-0 top-0 h-px origin-left bg-accent"
        />

        <div className="flex items-center justify-between gap-4">
          <span className="mono-label text-muted">{project.kind}</span>
          <motion.span variants={arrow} aria-hidden className="text-accent-text">
            ↗
          </motion.span>
        </div>

        <motion.h3 variants={shift} className="mt-6 font-display text-[26px] text-text">
          <Link
            href={`/work/${project.slug}`}
            className="before:absolute before:inset-0 before:content-['']"
          >
            {project.title}
          </Link>
        </motion.h3>

        <p className="mt-3 max-w-[40ch] text-[14px] leading-[1.65] text-muted">
          {project.summary}
        </p>

        {/* `mt-auto` inside an h-full column: rows of cards end on one line
            however long the summaries are. */}
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {project.tags.slice(0, 3).map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </motion.div>
    </motion.article>
  );
}
