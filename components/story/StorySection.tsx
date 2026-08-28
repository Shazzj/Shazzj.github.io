import type { ReactNode } from "react";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { Reveal } from "@/components/motion/Reveal";

/**
 * A chapter of the story.
 *
 * One wrapper so every chapter shares its rhythm — the same gutters, the same
 * vertical air, the same scroll offset under the fixed bar. Chapters differ in
 * what they contain, never in how they sit on the page.
 */
export function StorySection({
  id,
  children,
  className,
  /** Chapters breathe; utility sections (archive, contact) don't need as much. */
  tight = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tight?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-20 px-5 md:px-8 ${
        tight ? "py-24 md:py-32" : "py-28 md:py-44"
      } ${className ?? ""}`}
    >
      <div className="mx-auto max-w-[1600px]">{children}</div>
    </section>
  );
}

/**
 * The opening of a chapter: a numbered rule, then the headline.
 *
 * The number is the same device the archive uses for section indices, so the
 * narrative chapters and the utility sections read as one system rather than
 * two designs sharing a page.
 */
export function ChapterHeader({
  index,
  kicker,
  title,
  lede,
  className,
  size = "lg",
}: {
  index: string;
  kicker: string;
  title: string[];
  lede?: string;
  className?: string;
  size?: "lg" | "md";
}) {
  return (
    <header className={className}>
      <div className="flex items-center gap-4">
        <span className="mono-label text-accent-text">Chapter {index}</span>
        <span className="h-px flex-1 bg-line" />
        <span className="mono-label text-muted">{kicker}</span>
      </div>

      <MaskReveal
        as="h2"
        className={`mt-10 max-w-[15ch] font-display text-text ${
          size === "lg"
            ? "text-[clamp(34px,6.6vw,96px)]"
            : "text-[clamp(30px,5vw,74px)]"
        }`}
        lines={title}
      />

      {lede && (
        <Reveal className="mt-8 max-w-[58ch]" delay={0.08}>
          <p className="text-[17px] leading-[1.65] text-muted md:text-[21px]">{lede}</p>
        </Reveal>
      )}
    </header>
  );
}
