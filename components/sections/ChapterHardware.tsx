import { ChapterHeader, StorySection } from "@/components/story/StorySection";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Blueprint } from "@/components/story/Blueprint";
import { RoboEyes } from "@/components/scene/RoboEyes";
import { Ticks } from "@/components/story/TechnicalLabel";
import { HARDWARE, LAB } from "@/lib/story";

/**
 * Chapter 04 — the bench.
 *
 * This chapter is meant to feel like an inventor's notebook rather than the
 * rest of the site, so it is the one place with measurement ticks, component
 * callouts and a blueprint rule. The restraint is deliberate: the brief's own
 * warning about fake sci-fi HUD graphics is the right one, and the difference
 * between a technical drawing and a video-game overlay is exactly this much
 * decoration and no more.
 *
 * There are no workshop photographs in `media-src/`, so the parts are drawn
 * with rules and type. Drop photos into the `hardware` slot in `lib/media.ts`
 * and this chapter has room for them without restructuring.
 */
export function ChapterHardware() {
  return (
    <>
      <StorySection id="hardware">
        <ChapterHeader
          index={HARDWARE.index}
          kicker={HARDWARE.kicker}
          title={[...HARDWARE.title]}
          lede={HARDWARE.lede}
        />

        {/* ── The drawing, and the face ── */}
        <div className="mt-16 grid items-center gap-14 md:mt-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
          <div>
            <Blueprint />
            <Reveal>
              <p className="mt-2 max-w-[46ch] text-[13px] leading-[1.65] text-muted">
                An elevation rather than a photograph, because the build is still in
                pieces and a drawing is the honest way to show something unfinished.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <p className="mono-label text-accent-text">The OLED, awake</p>
            <RoboEyes className="mt-5" />
            <p className="mt-5 max-w-[44ch] text-[13px] leading-[1.65] text-muted">
              An homage to{" "}
              <a
                href="https://github.com/FluxGarage/RoboEyes"
                target="_blank"
                rel="noreferrer noopener"
                className="sweep text-text"
              >
                FluxGarage&apos;s RoboEyes
              </a>
              , the Arduino library that draws exactly these eyes on a real 128×64
              OLED. Rebuilt here in CSS so the robot has a face before it has a body.
              Move the cursor near it.
            </p>
          </Reveal>
        </div>

        {/* ── The bench ── */}
        <Stagger className="mt-20 grid gap-x-10 gap-y-14 md:mt-28 md:grid-cols-3" stagger={0.09}>
          {LAB.items.map((item, i) => (
            <StaggerItem key={item.label}>
              <div className="relative h-full">
                <Ticks className="mb-5 opacity-60" count={14} />
                <div className="flex items-baseline justify-between gap-4">
                  <p className="mono-label text-accent-text">{item.label}</p>
                  <p className="mono-label text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                </div>
                <p className="mono-label mt-3 text-text">{item.spec}</p>
                <p className="mt-5 max-w-[38ch] text-[15px] leading-[1.7] text-muted">
                  {item.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* ── The learning path ──
            Five technologies in a row is a parts bin. Five technologies with a
            reason each is a plan, so every step carries what it is actually
            for. This is the part of the chapter that says where he is going
            rather than what he owns. */}
        <Reveal className="mt-24 md:mt-32">
          <div className="border-t border-line pt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <p className="mono-label text-accent-text">Learning path</p>
              <p className="mono-label text-muted">
                {String(LAB.path.length).padStart(2, "0")} stages
              </p>
            </div>
          </div>
        </Reveal>

        <Stagger className="mt-12 flex flex-col" stagger={0.08}>
          {LAB.path.map((stage, i) => (
            <StaggerItem key={stage.step}>
              <div className="group grid items-baseline gap-x-8 gap-y-3 border-b border-line py-7 md:grid-cols-[auto_minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <span className="mono-label text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-[clamp(20px,2.6vw,34px)] text-text transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:translate-x-1">
                  {stage.step}
                </h3>
                <p className="max-w-[46ch] text-[14px] leading-[1.7] text-muted md:text-[16px]">
                  {stage.why}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-10">
          <p className="max-w-[46ch] text-[15px] leading-[1.7] text-muted">{LAB.note}</p>
        </Reveal>
      </StorySection>
    </>
  );
}
