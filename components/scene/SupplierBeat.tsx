"use client";

import { motion } from "framer-motion";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { useMediaQuery } from "@/lib/use-media-query";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The Supplier Rationalisation Agent: the platform's rules, proven on a real
 * agent that shipped.
 *
 * Placed directly after the platform scene on purpose. The scene above argued
 * for identity, read-only paths and governance in the abstract; this is the
 * agent that actually lives by those rules, reasoning over supplier contracts
 * in a knowledge base and five years of spend data in the warehouse, and
 * ending every answer at a human. Two sources, one agent, advice out, and a
 * sign-off gate drawn where it actually sits.
 *
 * All resume-exact: SSO entry, strictly read-only access, CloudWatch tracing,
 * advisory-only output, presented to mixed technical and business audiences.
 */
export function SupplierBeat() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  const sources = [
    { label: "Contracts", detail: "Bedrock Knowledge Base" },
    { label: "Spend", detail: "Five years, in the warehouse" },
  ];
  const trust = [
    "SSO entry",
    "Strictly read-only",
    "CloudWatch tracing",
    "Advisory only, human sign-off",
  ];

  return (
    <section className="relative border-t border-line px-5 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-center gap-4">
          <span className="mono-label text-accent-text">Supplier Rationalisation Agent</span>
          <span className="h-px flex-1 bg-line" />
          <span className="mono-label text-muted">Built on those rules</span>
        </div>

        <MaskReveal
          as="h3"
          className="mt-12 max-w-[18ch] font-display text-[clamp(30px,5vw,72px)] text-text"
          lines={["The first agent that", "lived by the rules."]}
        />

        {/* ── Two sources, one agent, a human at the end ── */}
        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_auto_minmax(0,0.9fr)_auto_minmax(0,0.8fr)]">
          <Stagger className="flex flex-col gap-4" stagger={0.12}>
            {sources.map((source) => (
              <StaggerItem key={source.label}>
                <div className="border border-line-strong bg-ground/80 px-5 py-4">
                  <p className="mono-label text-text">{source.label}</p>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-muted">{source.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Joint reduced={reduced} />

          <Reveal delay={0.35}>
            <div className="border border-accent/60 bg-ground/85 px-5 py-4">
              <p className="mono-label text-accent-text">Agent</p>
              <p className="mt-1.5 text-[13px] leading-[1.5] text-muted">
                AgentCore runtime, Strands. Surfaces consolidation and savings opportunities.
              </p>
            </div>
          </Reveal>

          <Joint reduced={reduced} delay={0.5} />

          <Reveal delay={0.6}>
            <div className="border border-line-strong bg-ground/80 px-5 py-4">
              <p className="mono-label text-text">A person</p>
              <p className="mt-1.5 text-[13px] leading-[1.5] text-muted">
                Advice in, decision out. The agent never signs anything off.
              </p>
            </div>
          </Reveal>
        </div>

        <Stagger className="mt-12 flex flex-wrap gap-3" stagger={0.08}>
          {trust.map((item) => (
            <StaggerItem key={item}>
              <span className="mono-label border border-line px-3 py-2 text-text">{item}</span>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-12">
          <p className="max-w-[58ch] border-l border-accent pl-6 text-[15px] leading-[1.7] text-text md:text-[18px]">
            Presented end to end to mixed technical and business audiences. Designed
            for trust first, because an agent nobody trusts is an agent nobody uses.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** The connective arrow between stages, drawn as a growing rule. */
function Joint({ reduced, delay = 0.25 }: { reduced: boolean; delay?: number }) {
  return (
    <div className="hidden items-center lg:flex" aria-hidden>
      <motion.span
        initial={reduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: EASE, delay }}
        className="block h-px w-14 origin-left bg-accent/70"
      />
      <span className="text-accent-text">→</span>
    </div>
  );
}
