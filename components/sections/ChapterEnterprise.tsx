import { MaskReveal } from "@/components/motion/MaskReveal";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ConflictBeat } from "@/components/scene/ConflictBeat";
import { ImpossibleBeat } from "@/components/scene/ImpossibleBeat";
import { EnterpriseScene } from "@/components/scene/EnterpriseScene";
import { PlatformScene } from "@/components/scene/PlatformScene";
import { ShipBeat } from "@/components/scene/ShipBeat";
import { SupplierBeat } from "@/components/scene/SupplierBeat";
import { ChapterHeader, StorySection } from "@/components/story/StorySection";
import { ENTERPRISE, PLATFORM, SPEAKING } from "@/lib/story";

/**
 * Chapter 02: the enterprise, told as four movements.
 *
 * The rotations scene shows the particles being promoted through the career;
 * the platform scene assembles the OneTWE architecture in front of the
 * visitor; the conflict beat shows the one route that broke and what got
 * measured because of it; and the ship beat lands the thesis with the PPM
 * platform as the receipt. Nothing here names an internal system, an endpoint
 * or a dataset.
 */
export function ChapterEnterprise() {
  return (
    <>
      <StorySection id="enterprise" tight>
        <ChapterHeader
          index={ENTERPRISE.index}
          kicker={ENTERPRISE.kicker}
          title={[...ENTERPRISE.title]}
          lede={ENTERPRISE.lede}
        />
      </StorySection>

      {/* The rotations, walked. */}
      <EnterpriseScene />

      {/* ── The platform, assembling ── */}
      <StorySection className="border-t border-line" tight>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <span className="mono-label text-accent-text">{PLATFORM.kicker}</span>
          <span className="mono-label text-muted">{PLATFORM.year}</span>
        </div>
        <MaskReveal
          as="h3"
          className="mt-10 max-w-[16ch] font-display text-[clamp(32px,6vw,88px)] text-text"
          lines={[...PLATFORM.title]}
        />
        <Reveal className="mt-4" delay={0.05} from="none">
          <p className="mono-label text-accent-text">AWS Bedrock AgentCore</p>
        </Reveal>
        <Reveal className="mt-8 max-w-[58ch]" delay={0.08}>
          <p className="text-[17px] leading-[1.65] text-muted md:text-[21px]">{PLATFORM.lede}</p>
        </Reveal>
      </StorySection>

      <PlatformScene />

      <StorySection tight>
        <Stagger className="grid gap-x-10 gap-y-10 md:grid-cols-3" stagger={0.08}>
          {PLATFORM.notes.map((note) => (
            <StaggerItem key={note.label}>
              <div className="border-t border-line pt-5">
                <p className="mono-label text-accent-text">{note.label}</p>
                <p className="mt-4 max-w-[40ch] text-[15px] leading-[1.7] text-muted">{note.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-16 md:mt-20">
          <p className="flex max-w-[64ch] gap-4 border-l border-accent pl-6 text-[16px] leading-[1.7] text-text md:text-[19px]">
            {PLATFORM.outcome}
          </p>
        </Reveal>
      </StorySection>

      {/* The platform's rules, proven on the agent that shipped first. */}
      <SupplierBeat />

      {/* The route that broke, and the number that came out of it. */}
      <ConflictBeat />

      {/* The statement that beat earns. */}
      <ImpossibleBeat />

      {/* The decision, and the proof it ships. */}
      <ShipBeat />

      {/* ── Build it / explain it ── */}
      <BuildExplain />
    </>
  );
}

/**
 * The humanising beat. Typographic rather than photographic, because no
 * presentation photos exist in `media-src/` and a stock stage would be a lie
 * about a real event. The evidence underneath is four things he actually did.
 */
function BuildExplain() {
  return (
    <section className="relative border-t border-line px-5 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-24">
          <div>
            <MaskReveal
              as="p"
              className="max-w-[14ch] font-display text-[clamp(30px,5vw,74px)] text-text"
              lines={[...SPEAKING.lines[0]]}
            />
            <MaskReveal
              as="p"
              className="mt-4 max-w-[14ch] font-display text-[clamp(30px,5vw,74px)] text-muted"
              lines={[...SPEAKING.lines[1]]}
              delay={0.12}
            />
          </div>
          <Stagger className="flex flex-col gap-px self-end" stagger={0.08}>
            {SPEAKING.items.map((item) => (
              <StaggerItem key={item.label}>
                <div className="border-t border-line py-6">
                  <p className="mono-label text-accent-text">{item.label}</p>
                  <p className="mt-3 max-w-[48ch] text-[15px] leading-[1.7] text-muted">{item.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
