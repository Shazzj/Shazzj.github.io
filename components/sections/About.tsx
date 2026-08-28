import { MaskReveal } from "@/components/motion/MaskReveal";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { StorySection } from "@/components/story/StorySection";
import { ABOUT_STORY } from "@/lib/story";
import { ABOUT } from "@/lib/site";

/**
 * Chapter 05 — about.
 *
 * Short, because the four chapters above it have already made the argument.
 * The age is the headline: by this point the visitor has read about an
 * enterprise agent platform, two shipped products and a robot, and "I'm 23" is
 * the line that reframes all of it.
 *
 * The tech list is deliberately demoted to a single mono run at the bottom. The
 * old version of this site ended on a five-column technology grid, which made
 * the stack the conclusion. The stack is not the conclusion.
 */
/** The facts, stated once, in the mono register. All resume-exact. */
const VITALS = [
  { label: "Based", value: "Melbourne, Australia" },
  { label: "Role", value: "Technology Graduate, Treasury Wine Estates" },
  { label: "Promotion", value: "Associate AI Solutions Architect, effective Oct 2026" },
  { label: "Education", value: "BCompSci, UTS. First Class Honours, 2021 to 2024" },
  { label: "Certified", value: "AWS Certified AI Practitioner" },
  { label: "Founder", value: "StickIt · MySecureSend" },
];

export function About() {
  return (
    <StorySection id="about">
      <div className="flex items-center gap-4">
        <span className="mono-label text-accent-text">Chapter {ABOUT_STORY.index}</span>
        <span className="h-px flex-1 bg-line" />
        <span className="mono-label text-muted">{ABOUT_STORY.kicker}</span>
      </div>

      {/* ── The reframe, in his own voice ──
          The headline does the reframing; the paragraphs underneath are his
          actual voice, kept conversational on purpose. The one styling move is
          the opening line set larger, so the copy starts like speech rather
          than like a bio. */}
      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
        <div>
          <MaskReveal
            as="h2"
            className="font-display text-[clamp(64px,13vw,210px)] leading-[0.86] text-text"
            lines={[...ABOUT_STORY.age]}
          />

          <Reveal className="mt-12" delay={0.1}>
            <p className="max-w-[38ch] text-[19px] leading-[1.6] text-text md:text-[24px]">
              {ABOUT_STORY.voice[0]}
            </p>
          </Reveal>

          <Reveal className="mt-8" delay={0.15}>
            <div className="max-w-[62ch]">
              {ABOUT_STORY.voice.slice(1).map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="mb-5 text-[15px] leading-[1.75] text-muted last:mb-0 md:text-[17px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <MaskReveal
            as="p"
            className="mt-14 max-w-[20ch] font-display text-[clamp(24px,3.2vw,46px)] text-text"
            lines={[...ABOUT_STORY.funLine]}
            delay={0.2}
          />
        </div>

        {/* The vitals: a spec sheet instead of a photograph. Reads in five
            seconds, which is what this column is actually for. */}
        <Reveal className="lg:self-start lg:pt-24" delay={0.15}>
          <div className="border border-line-strong bg-raise/40 backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <span className="mono-label text-accent-text">Vitals</span>
              <span className="mono-label text-muted">2026</span>
            </div>
            <dl className="px-5 py-2">
              {VITALS.map((item) => (
                <div key={item.label} className="grid grid-cols-[92px_1fr] gap-4 border-b border-line py-3 last:border-b-0">
                  <dt className="mono-label text-muted">{item.label}</dt>
                  <dd className="text-[13px] leading-[1.55] text-text">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      {/* ── The thesis ── */}
      <div className="mt-28 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20 md:mt-40">
        <MaskReveal
          as="h3"
          className="max-w-[13ch] font-display text-[clamp(30px,5vw,74px)] text-text"
          lines={[...ABOUT_STORY.thesis]}
        />
        <Reveal className="max-w-[56ch] self-end">
          <p className="text-[16px] leading-[1.75] text-muted md:text-[18px]">
            My work sits where architecture meets implementation. Someone has to
            write the design decision, and then someone has to make the thing
            exist. I prefer being both, because the design gets better when you
            have to live in it.
          </p>
        </Reveal>
      </div>

      {/* ── How the work gets made ── */}
      <Stagger className="mt-24 grid gap-x-10 gap-y-12 md:mt-32 md:grid-cols-2" stagger={0.08}>
        {ABOUT_STORY.principles.map((principle) => (
          <StaggerItem key={principle.label}>
            <div className="border-t border-line pt-5">
              <p className="mono-label text-accent-text">{principle.label}</p>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.7] text-muted">
                {principle.body}
              </p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      {/* ── The stack, deliberately small ── */}
      <Reveal className="mt-24 md:mt-32">
        <div className="border-t border-line pt-8">
          <p className="mono-label text-muted">Tech I work with</p>
          <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {ABOUT.stack.map((group) => (
              <div key={group.group}>
                <p className="mono-label text-text">{group.group}</p>
                <p className="mt-3 text-[13px] leading-[1.9] text-muted">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </StorySection>
  );
}
