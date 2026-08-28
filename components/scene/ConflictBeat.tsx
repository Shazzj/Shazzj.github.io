"use client";

import { motion } from "framer-motion";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { Reveal } from "@/components/motion/Reveal";
import { useMediaQuery } from "@/lib/use-media-query";
import { CONFLICT } from "@/lib/story";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The FinOps beat: the one section on the site where something goes wrong.
 *
 * Straight from the resume: the expected route for the Teams FinOps agent hit
 * a Bedrock quota-provisioning defect, the agent was rerouted through the
 * Anthropic API, it ran, and the cold and warm latency were measured and
 * written down as a formal NFR gap. The drawing shows exactly that: a planned
 * path that breaks, a detour that works, and a number attached to the word
 * "works".
 *
 * A portfolio full of wins reads as marketing. One documented failure path,
 * with the measurement that followed it, reads as engineering.
 */
export function ConflictBeat() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <section className="relative border-t border-line px-5 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-center gap-4">
          <span className="mono-label text-accent-text">{CONFLICT.kicker}</span>
          <span className="h-px flex-1 bg-line" />
          <span className="mono-label text-muted">{CONFLICT.surface}</span>
        </div>

        {/* ── The route, drawn ── */}
        <div className="relative mt-16 hidden md:block" style={{ aspectRatio: "1400 / 320" }}>
          <svg aria-hidden viewBox="0 0 140 32" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            {/* Planned path, which dies at the block. */}
            <motion.path
              d="M 8.4 12.2 L 61.6 12.2"
              fill="none" stroke="var(--line-strong)" strokeWidth={0.3}
              initial={reduced ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: EASE }}
            />
            {/* The reroute: down, across, back up into Teams. */}
            <motion.path
              d="M 33.6 12.2 L 33.6 24.3 L 86.8 24.3 L 86.8 12.2 L 128.8 12.2"
              fill="none" stroke="var(--accent)" strokeOpacity={0.7} strokeWidth={0.3}
              initial={reduced ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.3, ease: EASE, delay: 0.7 }}
            />
          </svg>

          {[
            { x: 6, y: 38, label: "Strands agent", detail: "Claude Haiku 4.5", hot: false },
            { x: 44, y: 38, label: "Bedrock", detail: "Quota defect. Blocked.", hot: false, blocked: true },
            { x: 43, y: 76, label: "Anthropic API", detail: "The reroute", hot: true },
            { x: 92, y: 38, label: "Teams", detail: "Native, no Copilot Studio", hot: true },
          ].map((node, i) => (
            <motion.div
              key={node.label}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.2 + i * 0.35 }}
              className="absolute w-[15%] -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <div className={`border px-4 py-3 bg-ground/85 backdrop-blur-sm ${node.blocked ? "border-line-strong opacity-70" : node.hot ? "border-accent/60" : "border-line-strong"}`}>
                <p className={`mono-label ${node.blocked ? "text-muted line-through" : node.hot ? "text-accent-text" : "text-text"}`}>
                  {node.label}
                </p>
                <p className="mt-1.5 text-[12px] leading-[1.4] text-muted">{node.detail}</p>
              </div>
            </motion.div>
          ))}

          {/* The measurement, attached to the working route. */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, ease: EASE, delay: 1.9 }}
            className="absolute left-[74%] top-[62%] flex gap-2"
          >
            <span className="mono-label border border-line px-2.5 py-1.5 text-text">cold 16.6s</span>
            <span className="mono-label border border-line px-2.5 py-1.5 text-text">warm 11.3s</span>
            <span className="mono-label border border-accent/60 px-2.5 py-1.5 text-accent-text">NFR gap, filed</span>
          </motion.div>
        </div>

        {/* Stacked version for small screens. */}
        <ol className="mt-10 md:hidden">
          {CONFLICT.stages.map((s, i) => (
            <li key={s.id} className="flex items-baseline gap-4 border-t border-line py-4">
              <span className="mono-label w-6 shrink-0 text-muted">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="mono-label text-accent-text">{s.label}</p>
                <p className="mt-2 text-[14px] leading-[1.6] text-muted">{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-20 md:mt-28">
          <MaskReveal
            as="p"
            className="max-w-[16ch] font-display text-[clamp(34px,6.4vw,96px)] text-text"
            lines={[...CONFLICT.line]}
          />
          <Reveal className="mt-8" delay={0.1}>
            <p className="max-w-[52ch] text-[15px] leading-[1.7] text-muted md:text-[17px]">
              The agent ran. The latency went into the platform roadmap as a formal
              non-functional requirement gap, because a demo that works and a system
              that is ready are different claims.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
