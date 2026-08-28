"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { GridCard } from "@/components/ProjectCard";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { SectionIndex } from "@/components/ui";
import { ACTIVE_CATEGORIES, PROJECTS, type Category } from "@/lib/projects";

const ALL = "All" as const;
type Filter = typeof ALL | Category;

/**
 * The archive — every project, filtered by category.
 *
 * It comes *after* the story on purpose. The chapters above make the argument;
 * this is the index at the back of the book, and the cards are doors into the
 * detail pages rather than a second telling of what was already said.
 *
 * The filter is `useState` and the grid is a `LayoutGroup`, so switching a
 * filter animates the surviving cards to their new positions instead of
 * snapping — `layout` on the card does the work. Cards that leave fade out via
 * `AnimatePresence` rather than vanishing mid-reflow.
 *
 * Deliberately not a URL parameter: this is a filter on a section of a single
 * page, not a route, and pushing history entries for it would break the back
 * button as a way out of the page.
 */
export function ProjectIndex() {
  const [filter, setFilter] = useState<Filter>(ALL);

  const filters: Filter[] = useMemo(() => [ALL, ...ACTIVE_CATEGORIES], []);
  const visible = useMemo(
    () =>
      filter === ALL
        ? PROJECTS
        : PROJECTS.filter((project) => project.categories.includes(filter)),
    [filter],
  );

  return (
    <section id="archive" className="scroll-mt-20 border-t border-line px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1600px]">
        <SectionIndex index="06" label="Archive" />

        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <MaskReveal
            as="h2"
            className="max-w-[16ch] font-display text-[clamp(30px,5vw,74px)] text-text"
            lines={["Everything else", "I've shipped."]}
          />

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            <LayoutGroup id="filters">
              {filters.map((item) => {
                const active = item === filter;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    aria-pressed={active}
                    className={`relative isolate px-3 py-2 transition-colors ${
                      active ? "text-accent-fg" : "text-muted hover:text-text"
                    }`}
                  >
                    {/* One shared element that travels between pills, rather
                        than a background fading in and out on each. */}
                    {active && (
                      <motion.span
                        layoutId="filter-pill"
                        aria-hidden
                        className="absolute inset-0 -z-10 bg-accent"
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                    <span
                      className={`absolute inset-0 -z-10 border ${
                        active ? "border-accent" : "border-line"
                      }`}
                      aria-hidden
                    />
                    <span className="mono-label">{item}</span>
                  </button>
                );
              })}
            </LayoutGroup>
          </div>
        </div>

        <motion.div
          layout
          className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <GridCard key={project.slug} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* A live count doubles as the "no results" message — there is always
            something true to say here, so there is never an empty panel. */}
        <p className="mono-label mt-12 text-muted" aria-live="polite">
          {visible.length} {visible.length === 1 ? "project" : "projects"}
          {filter !== ALL && ` in ${filter}`}
        </p>
      </div>
    </section>
  );
}
