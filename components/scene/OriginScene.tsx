"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { clusters, columns, focus, grid, waveform } from "@/lib/formations";
import { ORIGIN_SCENE } from "@/lib/story";
import { ScrubScene, StageCaption, StageList } from "./ScrubScene";

const MorphCanvas = dynamic(() => import("./MorphCanvas").then((m) => m.MorphCanvas), { ssr: false });

const EASE = [0.16, 1, 0.3, 1] as const;
const COUNT = 2600;

/**
 * Chapter 01, pinned: the thesis, told by the particles.
 *
 * The field the visitor has been looking at since the hero compresses into a
 * speech waveform, the waveform bins itself into measured features, the
 * features split toward two competing models, and the models resolve into a
 * single point of understanding. Input, features, model, answer: the actual
 * shape of the thesis, walked rather than captioned.
 *
 * The labels stay generic on purpose. SVM and CNN are the real thesis models;
 * the feature set is not enumerated in the resume, so the scene shows *that*
 * features exist rather than inventing which ones.
 */
export function OriginScene() {
  const formations = useMemo(
    () => [
      grid(COUNT),
      waveform(COUNT),
      columns(COUNT),
      clusters(COUNT, [[-0.45, 0.02], [0.45, 0.02]]),
      focus(COUNT),
    ],
    [],
  );

  const stages = ORIGIN_SCENE.stages;

  return (
    <ScrubScene
      id="origin-scene"
      stages={stages.length}
      perStage={80}
      fallback={
        <StageList stages={stages}>
          <MaskReveal
            as="h3"
            className="max-w-[16ch] font-display text-[clamp(30px,7vw,56px)] text-text"
            lines={[...ORIGIN_SCENE.question]}
          />
        </StageList>
      }
    >
      {(progress, stage) => (
        <div className="relative h-full">
          <MorphCanvas
            formations={formations}
            progress={progress}
            accentRate={0.05}
            camera={(p) => ({ zoom: 1 + p * 0.14, x: 0, y: 0 })}
            className="absolute inset-0"
          />

          {/* The question, holding over the waveform then giving way. */}
          <motion.div
            animate={{ opacity: stage <= 1 ? 1 : 0, y: stage <= 1 ? 0 : -24 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="absolute inset-x-0 top-[14svh] px-5 text-center md:px-8"
          >
            <p className="mono-label text-accent-text">Honours thesis, UTS</p>
            <h3 className="mx-auto mt-6 max-w-[20ch] font-display text-[clamp(28px,4.6vw,64px)] text-text">
              {ORIGIN_SCENE.question.join(" ")}
            </h3>
          </motion.div>

          {/* Model labels arrive when the clusters do. */}
          {(["SVM", "CNN"] as const).map((model, i) => (
            <motion.span
              key={model}
              animate={{ opacity: stage === 3 ? 1 : 0, scale: stage === 3 ? 1 : 0.9 }}
              transition={{ duration: 0.5, ease: EASE, delay: i * 0.08 }}
              className="mono-label absolute top-1/2 border border-accent/60 bg-ground/80 px-3 py-2 text-accent-text backdrop-blur-sm"
              style={{ left: i === 0 ? "30%" : "66%", transform: "translateY(-140%)" }}
            >
              {model}
            </motion.span>
          ))}

          {/* Stage caption, pinned to the lower left. */}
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
