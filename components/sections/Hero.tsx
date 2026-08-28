import { LocalTime } from "@/components/LocalTime";
import { Magnetic } from "@/components/motion/Magnetic";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { Reveal } from "@/components/motion/Reveal";
import { PointerHint } from "@/components/story/Footnote";
import { INTRO } from "@/lib/story";
import { SOCIALS } from "@/lib/site";

/**
 * Chapter 00.
 *
 * One column of display type with metadata pinned to the corners of the
 * viewport. Nothing is centred: a centred hero has to be symmetrical, and
 * symmetry reads as a template.
 *
 * The copy stays short on purpose. The hero's whole job is to state what he
 * does and then get out of the way of the story — everything that would go in
 * a second paragraph here is a chapter further down.
 */
export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between px-5 pb-8 pt-[104px] md:px-8 md:pb-10">
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-center">
        <Reveal waitForBoot delay={0.05}>
          <p className="mono-label flex items-center gap-3 text-muted">
            <span className="inline-block size-[7px] bg-accent" aria-hidden />
            {INTRO.eyebrow}
          </p>
        </Reveal>

        <MaskReveal
          as="h1"
          waitForBoot
          delay={0.1}
          stagger={0.075}
          className="mt-6 max-w-[17ch] font-display text-[clamp(38px,7.8vw,116px)] text-text"
          lines={[...INTRO.title]}
        />

        <Reveal waitForBoot delay={0.55} className="mt-8 max-w-[52ch]">
          <p className="text-[17px] leading-[1.6] text-muted md:text-[21px]">{INTRO.lede}</p>
        </Reveal>

        <Reveal waitForBoot delay={0.68} className="mt-9">
          <ul className="flex flex-wrap items-center gap-3">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <Magnetic radius={40}>
                  <a
                    href={social.href}
                    {...(social.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer noopener" }
                      : {})}
                    className="btn"
                  >
                    {social.label}
                    <span aria-hidden>↗</span>
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Corner metadata. Mono, quiet, and the only thing on the page that
          changes by itself while you look at it. */}
      <Reveal waitForBoot delay={0.85} from="none">
        <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-end justify-between gap-4 border-t border-line pt-5">
          <p className="mono-label text-muted">
            {INTRO.meta.location} / {INTRO.meta.age}
          </p>
          <PointerHint>Move the pointer. The field responds.</PointerHint>
          <p className="mono-label text-muted sm:hidden">Chapter 00</p>
          <p className="mono-label text-muted">
            <LocalTime />
          </p>
        </div>
      </Reveal>
    </section>
  );
}
