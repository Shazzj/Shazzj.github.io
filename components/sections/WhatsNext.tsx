import { MaskReveal } from "@/components/motion/MaskReveal";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { NEXT } from "@/lib/story";

/**
 * Where this is going.
 *
 * The brief for the site was that a visitor should reach the bottom
 * understanding the direction, not only the history. These are written as
 * intentions in the first person, and none of them is dressed up as an
 * achievement that has already happened, because the honest version is more
 * interesting than the padded one.
 */
export function WhatsNext() {
  return (
    <section id="next" className="relative scroll-mt-20 border-t border-line px-5 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-center gap-4">
          <span className="mono-label text-accent-text">{NEXT.kicker}</span>
          <span className="h-px flex-1 bg-line" />
          <span className="mono-label text-muted">Not done yet</span>
        </div>

        <MaskReveal
          as="h2"
          className="mt-10 max-w-[16ch] font-display text-[clamp(32px,6vw,88px)] text-text"
          lines={[...NEXT.title]}
        />

        <Stagger className="mt-20 grid gap-x-10 gap-y-12 md:mt-28 md:grid-cols-3" stagger={0.09}>
          {NEXT.items.map((item, i) => (
            <StaggerItem key={item.label}>
              <div className="h-full border-t border-line pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="mono-label text-accent-text">{item.label}</p>
                  <p className="mono-label text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                </div>
                <p className="mt-5 max-w-[42ch] text-[15px] leading-[1.7] text-muted md:text-[17px]">
                  {item.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
