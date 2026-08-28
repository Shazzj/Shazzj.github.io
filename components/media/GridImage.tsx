"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { MediaAsset } from "@/lib/media";
import { MediaFigure } from "./MediaFigure";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * The site's signature media move: an image opens out of the background
 * lattice rather than arriving on top of it.
 *
 * A window starts at roughly one grid module and widens to the full frame as
 * the section scrolls through. Because the page's background is a dot lattice,
 * a small closed window reads as *part of the grid* — the image looks like it
 * was always there, at a cell you hadn't looked at yet.
 *
 * Implemented as two counter-scaled transforms rather than an animated
 * `clip-path` or a width tween. `clip-path` repaints, width triggers layout;
 * a scale on the frame with the inverse scale on the picture inside is pure
 * compositor work and does not distort the photograph. That matters here
 * because these are full-bleed images on a page that also runs a WebGL field.
 */
export function GridImage({
  asset,
  sizes = "(max-width: 768px) 100vw, 80vw",
  className,
  /** Aspect ratio of the frame. Defaults to the source's own. */
  ratio,
  /** How closed the window starts, 0–1 of the final width. */
  from = 0.34,
  caption,
  priority = false,
}: {
  asset: MediaAsset;
  sizes?: string;
  className?: string;
  ratio?: string;
  from?: number;
  caption?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  // Ends at `center center`: the image is fully open by the time it is the
  // thing you are looking at, not still opening as it leaves.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.92", "center 0.55"],
  });

  const scaleX = useTransform(scrollYProgress, [0, 1], [from, 1]);
  const scaleY = useTransform(scrollYProgress, [0, 1], [Math.min(1, from + 0.28), 1]);
  const invX = useTransform(scaleX, (v) => 1 / v);
  const invY = useTransform(scaleY, (v) => 1 / v);

  const aspect = ratio ?? `${asset.width} / ${asset.height}`;

  if (reduced) {
    return (
      <figure ref={ref} className={className}>
        <div className="overflow-hidden" style={{ aspectRatio: aspect }}>
          <MediaFigure
            asset={asset}
            sizes={sizes}
            priority={priority}
            className="h-full w-full object-cover"
          />
        </div>
        {caption && <Caption>{caption}</Caption>}
      </figure>
    );
  }

  return (
    <figure ref={ref} className={className}>
      <div style={{ aspectRatio: aspect }} className="relative">
        <motion.div
          style={{ scaleX, scaleY }}
          className="absolute inset-0 overflow-hidden will-change-transform"
        >
          <motion.div style={{ scaleX: invX, scaleY: invY }} className="h-full w-full">
            <MediaFigure
              asset={asset}
              sizes={sizes}
              priority={priority}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
      {caption && <Caption>{caption}</Caption>}
    </figure>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <figcaption className="mono-label mt-4 flex items-start gap-3 text-muted">
      <span aria-hidden className="mt-[5px] inline-block size-[5px] shrink-0 bg-accent" />
      <span className="max-w-[60ch] normal-case tracking-normal">{children}</span>
    </figcaption>
  );
}
