"use client";

import { useEffect, useState } from "react";
import { CHAPTERS } from "@/lib/story";
import { scrollToId } from "./SmoothScroll";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * The chapter rail: a fixed index down the left edge, so a 57,000px film never
 * strands anyone.
 *
 * Two jobs. It always shows where you are, which pinned scenes otherwise
 * obscure (the scrollbar lies during a 500vh pin). And every entry is a jump,
 * which doubles as the "skip this sequence" affordance: bored of a scene,
 * click the next chapter.
 *
 * One IntersectionObserver across the six chapter anchors, not a scroll
 * listener; desktop only, since on a phone the overlay menu already does this
 * job and 24px of left edge is content space.
 */
export function ChapterRail() {
  const [active, setActive] = useState<string>("");
  const show = useMediaQuery("(min-width: 1280px)");

  useEffect(() => {
    if (!show) return;
    const targets = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    const archive = document.getElementById("archive");
    if (archive) targets.push(archive);

    const io = new IntersectionObserver(
      (entries) => {
        // Latest section whose top has crossed the upper third wins.
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [show]);

  if (!show) return null;

  const items = [...CHAPTERS.map((c) => ({ id: c.id, index: c.index, label: c.label })), { id: "archive", index: "06", label: "Archive" }];

  return (
    <nav
      aria-label="Chapters"
      className="fixed left-5 top-1/2 z-[70] -translate-y-1/2"
    >
      <ol className="flex flex-col gap-1">
        {items.map((chapter) => {
          const on = active === chapter.id;
          return (
            <li key={chapter.id}>
              <a
                href={`/#${chapter.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToId(chapter.id);
                }}
                aria-current={on ? "true" : undefined}
                className="group flex items-center gap-3 py-1.5"
              >
                <span
                  className={`mono-label transition-colors duration-300 ${
                    on ? "text-accent-text" : "text-muted/70 group-hover:text-muted"
                  }`}
                >
                  {chapter.index}
                </span>
                <span
                  aria-hidden
                  className={`h-px bg-accent transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    on ? "w-4 opacity-100" : "w-0 opacity-0"
                  }`}
                />
                {/* Label on hover only. A permanent label for the active
                    chapter sat exactly where chapter copy begins on narrower
                    desktops, and a wayfinding aid must never cover the way. */}
                <span className="mono-label text-muted opacity-0 transition-opacity duration-300 group-hover:opacity-90 group-focus-visible:opacity-90">
                  {chapter.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
