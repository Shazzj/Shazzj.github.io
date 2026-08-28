"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { MediaAsset } from "@/lib/media";
import { useMediaQuery } from "@/lib/use-media-query";
import { MediaFigure } from "./MediaFigure";

/**
 * A photograph that assembles out of the site's own dots.
 *
 * A repeating radial-gradient mask starts as a field of pinpricks, exactly the
 * scale and rhythm of the background lattice, and the dot radius grows with
 * scroll until the dots merge and the full photograph is standing there. The
 * effect says the image condensed out of the field rather than being pasted
 * over it, which is the entire media thesis of this site, and it costs one
 * animated CSS variable: no canvas, no per-pixel work, fully compositable.
 *
 * Under reduced motion the mask never exists and the photo is simply a photo.
 */
export function ParticleReveal({
  asset,
  sizes = "100vw",
  className,
  ratio,
  priority = false,
}: {
  asset: MediaAsset;
  sizes?: string;
  className?: string;
  ratio?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "center 0.5"] });
  // Dot radius in a 26px cell: 1px pinpricks → 20px, past the merge point.
  const r = useTransform(scrollYProgress, [0, 1], ["1.5px", "20px"]);
  const mask = useTransform(r, (v) => `radial-gradient(circle, #000 ${v}, transparent calc(${v} + 1px))`);

  const aspect = ratio ?? `${asset.width} / ${asset.height}`;

  if (reduced) {
    return (
      <figure ref={ref} className={className}>
        <div className="overflow-hidden" style={{ aspectRatio: aspect }}>
          <MediaFigure asset={asset} sizes={sizes} priority={priority} className="h-full w-full object-cover" />
        </div>
      </figure>
    );
  }

  return (
    <figure ref={ref} className={className}>
      <motion.div
        className="overflow-hidden"
        style={{
          aspectRatio: aspect,
          maskImage: mask,
          WebkitMaskImage: mask,
          maskSize: "26px 26px",
          WebkitMaskSize: "26px 26px",
          maskRepeat: "repeat",
          WebkitMaskRepeat: "repeat",
        }}
      >
        <MediaFigure asset={asset} sizes={sizes} priority={priority} className="h-full w-full object-cover" />
      </motion.div>
    </figure>
  );
}
