"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MYSECURESEND } from "@/lib/story";
import { useMediaQuery } from "@/lib/use-media-query";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * What actually happens to a file, drawn as two channels.
 *
 * The whole product argument is that the document and its key travel
 * separately, so the diagram has to show two rails, not one pipeline. The
 * payload runs along the top; the password runs along the bottom, and they only
 * meet at the recipient. Everything else about the product follows from that
 * shape.
 *
 * Deliberately no padlock icons, no binary rain, no shield. Stock cybersecurity
 * imagery says "security" without saying anything; a diagram of the mechanism
 * says the actual thing.
 */
export function DataJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.65"] });

  // The two markers travel at slightly different rates, so they visibly do not
  // share a channel.
  const payload = useTransform(scrollYProgress, [0.05, 0.85], ["0%", "100%"]);
  const key = useTransform(scrollYProgress, [0.18, 0.95], ["0%", "100%"]);
  const rail = useTransform(scrollYProgress, [0, 0.7], [0, 1]);

  const [file, encrypt, send, keyStep, recipient] = MYSECURESEND.journey;

  return (
    <div ref={ref} className="mt-16 md:mt-24">
      {/* ── The rails ── */}
      <div className="relative hidden md:block">
        {/* Payload channel */}
        <Channel
          label="Payload"
          tone="accent"
          progress={rail}
          marker={payload}
          reduced={Boolean(reduced)}
          stops={[file, encrypt, send]}
        />

        <div className="h-14" />

        {/* Key channel */}
        <Channel
          label="Key"
          tone="muted"
          progress={rail}
          marker={key}
          reduced={Boolean(reduced)}
          stops={[keyStep]}
          sparse
        />

        {/* Where they meet. */}
        <div className="mt-14 flex justify-end">
          <div className="w-full max-w-[280px] border border-accent/60 bg-ground/85 px-5 py-4 backdrop-blur-sm">
            <p className="mono-label text-accent-text">{recipient.label}</p>
            <p className="mt-2 text-[13px] leading-[1.5] text-muted">{recipient.detail}</p>
          </div>
        </div>
      </div>

      {/* ── Mobile: the same sequence, stacked ── */}
      <ol className="md:hidden">
        {MYSECURESEND.journey.map((stop, i) => (
          <motion.li
            key={stop.id}
            initial={reduced ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, ease: EASE, delay: i * 0.06 }}
            className="flex items-baseline gap-4 border-t border-line py-4"
          >
            <span className="mono-label w-6 shrink-0 text-muted">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <p className="mono-label text-accent-text">{stop.label}</p>
              <p className="mt-2 text-[14px] leading-[1.6] text-muted">{stop.detail}</p>
            </div>
          </motion.li>
        ))}
      </ol>

      <p className="sr-only">
        The encrypted file travels one channel from sender to recipient. The password
        travels a separate channel: SMS, email or date of birth. They meet only at the
        recipient.
      </p>
    </div>
  );
}

function Channel({
  label,
  tone,
  progress,
  marker,
  reduced,
  stops,
  sparse = false,
}: {
  label: string;
  tone: "accent" | "muted";
  progress: import("framer-motion").MotionValue<number>;
  marker: import("framer-motion").MotionValue<string>;
  reduced: boolean;
  stops: readonly { id: string; label: string; detail: string }[];
  sparse?: boolean;
}) {
  return (
    <div>
      <div className="mb-5 flex items-center gap-4">
        <span className={`mono-label ${tone === "accent" ? "text-accent-text" : "text-muted"}`}>
          {label}
        </span>
        <span className="h-px flex-1 bg-line" />
      </div>

      {/* Rail + travelling marker */}
      <div className="relative h-px w-full bg-line">
        <motion.span
          aria-hidden
          style={reduced ? { scaleX: 1 } : { scaleX: progress }}
          className={`absolute inset-0 block h-px origin-left ${
            tone === "accent" ? "bg-accent" : "bg-line-strong"
          }`}
        />
        {!reduced && (
          <motion.span
            aria-hidden
            style={{ left: marker }}
            className={`absolute top-1/2 block size-[9px] -translate-x-1/2 -translate-y-1/2 ${
              tone === "accent" ? "bg-accent" : "bg-text"
            }`}
          />
        )}
      </div>

      <div
        className={`mt-6 grid gap-6 ${sparse ? "grid-cols-1 max-w-[420px]" : "grid-cols-3"}`}
      >
        {stops.map((stop, i) => (
          <motion.div
            key={stop.id}
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: EASE, delay: i * 0.1 }}
          >
            <p className="mono-label text-text">{stop.label}</p>
            <p className="mt-2 max-w-[34ch] text-[13px] leading-[1.55] text-muted">
              {stop.detail}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
