"use client";

import { motion } from "framer-motion";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { DECISIONS, SHIP } from "@/lib/story";
import { useMediaQuery } from "@/lib/use-media-query";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Two beats that belong together: how the platform got chosen, and the proof
 * that the diagrams get built.
 *
 * The decision beat shows three options and lets two of them dim, because the
 * resume's actual claim is not "I designed an architecture", it is "I
 * evaluated four platforms, drew three options, and wrote the recommendation".
 * The interesting part of architecture is the discarding.
 *
 * The ship beat walks HLSD → code → infrastructure → live in one connected
 * run, ending on the licence count, and lands the site's thesis line where the
 * evidence for it just appeared.
 */
export function ShipBeat() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <>
      {/* ── The decision ── */}
      <section className="relative border-t border-line px-5 py-28 md:px-8 md:py-40">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex items-center gap-4">
            <span className="mono-label text-accent-text">{DECISIONS.kicker}</span>
            <span className="h-px flex-1 bg-line" />
            <span className="mono-label text-muted">
              {DECISIONS.counts.evaluated} evaluated · {DECISIONS.counts.drawn} drawn · {DECISIONS.counts.chosen} chosen
            </span>
          </div>

          <MaskReveal
            as="h3"
            className="mt-12 max-w-[14ch] font-display text-[clamp(32px,5.6vw,84px)] text-text"
            lines={["Three ways", "to build it."]}
          />

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {(["A", "B", "C"] as const).map((option, i) => {
              const chosen = i === 1;
              return (
                <motion.div
                  key={option}
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={
                    reduced
                      ? { opacity: chosen ? 1 : 0.35 }
                      : { opacity: [0, 1, 1, chosen ? 1 : 0.35], y: 0 }
                  }
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 2.2, ease: EASE, times: [0, 0.25, 0.7, 1], delay: i * 0.12 }}
                  className={`border p-6 ${chosen ? "border-accent/60" : "border-line"}`}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-[clamp(28px,3vw,44px)] text-text">{option}</span>
                    <span className={`mono-label ${chosen ? "text-accent-text" : "text-muted"}`}>
                      {chosen ? "Recommended" : "Traded away"}
                    </span>
                  </div>
                  <span aria-hidden className={`mt-5 block h-px w-full ${chosen ? "bg-accent" : "bg-line"}`} />
                  <p className="mt-5 text-[13px] leading-[1.6] text-muted">
                    {chosen
                      ? DECISIONS.base
                      : "One of three drawn options, written up with the trade-offs that ruled it out."}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-20 md:mt-28">
            <MaskReveal
              as="p"
              className="max-w-[20ch] font-display text-[clamp(26px,4.2vw,58px)] text-text"
              lines={[...DECISIONS.lines[0]]}
            />
            <MaskReveal
              as="p"
              className="mt-3 max-w-[20ch] font-display text-[clamp(26px,4.2vw,58px)] text-muted"
              lines={[...DECISIONS.lines[1]]}
              delay={0.15}
            />
          </div>
        </div>
      </section>

      {/* ── The proof it ships ── */}
      <section className="relative border-t border-line px-5 py-28 md:px-8 md:py-40">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex items-center gap-4">
            <span className="mono-label text-accent-text">{SHIP.kicker}</span>
            <span className="h-px flex-1 bg-line" />
            <span className="mono-label text-muted">Wrike replacement</span>
          </div>

          <Stagger className="mt-16 grid gap-x-6 gap-y-10 md:grid-cols-4" stagger={0.12}>
            {SHIP.stages.map((s, i) => (
              <StaggerItem key={s.id}>
                <div className="relative border-t border-line-strong pt-6">
                  {i < SHIP.stages.length - 1 && (
                    <motion.span
                      aria-hidden
                      initial={reduced ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.8, ease: EASE, delay: i * 0.12 + 0.3 }}
                      className="absolute -top-px left-0 hidden h-px w-full origin-left bg-accent md:block"
                    />
                  )}
                  <p className="mono-label text-muted">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-4 font-display text-[clamp(22px,2.4vw,32px)] text-text">{s.label}</p>
                  <p className="mt-3 max-w-[36ch] text-[13px] leading-[1.65] text-muted">{s.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-24 md:mt-32">
            <MaskReveal
              as="p"
              className="max-w-[18ch] font-display text-[clamp(24px,3.6vw,48px)] text-muted"
              lines={[...SHIP.line]}
            />
            <MaskReveal
              as="p"
              className="mt-6 max-w-[13ch] font-display text-[clamp(38px,7.4vw,116px)] text-text"
              lines={[...SHIP.thesis]}
              delay={0.2}
            />
          </div>
        </div>
      </section>
    </>
  );
}
