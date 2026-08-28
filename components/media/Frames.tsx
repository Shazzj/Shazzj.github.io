"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import type { MediaAsset } from "@/lib/media";
import { MediaFigure } from "./MediaFigure";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * Frames for product imagery.
 *
 * Both product sites are light-on-warm (StickIt) or dark-on-teal
 * (MySecureSend), and neither matches this page's palette. That is fine — a
 * screenshot should look like a screenshot. What it must not look like is a
 * hole punched in the page. A frame is what makes the difference: it says
 * "this is a screen" instead of "this is a background change".
 */

/**
 * A phone. The StickIt capture already includes its own bezel and pill, so this
 * deliberately renders only a thin rim and a shadow — a second bezel around the
 * first reads as a mistake.
 */
export function DeviceFrame({
  asset,
  className,
  sizes = "(max-width: 768px) 62vw, 380px",
  children,
}: {
  asset?: MediaAsset;
  className?: string;
  sizes?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[38px] border border-line-strong bg-raise shadow-[0_40px_90px_-30px_rgba(0,0,0,0.75)] ${className ?? ""}`}
    >
      {asset ? (
        <MediaFigure asset={asset} sizes={sizes} className="block h-full w-full object-cover" />
      ) : (
        children
      )}
    </div>
  );
}

/**
 * A browser. The chrome is three dots and a rule — enough to read as a window,
 * not so much that it becomes a drawing of macOS.
 */
export function BrowserFrame({
  asset,
  label,
  className,
  sizes = "(max-width: 768px) 100vw, 60vw",
  /** Crop tall captures instead of letting them run down the page. */
  maxRatio,
}: {
  asset: MediaAsset;
  label?: string;
  className?: string;
  sizes?: string;
  maxRatio?: string;
}) {
  return (
    <figure
      className={`overflow-hidden border border-line-strong bg-raise ${className ?? ""}`}
    >
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-[7px] rounded-full bg-line-strong" />
          <span className="size-[7px] rounded-full bg-line-strong" />
          <span className="size-[7px] rounded-full bg-line-strong" />
        </span>
        {label && <span className="mono-label truncate text-muted">{label}</span>}
      </div>
      <div
        className="overflow-hidden"
        style={maxRatio ? { aspectRatio: maxRatio } : undefined}
      >
        <MediaFigure
          asset={asset}
          sizes={sizes}
          className="block w-full object-cover object-top"
        />
      </div>
    </figure>
  );
}

/**
 * A full-viewport image moment, with a slow parallax drift.
 *
 * The drift is 8% of the container height across the whole scroll — deliberately
 * small. Parallax that you notice is parallax that has gone wrong, and a
 * full-bleed photograph sliding visibly against its own frame is the single
 * most common way portfolio sites look cheap.
 */
export function FullBleedMedia({
  asset,
  className,
  height = "min(88svh, 900px)",
  overlay = true,
  children,
  priority = false,
}: {
  asset: MediaAsset;
  className?: string;
  height?: string;
  overlay?: boolean;
  children?: ReactNode;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <div
      ref={ref}
      className={`relative isolate overflow-hidden ${className ?? ""}`}
      style={{ height }}
    >
      <motion.div style={reduced ? undefined : { y }} className="absolute inset-[-6%_0]">
        <MediaFigure
          asset={asset}
          sizes="100vw"
          priority={priority}
          className="h-full w-full object-cover"
        />
      </motion.div>
      {overlay && (
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            // Keeps type legible over any photograph without washing the image
            // out — weighted to the bottom, where the caption sits.
            background:
              "linear-gradient(to top, var(--ground) 2%, color-mix(in srgb, var(--ground) 55%, transparent) 28%, transparent 62%)",
          }}
        />
      )}
      {children}
    </div>
  );
}
