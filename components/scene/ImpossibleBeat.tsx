"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { useMediaQuery } from "@/lib/use-media-query";
import { IMPOSSIBLE } from "@/lib/story";

/**
 * The statement, with the receipts stapled to it.
 *
 * It sits directly after the FinOps beat because that is where the evidence
 * just happened: a blocked route did not end the demo, it changed the route.
 * The line gets the full-screen counter-drift treatment the chapter
 * transitions use, and then three receipts keep it from being a poster slogan.
 * Each one is something that was supposed to be blocked and happened anyway,
 * which is the only honest way to put type this big on a page.
 */
export function ImpossibleBeat() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section ref={ref} className="relative border-t border-line px-5 py-28 md:px-8 md:py-44">
      <div className="mx-auto max-w-[1600px]">
        <motion.div style={reduced ? undefined : { y }}>
          <MaskReveal
            as="p"
            className="max-w-[13ch] font-display text-[clamp(44px,9vw,150px)] text-text"
            lines={[...IMPOSSIBLE.line]}
          />
          <Reveal className="mt-8" delay={0.15}>
            <p className="mono-label text-accent-text">{IMPOSSIBLE.sub}</p>
          </Reveal>
        </motion.div>

        <Stagger className="mt-20 grid gap-x-10 gap-y-12 md:mt-28 md:grid-cols-3" stagger={0.1}>
          {IMPOSSIBLE.receipts.map((receipt, i) => (
            <StaggerItem key={receipt.label}>
              <div className="h-full border-t border-line-strong pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="mono-label text-accent-text">{receipt.label}</p>
                  <p className="mono-label text-muted">{String(i + 1).padStart(2, "0")}</p>
                </div>
                <p className="mt-5 max-w-[40ch] text-[15px] leading-[1.7] text-muted md:text-[16px]">
                  {receipt.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
