"use client";

import { useMediaQuery } from "@/lib/use-media-query";

/**
 * A seamless horizontal loop: one track plus one clone, both translating by
 * exactly the track's own width. Duplicating the content is what makes the
 * wrap invisible — the clone is already in place when the original leaves.
 *
 * CSS animation rather than a rAF loop: it runs on the compositor, it survives
 * a busy main thread, and `prefers-reduced-motion` stops it for free.
 */
export function Marquee({
  items,
  speed = 42,
}: {
  items: readonly string[];
  /** Seconds for one full pass. Higher is slower. */
  speed?: number;
}) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  const track = (
    <ul className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="mono-label flex items-center whitespace-nowrap text-muted">
          <span className="px-6">{item}</span>
          <span className="text-accent-text" aria-hidden>
            ✳
          </span>
        </li>
      ))}
    </ul>
  );

  // Under reduced motion the loop is pointless and the clone is just duplicated
  // content for a screen reader to read twice. Render one static track.
  if (reduced) {
    return (
      <div className="overflow-hidden py-4">
        <div className="flex">{track}</div>
      </div>
    );
  }

  return (
    <div className="group relative overflow-hidden py-4">
      <div
        className="flex w-max will-change-transform"
        style={{ animation: `shaz-marquee ${speed}s linear infinite` }}
      >
        {track}
        <div aria-hidden>{track}</div>
      </div>
      <style>{`
        @keyframes shaz-marquee {
          from { transform: translate3d(0, 0, 0); }
          to   { transform: translate3d(-50%, 0, 0); }
        }
      `}</style>
    </div>
  );
}
