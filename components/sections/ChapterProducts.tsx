import { MaskReveal } from "@/components/motion/MaskReveal";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { StorySection } from "@/components/story/StorySection";
import { PRODUCTS } from "@/lib/story";

/**
 * Chapter 03 opener: the ownership turn.
 *
 * The enterprise chapters established that he can own an architecture. This
 * beat states the actual motivation for the startups, then lists everything
 * "everything else" means, one word at a time, before the two showcases prove
 * it. The list matters: most engineers own two or three of these words.
 */
export function ChapterProducts() {
  return (
    <StorySection id="products" tight>
      <div className="flex items-center gap-4">
        <span className="mono-label text-accent-text">Chapter {PRODUCTS.index}</span>
        <span className="h-px flex-1 bg-line" />
        <span className="mono-label text-muted">{PRODUCTS.kicker}</span>
      </div>

      <MaskReveal
        as="h2"
        className="mt-10 max-w-[18ch] font-display text-[clamp(30px,5.6vw,84px)] text-text"
        lines={[...PRODUCTS.title]}
      />
      <MaskReveal
        as="p"
        className="mt-4 max-w-[20ch] font-display text-[clamp(24px,4vw,58px)] text-muted"
        lines={[...PRODUCTS.titleTwo]}
        delay={0.15}
      />

      <Stagger className="mt-16 flex flex-wrap gap-x-3 gap-y-3 md:mt-20" stagger={0.07}>
        {PRODUCTS.ownership.map((word) => (
          <StaggerItem key={word}>
            <span className="mono-label border border-line px-3 py-2 text-text">{word}</span>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="mt-12" delay={0.1}>
        <p className="max-w-[56ch] text-[16px] leading-[1.7] text-muted md:text-[19px]">
          {PRODUCTS.lede}
        </p>
      </Reveal>
    </StorySection>
  );
}
