"use client";

import { motion } from "framer-motion";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { MYSECURESEND } from "@/lib/story";
import { ScrubScene, StageCaption, StageList } from "./ScrubScene";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The secure-file journey, pinned: one document, watched the whole way.
 *
 * The camera never cuts. A file sits in the middle of the frame as readable
 * lines; encryption scrambles those lines into cipher in place; the payload
 * and its key visibly part company onto two rails; and they only meet again at
 * the recipient. The product's entire argument is that separation, so the
 * scene's job is to make the two-channel split something you watch happen
 * rather than read about.
 *
 * Deterministic cipher text, seeded per line: no Math.random, so screenshots
 * and hydration stay stable.
 */

const PLAIN = ["Referral, J. Citizen", "DOB 12/04/1968", "Imaging report", "Medicare 2428 xxxx x", "Dr M. Chen, Clinic"];

function cipherLine(seed: number): string {
  let out = "";
  for (let i = 0; i < 22; i++) {
    const v = Math.abs(Math.sin(seed * 91.7 + i * 13.3)) * 16;
    out += Math.floor(v).toString(16);
  }
  return out;
}

export function MSSJourneyScene() {
  const stages = MYSECURESEND.journey;

  return (
    <ScrubScene
      id="mss-scene"
      stages={stages.length}
      perStage={72}
      fallback={
        <StageList stages={stages}>
          <MaskReveal
            as="h3"
            className="max-w-[16ch] font-display text-[clamp(30px,7vw,56px)] text-text"
            lines={[...MYSECURESEND.hook]}
          />
        </StageList>
      }
    >
      {(progress, stage) => {
        const encrypted = stage >= 1;
        const split = stage >= 3;
        const arrived = stage >= 4;
        return (
          <div className="relative h-full">
            {/* Rails: payload above, key below. Plain divs scaling from the
                left, because they are straight lines and a div cannot develop
                dash artifacts. */}
            <div aria-hidden className="absolute inset-x-[8%] top-[36%]">
              <motion.span
                initial={false}
                animate={{ scaleX: split ? 1 : 0 }}
                transition={{ duration: 1, ease: EASE }}
                className="block h-px origin-left bg-accent/70"
              />
            </div>
            <div aria-hidden className="absolute inset-x-[8%] top-[64%]">
              <motion.span
                initial={false}
                animate={{ scaleX: split ? 1 : 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.15 }}
                className="block h-px origin-left bg-line-strong"
              />
            </div>

            {/* ── The document itself ── */}
            <motion.div
              initial={false}
              animate={{
                left: split ? "72%" : "50%",
                top: split ? "42%" : "50%",
                scale: split ? 0.82 : 1,
              }}
              transition={{ duration: 1, ease: EASE }}
              className="absolute w-[300px] -translate-x-1/2 -translate-y-1/2 md:w-[360px]"
            >
              <div className={`border bg-raise/95 backdrop-blur-sm transition-colors duration-700 ${encrypted ? "border-accent/50" : "border-line-strong"}`}>
                <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                  <span className="mono-label text-muted">{encrypted ? "payload.enc" : "referral.pdf"}</span>
                  <span className={`mono-label ${encrypted ? "text-accent-text" : "text-muted"}`}>
                    {encrypted ? "AES-256" : "25 MB max"}
                  </span>
                </div>
                <div className="px-4 py-4">
                  {PLAIN.map((line, i) => (
                    <div key={i} className="relative py-1">
                      <motion.p
                        animate={{ opacity: encrypted ? 0 : 1 }}
                        transition={{ duration: 0.4, ease: EASE, delay: i * 0.07 }}
                        className="text-[13px] leading-[1.5] text-muted"
                      >
                        {line}
                      </motion.p>
                      <motion.p
                        animate={{ opacity: encrypted ? 1 : 0 }}
                        transition={{ duration: 0.4, ease: EASE, delay: i * 0.07 }}
                        className="mono-label absolute inset-x-4 top-1 normal-case tracking-[0.08em] text-accent-text/80"
                      >
                        {cipherLine(i + 1)}
                      </motion.p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* ── The key, taking its own road ── */}
            <motion.div
              initial={false}
              animate={{
                left: split ? "40%" : "50%",
                top: split ? "62%" : "54%",
                opacity: split ? 1 : 0,
                scale: split ? 1 : 0.7,
              }}
              transition={{ duration: 1, ease: EASE }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <span className="mono-label border border-line-strong bg-ground/90 px-3 py-2 text-text backdrop-blur-sm">
                password → SMS / email / DOB
              </span>
            </motion.div>

            {/* ── The recipient, where the channels meet ── */}
            <motion.div
              initial={false}
              animate={{ opacity: arrived ? 1 : 0, scale: arrived ? 1 : 0.9 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="absolute right-[6%] top-[46%] w-[210px]"
            >
              <div className="border border-accent/60 bg-ground/90 px-4 py-3 backdrop-blur-sm">
                <p className="mono-label text-accent-text">Recipient</p>
                <p className="mt-2 text-[12px] leading-[1.5] text-muted">
                  Two channels, two layers. The file opens; the system keeps nothing.
                </p>
              </div>
            </motion.div>

            {/* Header + caption */}
            <div className="absolute inset-x-0 top-[9svh] px-5 md:px-8">
              <div className="mx-auto flex max-w-[1600px] items-baseline justify-between gap-4">
                <span className="mono-label text-accent-text">{MYSECURESEND.index}</span>
                <span className="mono-label text-muted">{MYSECURESEND.name}</span>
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
