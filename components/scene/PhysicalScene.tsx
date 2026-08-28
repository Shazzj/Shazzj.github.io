"use client";

import { motion } from "framer-motion";
import { BrowserFrame } from "@/components/media/Frames";
import { MediaFigure } from "@/components/media/MediaFigure";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { asset, hasAsset } from "@/lib/media";
import { PHYSICAL } from "@/lib/story";
import { Ticks } from "@/components/story/TechnicalLabel";
import { ScrubScene } from "./ScrubScene";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The digital → physical pull-back.
 *
 * Everything on the site so far has lived behind glass. Here the camera backs
 * out of the screen: the product UI shrinks until it is visibly a monitor on a
 * drawn desk, the drawing gains blueprint ticks and a stand and a desk edge,
 * and then the drawing cross-fades into the actual photograph of the actual
 * desk, monitor running code, which is where every previous chapter was built.
 *
 * The desk photo is small (360px source), so it is framed as a technical crop
 * with measurement ticks rather than blown up to full bleed, which its pixels
 * could not survive.
 */
export function PhysicalScene() {
  const desk = hasAsset("personal/desk") ? asset("personal/desk") : null;
  const mss = asset("mysecuresend/hero");

  return (
    <ScrubScene
      id="physical-scene"
      stages={3}
      perStage={80}
      fallback={
        <div className="px-5 py-20 md:px-8">
          <div className="mx-auto max-w-[1600px]">
            <MaskReveal
              as="h3"
              className="max-w-[16ch] font-display text-[clamp(30px,7vw,56px)] text-text"
              lines={[...PHYSICAL.question]}
            />
            {desk && (
              <figure className="mt-12 max-w-[420px]">
                <MediaFigure asset={desk} sizes="420px" className="w-full" />
                <figcaption className="mono-label mt-4 normal-case tracking-normal text-muted">
                  {PHYSICAL.caption}
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      }
    >
      {(progress, stage) => (
        <div className="relative flex h-full items-center justify-center px-5 md:px-8">
          {/* ── The screen, receding ── */}
          <motion.div
            initial={false}
            animate={{
              scale: stage === 0 ? 1 : stage === 1 ? 0.44 : 0.34,
              y: stage === 0 ? 0 : stage === 1 ? "-6svh" : "-8svh",
              opacity: stage === 2 ? 0 : 1,
            }}
            transition={{ duration: 1, ease: EASE }}
            className="w-[min(78vw,1050px)]"
          >
            <BrowserFrame asset={mss} label="mysecuresend.com.au" sizes="1050px" maxRatio="16 / 9" />
            {/* Monitor stand + desk line: the giveaway that this was hardware all along. */}
            <motion.div
              initial={false}
              animate={{ opacity: stage === 1 ? 1 : 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              aria-hidden
              className="flex flex-col items-center"
            >
              <div className="h-16 w-[8%] border-x border-b border-line-strong bg-raise/60" />
              <div className="h-1 w-[36%] border border-line-strong bg-raise" />
              <div className="mt-1 h-px w-[220%] max-w-[92vw] bg-line-strong" />
            </motion.div>
          </motion.div>

          {/* The question, over the pull-back. */}
          <motion.div
            initial={false}
            animate={{ opacity: stage === 1 ? 1 : 0, y: stage === 1 ? 0 : 20 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="absolute inset-x-0 bottom-[14svh] px-5 text-center md:px-8"
          >
            <p className="mx-auto max-w-[22ch] font-display text-[clamp(28px,4.6vw,64px)] text-text">
              {PHYSICAL.question.join(" ")}
            </p>
          </motion.div>

          {/* ── The real desk ── */}
          {desk && (
            <motion.figure
              initial={false}
              animate={{ opacity: stage === 2 ? 1 : 0, scale: stage === 2 ? 1 : 0.94 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="absolute w-[min(88vw,460px)]"
            >
              <Ticks className="mb-4 opacity-60" count={18} />
              <div className="border border-line-strong">
                <MediaFigure asset={desk} sizes="460px" className="w-full" />
              </div>
              <figcaption className="mono-label mt-4 flex items-start gap-3 normal-case tracking-normal text-muted">
                <span aria-hidden className="mt-[5px] inline-block size-[5px] shrink-0 bg-accent" />
                {PHYSICAL.caption}
              </figcaption>
            </motion.figure>
          )}
        </div>
      )}
    </ScrubScene>
  );
}
