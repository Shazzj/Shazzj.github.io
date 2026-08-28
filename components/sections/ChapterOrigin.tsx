import { ParticleReveal } from "@/components/media/ParticleReveal";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { Reveal } from "@/components/motion/Reveal";
import { OriginScene } from "@/components/scene/OriginScene";
import { Footnote } from "@/components/story/Footnote";
import { ChapterHeader, StorySection } from "@/components/story/StorySection";
import { StoryTransition } from "@/components/story/StoryTransition";
import { TimelineRail } from "@/components/story/TimelineRail";
import { asset, hasAsset } from "@/lib/media";
import { HONOURS, MODEL_TRANSITION, ORIGIN } from "@/lib/story";

/**
 * Chapter 01: the degree, the thesis, and the hinge into everything after.
 *
 * The pinned scene carries the thesis; the photograph is the one the chapter
 * has always deserved, now condensing out of the site's own dots via
 * ParticleReveal instead of arriving as a rectangle; and the chapter closes on
 * the two lines the whole site pivots on: the model was the easy part, and the
 * model wasn't the system.
 */
export function ChapterOrigin() {
  const photo = hasAsset("personal/graduation") ? asset("personal/graduation") : null;

  return (
    <>
      <StorySection id="origin" tight>
        <ChapterHeader
          index={ORIGIN.index}
          kicker={ORIGIN.kicker}
          title={[...ORIGIN.title]}
          lede={ORIGIN.lede}
        />
      </StorySection>

      {/* The thesis, walked by the particles. */}
      <OriginScene />

      {/* ── The result: photograph condensing from the field ──
          Shown at its own aspect ratio, contained, with air around it. The
          earlier full-bleed 16:9 treatment cropped hard into the frame, and a
          graduation photo you have zoomed past the point of comfort stops
          feeling like a moment and starts feeling like a stock crop. */}
      {photo && (
        <section className="border-t border-line px-5 py-20 md:px-8 md:py-28">
          <figure className="mx-auto max-w-[960px]">
            <ParticleReveal asset={photo} sizes="(max-width: 1024px) 100vw, 960px" />
            <figcaption className="mt-5 flex items-baseline justify-between gap-6">
              <p className="mono-label text-text">The end of the assignments</p>
              <p className="mono-label text-muted">UTS, 2024</p>
            </figcaption>
          </figure>
        </section>
      )}

      <section className="border-t border-line px-5 py-24 md:px-8 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex items-center gap-4">
            <span className="mono-label text-accent-text">
              {HONOURS.field}, {HONOURS.year}
            </span>
            <span className="h-px flex-1 bg-line" />
            <span className="mono-label text-muted">Result</span>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
            <div>
              <MaskReveal
                as="h3"
                className="max-w-[11ch] font-display text-[clamp(44px,9vw,132px)] leading-[0.9] text-text"
                lines={["First Class", "Honours."]}
              />
              <Reveal className="mt-8" delay={0.15}>
                <p className="mono-label leading-[1.9] text-muted">
                  {HONOURS.degree} · {HONOURS.university}
                  <br />
                  {HONOURS.major} · {HONOURS.span}
                </p>
              </Reveal>
            </div>

            <Reveal className="self-end" delay={0.1}>
              <p className="max-w-[46ch] text-[16px] leading-[1.7] text-muted md:text-[19px]">
                {HONOURS.body}
              </p>
              <p className="mt-8 max-w-[42ch] border-l border-accent pl-6 text-[16px] leading-[1.6] text-text md:text-[19px]">
                {HONOURS.note}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <StorySection tight>
        <TimelineRail />
        <Footnote>
          2021 to 2024 at UTS and the January 2025 start are exact. The months around
          everything else are approximate.
        </Footnote>
      </StorySection>

      {/* ── The hinge ── */}
      <StoryTransition lines={[...MODEL_TRANSITION.easy]} />
      <StoryTransition size="xl" align="center" lines={[...MODEL_TRANSITION.system]} />
    </>
  );
}
