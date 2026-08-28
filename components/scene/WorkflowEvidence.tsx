import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { AI_WORKFLOW } from "@/lib/story";

/**
 * The claim behind the terminal scene, stated plainly and then itemised.
 *
 * The scene above shows the loop; this is where the mastery gets said out
 * loud, with the receipts underneath, including the one that matters most for
 * the "AI-native" claim: Jarvis, the homelab machine, running the side project
 * agents while its owner is at work. A tool you have automated yourself out of
 * babysitting is a tool you have actually mastered.
 */
export function WorkflowEvidence() {
  return (
    <section className="relative border-t border-line px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            <p className="mono-label text-accent-text">Not a casual user</p>
            <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.65] text-text md:text-[21px]">
              {AI_WORKFLOW.mastery}
            </p>
          </Reveal>

          <Stagger className="flex flex-col self-end" stagger={0.07}>
            {AI_WORKFLOW.evidence.map((item, i) => (
              <StaggerItem key={item}>
                <div className="flex items-baseline gap-4 border-t border-line py-4">
                  <span className="mono-label w-6 shrink-0 text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[14px] leading-[1.65] text-muted md:text-[15px]">{item}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
