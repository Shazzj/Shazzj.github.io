"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { boundary, network, rows } from "@/lib/formations";
import { ENTERPRISE_SCENE } from "@/lib/story";
import { ScrubScene, StageCaption, StageList } from "./ScrubScene";

const MorphCanvas = dynamic(() => import("./MorphCanvas").then((m) => m.MorphCanvas), { ssr: false });

const COUNT = 2600;

/**
 * Chapter 02, pinned: the rotations, walked as one system growing up.
 *
 * The particles that were a model's answer become database rows (data
 * engineering), a boundary forms around them (cyber), the isolated systems
 * grow connections (automation), one node lights accent (an agent), and the
 * camera pulls back to show the whole network (architecture). The same atoms,
 * being promoted through the same career.
 *
 * The pull-back at the end is the argument: each rotation looks complete until
 * the next one reframes it as a component.
 */
export function EnterpriseScene() {
  const formations = useMemo(
    () => [
      rows(COUNT),
      boundary(COUNT),
      network(COUNT, 0.35),
      network(COUNT, 1),
      network(COUNT, 1),
    ],
    [],
  );

  const stages = ENTERPRISE_SCENE.stages;

  return (
    <ScrubScene
      id="enterprise-scene"
      stages={stages.length}
      perStage={80}
      fallback={
        <StageList stages={stages}>
          <MaskReveal
            as="h3"
            className="max-w-[15ch] font-display text-[clamp(30px,7vw,56px)] text-text"
            lines={["Three rotations,", "one system."]}
          />
        </StageList>
      }
    >
      {(progress, stage) => (
        <div className="relative h-full">
          <MorphCanvas
            formations={formations}
            progress={progress}
            // The agent stage tints more of the field accent; the camera pushes
            // in through the middle stages and pulls back for architecture.
            accentRate={stage >= 3 ? 0.1 : 0.04}
            camera={(p) => {
              const inHold = Math.min(p / 0.7, 1);
              const out = Math.max(0, (p - 0.78) / 0.22);
              return { zoom: 1 + inHold * 0.16 - out * 0.3, x: 0, y: 0 };
            }}
            className="absolute inset-0"
          />

          {/* Chapter-scale stage word, top left. The badge tracks the real
              rotation: three of them, with the architecture rotation carrying
              automation, agents and the platform inside it. */}
          <div className="absolute inset-x-0 top-[12svh] px-5 md:px-8">
            <div className="mx-auto max-w-[1600px]">
              <p className="mono-label text-muted">
                Rotation {stages[stage].rotation} / 03
                <span className="text-accent-text"> · {stages[stage].rotationLabel}</span>
              </p>
              <h3 className="mt-4 font-display text-[clamp(34px,5.4vw,80px)] text-text">
                {stages[stage].label}
              </h3>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-[9svh] px-5 md:px-8">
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
      )}
    </ScrubScene>
  );
}
