"use client";

import { motion, type MotionValue } from "framer-motion";
import { DeviceFrame } from "@/components/media/Frames";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { asset } from "@/lib/media";
import { AI_WORKFLOW } from "@/lib/story";
import { ScrubScene, StageCaption, StageList } from "./ScrubScene";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The AI workflow, pinned: prompt → plan → build → overload → verified →
 * product.
 *
 * The scene is a terminal the camera never leaves. A two-word prompt becomes a
 * plan, the plan fans out into parallel files, the files multiply past the
 * point of comfort, the terminal names the mess out loud, and then the mess
 * reorganises into a clean grid as the checks go green. The files collapse
 * into a phone running StickIt, which is the literal truth of how that
 * product got built: roughly 25 Claude Code sessions, delivery tracked in
 * Linear.
 *
 * Every terminal line is this repo's real loop (typecheck, lint, build, copy
 * rules, headless screenshots) rather than an invented montage. The chaos to
 * clean transition is carried by the terminal and the chips alone, on purpose:
 * the recovery is the workflow's job, not a special effect's.
 */

/** One file chip, four homes: fanned, chaotic, ordered, converged. */
type Chip = { name: string; fan: [number, number]; chaos: [number, number, number]; grid: [number, number] };

const CHIPS: Chip[] = [
  { name: "plan.md", fan: [18, 26], chaos: [12, 14, -18], grid: [22, 30] },
  { name: "schema.sql", fan: [12, 44], chaos: [6, 60, 24], grid: [22, 42] },
  { name: "receipts.ts", fan: [15, 62], chaos: [20, 82, -30], grid: [22, 54] },
  { name: "capture.tsx", fan: [24, 76], chaos: [38, 8, 40], grid: [22, 66] },
  { name: "confidence.ts", fan: [80, 24], chaos: [88, 40, -42], grid: [70, 30] },
  { name: "ato-rules.ts", fan: [86, 42], chaos: [70, 6, 16], grid: [70, 42] },
  { name: "ask-stickit.tsx", fan: [84, 62], chaos: [92, 74, 34], grid: [70, 54] },
  { name: "eofy-export.ts", fan: [78, 78], chaos: [56, 90, -24], grid: [70, 66] },
  { name: "wfh-calc.ts", fan: [30, 14], chaos: [44, 44, 52], grid: [34, 78] },
  { name: "vehicle-log.tsx", fan: [70, 12], chaos: [26, 34, -50], grid: [46, 78] },
  { name: "paywall.tsx", fan: [8, 80], chaos: [80, 88, 20], grid: [58, 78] },
  { name: "auth.pkce.ts", fan: [92, 82], chaos: [50, 20, -12], grid: [58, 18] },
];

/** Where a chip sits at each stage of the story. */
function chipTarget(chip: Chip, stage: number): { left: string; top: string; rotate: number; opacity: number; scale: number } {
  if (stage <= 1) return { left: "50%", top: "50%", rotate: 0, opacity: 0, scale: 0.6 };
  if (stage === 2) return { left: `${chip.fan[0]}%`, top: `${chip.fan[1]}%`, rotate: 0, opacity: 1, scale: 1 };
  if (stage === 3) return { left: `${chip.chaos[0]}%`, top: `${chip.chaos[1]}%`, rotate: chip.chaos[2], opacity: 1, scale: 1.04 };
  if (stage === 4) return { left: `${chip.grid[0]}%`, top: `${chip.grid[1]}%`, rotate: 0, opacity: 1, scale: 1 };
  return { left: "72%", top: "50%", rotate: 0, opacity: 0, scale: 0.4 }; // 5: into the phone
}

const TERMINAL: Record<number, Array<{ text: string; tone?: "accent" | "muted" | "bad" }>> = {
  0: [{ text: "❯ build this." , tone: "accent" }],
  1: [
    { text: "❯ build this.", tone: "muted" },
    { text: "reading repo context: CLAUDE.md, lib/, app/", tone: "muted" },
    { text: "plan: 6 tasks, 3 parallel sessions", tone: "accent" },
  ],
  2: [
    { text: "session 1/3: receipt capture + parsing", tone: "muted" },
    { text: "session 2/3: ATO categorisation, confidence", tone: "muted" },
    { text: "session 3/3: EOFY export, paywall", tone: "muted" },
  ],
  3: [
    { text: "37 files changed, 12 open questions", tone: "muted" },
    { text: "circular import: receipts → rules → receipts", tone: "bad" },
    { text: "re-reading the whole repo. restructuring.", tone: "bad" },
  ],
  4: [
    { text: "refactor complete.", tone: "accent" },
    { text: "typecheck ✓  lint ✓  build ✓  copy rules ✓", tone: "muted" },
    { text: "screenshots rendered. reviewing the real thing.", tone: "muted" },
  ],
  5: [
    { text: "merged. tracked in Linear.", tone: "muted" },
    { text: "session 25 of ~25. TestFlight build shipped.", tone: "accent" },
  ],
};

export function ClaudeScene() {
  const phone = asset("stickit/app-dashboard");

  return (
    <ScrubScene
      id="claude-scene"
      stages={6}
      perStage={78}
      fallback={
        <StageList stages={AI_WORKFLOW.stages}>
          <MaskReveal
            as="h3"
            className="max-w-[15ch] font-display text-[clamp(30px,7vw,56px)] text-text"
            lines={[...AI_WORKFLOW.title]}
          />
          <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.7] text-muted">{AI_WORKFLOW.lede}</p>
        </StageList>
      }
    >
      {(progress, stage) => <Pinned progress={progress} stage={stage} phone={phone} />}
    </ScrubScene>
  );
}

function Pinned({ stage, phone }: { progress: MotionValue<number>; stage: number; phone: ReturnType<typeof asset> }) {
  const lines = TERMINAL[stage] ?? [];

  return (
    <div className="relative h-full bg-ground">
      {/* Header */}
      <div className="absolute inset-x-0 top-[8svh] px-5 md:px-8">
        <div className="mx-auto flex max-w-[1600px] items-baseline justify-between gap-4">
          <span className="mono-label text-accent-text">{AI_WORKFLOW.kicker}</span>
          <span className="mono-label text-muted">Claude Code · Linear · MCP</span>
        </div>
        <motion.h3
          animate={{ opacity: stage <= 1 ? 1 : 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mx-auto mt-8 max-w-[1600px] font-display text-[clamp(30px,4.6vw,68px)] text-text"
        >
          {AI_WORKFLOW.title.join(" ")}
        </motion.h3>
      </div>

      {/* ── File chips, migrating between formations ── */}
      <div className="absolute inset-x-0 top-[16svh] bottom-[16svh] px-5 md:px-8">
        <div className="relative mx-auto h-full max-w-[1500px]">
          {CHIPS.map((chip) => {
            const t = chipTarget(chip, stage);
            const angry = stage === 3;
            return (
              <motion.span
                key={chip.name}
                initial={false}
                animate={{ left: t.left, top: t.top, rotate: t.rotate, opacity: t.opacity, scale: t.scale }}
                transition={{ duration: 0.9, ease: EASE }}
                className={`mono-label absolute -translate-x-1/2 -translate-y-1/2 border px-2.5 py-1.5 backdrop-blur-sm ${
                  angry ? "border-red-500/50 bg-ground/80 text-text" : "border-line-strong bg-ground/80 text-muted"
                }`}
              >
                {chip.name}
              </motion.span>
            );
          })}

          {/* The product the files become. */}
          <motion.div
            initial={false}
            animate={{ opacity: stage === 5 ? 1 : 0, scale: stage === 5 ? 1 : 0.9, y: stage === 5 ? 0 : 30 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="absolute left-[72%] top-1/2 w-[230px] -translate-x-1/2 -translate-y-1/2 lg:w-[260px]"
          >
            <DeviceFrame asset={phone} sizes="260px" />
          </motion.div>
        </div>
      </div>

      {/* ── The terminal ── */}
      <div className="absolute inset-x-0 bottom-[18svh] px-5 md:px-8">
        <div className="mx-auto max-w-[1600px]">
          <div className="max-w-[560px] border border-line-strong bg-ground/90 backdrop-blur-sm">
            <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
              <span aria-hidden className="flex gap-1.5">
                <span className="size-[6px] rounded-full bg-line-strong" />
                <span className="size-[6px] rounded-full bg-line-strong" />
                <span className="size-[6px] rounded-full bg-line-strong" />
              </span>
              <span className="mono-label text-muted">claude · stickit</span>
            </div>
            <div className="min-h-[92px] px-4 py-3">
              {lines.map((line, i) => (
                <motion.p
                  key={`${stage}-${i}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: EASE, delay: i * 0.14 }}
                  className={`mono-label py-0.5 normal-case tracking-normal ${
                    line.tone === "accent" ? "text-accent-text" : line.tone === "bad" ? "text-red-400" : "text-muted"
                  }`}
                >
                  {line.text}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Stage caption, bottom ── */}
      <div className="absolute inset-x-0 bottom-[7svh] px-5 md:px-8">
        <div className="mx-auto grid max-w-[1600px]">
          {AI_WORKFLOW.stages.map((s: { id: string; label: string; detail: string }, i: number) => {
            // Scene stages 0..5 map onto the five workflow beats; the chaos
            // stage keeps the Build caption, since the mess is part of building.
            const map = [0, 1, 2, 2, 3, 4];
            return (
              <StageCaption
                key={s.id}
                active={map[stage] === i}
                index={i}
                total={AI_WORKFLOW.stages.length}
                label={s.label}
                detail={s.detail}
              />
            );
          })}
        </div>
      </div>

    </div>
  );
}
