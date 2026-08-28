import { BrowserFrame } from "@/components/media/Frames";
import { Magnetic } from "@/components/motion/Magnetic";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Footnote } from "@/components/story/Footnote";
import { asset } from "@/lib/media";
import { MSSJourneyScene } from "@/components/scene/MSSJourneyScene";
import { MYSECURESEND } from "@/lib/story";

/**
 * MySecureSend — the infrastructure product.
 *
 * Everything about this section is set against the StickIt one above it. That
 * was warm, rounded, one phone and a joke about tax. This is a rule-and-grid
 * layout, a diagram of a mechanism, and language that stays precise: it should
 * feel like reading a security page, because that is the product.
 *
 * Every claim here is stated publicly on mysecuresend.com.au. Notably there is
 * no compliance *guarantee* anywhere in this copy — the product is positioned
 * around obligations, and that is exactly how it is described.
 */
export function MySecureSendShowcase() {
  const hero = asset("mysecuresend/hero");
  const outlook = asset("mysecuresend/outlook-plugin");

  return (
    <>
      <section className="relative border-t border-line px-5 pt-28 md:px-8 md:pt-40">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex items-center gap-4">
            <span className="mono-label text-accent-text">{MYSECURESEND.index}</span>
            <span className="h-px flex-1 bg-line" />
            <span className="mono-label text-muted">{MYSECURESEND.name}</span>
          </div>
          <MaskReveal
            as="h3"
            className="mt-12 max-w-[18ch] font-display text-[clamp(32px,6vw,88px)] text-text"
            lines={[...MYSECURESEND.hook]}
          />
          <Reveal className="mt-8 max-w-[58ch] pb-16" delay={0.08}>
            <p className="text-[17px] leading-[1.65] text-muted md:text-[20px]">
              {MYSECURESEND.lede}
            </p>
          </Reveal>
        </div>
      </section>

      {/* One document, watched the whole way from plaintext to recipient. */}
      <MSSJourneyScene />

      <section className="relative px-5 pb-28 md:px-8 md:pb-40">
        <div className="mx-auto max-w-[1600px]">


        {/* ── What that buys ── */}
        <Stagger
          className="mt-24 grid gap-x-10 gap-y-10 md:mt-32 md:grid-cols-2 lg:grid-cols-3"
          stagger={0.07}
        >
          {MYSECURESEND.pillars.map((pillar) => (
            <StaggerItem key={pillar.label}>
              <div className="h-full border-t border-line pt-5">
                <p className="mono-label text-accent-text">{pillar.label}</p>
                <p className="mt-4 max-w-[40ch] text-[15px] leading-[1.7] text-muted">
                  {pillar.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Footnote>
          Every claim above is published on mysecuresend.com.au. The product is
          positioned around Australian privacy obligations; it does not certify
          compliance on anyone&apos;s behalf.
        </Footnote>

        {/* ── The product itself ── */}
        <Stagger className="mt-24 grid gap-8 md:mt-32 lg:grid-cols-[1.35fr_1fr]" stagger={0.1}>
          <StaggerItem>
            <BrowserFrame
              asset={hero}
              label="mysecuresend.com.au"
              sizes="(max-width: 1024px) 100vw, 55vw"
              maxRatio="16 / 9"
            />
          </StaggerItem>
          <StaggerItem>
            <BrowserFrame
              asset={outlook}
              label="mysecuresend.com.au/how-it-works"
              sizes="(max-width: 1024px) 100vw, 38vw"
              maxRatio="4 / 3"
            />
          </StaggerItem>
        </Stagger>

        <Reveal className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-8 border-t border-line pt-8">
            <p className="max-w-[54ch] text-[15px] leading-[1.7] text-muted md:text-[17px]">
              {MYSECURESEND.outcome}
            </p>
            <Magnetic radius={50}>
              <a
                href={MYSECURESEND.href}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-accent"
              >
                Visit mysecuresend.com.au
                <span aria-hidden>↗</span>
              </a>
            </Magnetic>
          </div>
        </Reveal>
        </div>
      </section>
    </>
  );
}
