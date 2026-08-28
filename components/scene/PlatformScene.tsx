"use client";

import { motion } from "framer-motion";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { PLATFORM } from "@/lib/story";
import { ScrubScene, StageCaption, StageList } from "./ScrubScene";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The OneTWE Agent Hub, pinned, built in front of the visitor.
 *
 * The finished diagram is never shown first. One node appears: a user. Their
 * identity leaves with the request. An agent acts on it. A read path forms.
 * A write path *starts* to form, and gets stopped by the scene's one
 * full-screen statement: READ ≠ WRITE. Then governance arrives, then
 * knowledge and surfaces, and by the final pull-back the visitor realises the
 * thing they scrolled through was the architecture assembling.
 *
 * HTML nodes over one SVG of connectors, same as the old static scene, because
 * labels must stay real text. What changed is time: every node and edge now
 * carries a `stage`, and mounts only when the scrub reaches it.
 *
 * Sanitised throughout. Write servers are "per source system", the warehouse
 * is "the warehouse"; no internal system names, no endpoints.
 */
export function PlatformScene() {
  const stages = PLATFORM.stages;

  return (
    <ScrubScene
      id="platform-scene"
      stages={stages.length}
      perStage={72}
      fallback={
        <StageList stages={stages}>
          <MaskReveal
            as="h3"
            className="max-w-[15ch] font-display text-[clamp(30px,7vw,56px)] text-text"
            lines={[...PLATFORM.title]}
          />
          <ol className="lg:hidden">
            {PLATFORM.nodes.map((node) => (
              <li key={node.id} className="flex items-baseline gap-4 border-t border-line py-4">
                <div>
                  <p className="mono-label text-accent-text">{node.label}</p>
                  <p className="mt-2 text-[14px] leading-[1.6] text-muted">{node.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </StageList>
      }
    >
      {(progress, stage) => {
        const splitMoment = stages[stage].id === "split";
        return (
          <div className="relative h-full">
            {/* ── The diagram, assembling ── */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-5 md:px-8">
              <div
                className="relative mx-auto max-w-[1500px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  aspectRatio: "1500 / 560",
                  // Push in while the system is small, pull back as it completes.
                  transform: `scale(${stage < 2 ? 1.16 : stage < 6 ? 1.06 : 1})`,
                }}
              >
                <svg aria-hidden viewBox="0 0 150 56" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                  {PLATFORM.edges.map((edge) => {
                    const a = PLATFORM.nodes.find((n) => n.id === edge.from)!;
                    const b = PLATFORM.nodes.find((n) => n.id === edge.to)!;
                    const on = stage >= edge.stage;
                    // Percent coords → viewBox units (150 × 56 matches the box).
                    const ax = a.x * 1.5, ay = a.y * 0.56, bx = b.x * 1.5, by = b.y * 0.56;
                    const midX = (ax + bx) / 2;
                    const d =
                      ay === by
                        ? `M ${ax} ${ay} L ${bx} ${by}`
                        : `M ${ax} ${ay} L ${midX} ${ay} L ${midX} ${by} L ${bx} ${by}`;
                    const isWrite = edge.to === "write";
                    return (
                      <motion.path
                        key={`${edge.from}-${edge.to}`}
                        d={d}
                        fill="none"
                        stroke={isWrite && splitMoment ? "var(--accent)" : "var(--accent)"}
                        strokeOpacity={isWrite && splitMoment ? 0.95 : 0.6}
                        strokeWidth={0.28}
                        initial={false}
                        animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
                        transition={{ duration: 0.9, ease: EASE }}
                      />
                    );
                  })}
                </svg>

                {PLATFORM.nodes.map((node) => {
                  const on = stage >= node.stage;
                  const hot =
                    (splitMoment && (node.id === "read" || node.id === "write")) ||
                    (stages[stage].id === node.id);
                  return (
                    <motion.div
                      key={node.id}
                      initial={false}
                      animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.85 }}
                      transition={{ duration: 0.55, ease: EASE }}
                      className="absolute w-[17%] -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    >
                      <div
                        className={`border px-4 py-3 backdrop-blur-sm transition-colors duration-500 ${
                          hot ? "border-accent/70 bg-ground/90" : "border-line-strong bg-ground/80"
                        }`}
                      >
                        <p className={`mono-label ${hot ? "text-accent-text" : "text-text"}`}>{node.label}</p>
                        <p className="mt-2 text-[12px] leading-[1.45] text-muted">{node.detail}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* ── READ ≠ WRITE: the one full-screen statement ── */}
            <motion.div
              animate={{ opacity: splitMoment ? 1 : 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              aria-hidden={!splitMoment}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              style={{ background: "color-mix(in srgb, var(--ground) 62%, transparent)" }}
            >
              <p className="font-display text-[clamp(44px,9vw,150px)] text-text">
                Read <span className="text-accent-text">≠</span> Write
              </p>
            </motion.div>

            {/* ── Header + caption ── */}
            <div className="absolute inset-x-0 top-[9svh] px-5 md:px-8">
              <div className="mx-auto flex max-w-[1600px] items-baseline justify-between gap-4">
                <span className="mono-label text-accent-text">{PLATFORM.kicker}</span>
                <span className="mono-label text-muted">AWS Bedrock AgentCore</span>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-[8svh] px-5 md:px-8">
              <div className="mx-auto grid max-w-[1600px]">
                {stages.map((s, i) => (
                  <StageCaption
                    key={s.id}
                    active={stage === i}
                    index={i}
                    total={stages.length}
                    label={s.label}
                    detail={s.detail}
                  />
                ))}
              </div>
            </div>
          </div>
        );
      }}
    </ScrubScene>
  );
}
