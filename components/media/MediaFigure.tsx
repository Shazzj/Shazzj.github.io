import type { MediaAsset } from "@/lib/media";

/**
 * The base image. Everything that renders a picture goes through this.
 *
 * A plain `<img>` rather than `next/image`: the site is a static export with
 * `images.unoptimized`, so `next/image` would add a wrapper and a client
 * component while doing none of the resizing. The resizing already happened —
 * `npm run optimize-media` produced the WebP variants this `srcSet` points at.
 *
 * `width`/`height` are always set from the source's intrinsic size so the
 * browser reserves the right box before the bytes land. That is most of why
 * this site's CLS is 0.
 */
export function MediaFigure({
  asset,
  sizes = "100vw",
  className,
  imgClassName,
  priority = false,
}: {
  asset: MediaAsset;
  /** Tell the browser how wide this will render, or it downloads the big one. */
  sizes?: string;
  className?: string;
  imgClassName?: string;
  /** Above the fold only. Everything else stays lazy. */
  priority?: boolean;
}) {
  return (
    /* `output: "export"` ships `images.unoptimized`, so next/image would add a
       client wrapper and do no resizing at all. The variants this srcSet points
       at came from `npm run optimize-media` — the optimisation already happened,
       at build time, which is the only place it can happen for a static export. */
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset.src}
      srcSet={asset.srcSet}
      sizes={sizes}
      width={asset.width}
      height={asset.height}
      alt={asset.alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className={`${className ?? ""} ${imgClassName ?? ""}`.trim() || undefined}
    />
  );
}
