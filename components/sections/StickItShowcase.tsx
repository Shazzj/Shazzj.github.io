"use client";

import { motion } from "framer-motion";
import { BrowserFrame, DeviceFrame } from "@/components/media/Frames";
import { Magnetic } from "@/components/motion/Magnetic";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Footnote } from "@/components/story/Footnote";
import { StickyScene } from "@/components/story/StickyScene";
import { asset } from "@/lib/media";
import { STICKIT } from "@/lib/story";
import { useMediaQuery } from "@/lib/use-media-query";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * StickIt — the consumer product.
 *
 * Warm, direct, a bit funny, and built around one phone. Its whole feeling
 * should be the opposite of the MySecureSend section that follows: this is
 * something a person opens on the train, that one is infrastructure.
 *
 * The device holds still while the copy walks the four beats. It only carries
 * the one real app screenshot that exists — the callout chip is what changes
 * per beat, rather than four screens cut out of the marketing site and passed
 * off as product UI.
 */
export function StickItShowcase() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const phone = asset("stickit/app-dashboard");
  const site = asset("stickit/hero");
  const how = asset("stickit/how-it-works");

  return (
    <section className="relative border-t border-line">
      {/* ── Hook ── */}
      <div className="px-5 pb-4 pt-28 md:px-8 md:pt-40">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex items-center gap-4">
            <span className="mono-label text-accent-text">{STICKIT.index}</span>
            <span className="h-px flex-1 bg-line" />
            <span className="mono-label text-muted">{STICKIT.name}</span>
          </div>

          <MaskReveal
            as="h3"
            className="mt-12 font-display text-[clamp(44px,10vw,150px)] text-text"
            lines={[...STICKIT.hook]}
          />
          <MaskReveal
            as="p"
            className="mt-4 max-w-[18ch] font-display text-[clamp(26px,4.4vw,64px)] text-muted"
            lines={[...STICKIT.hookTwo]}
            delay={0.12}
          />

          <Reveal className="mt-10 max-w-[56ch]" delay={0.2}>
            <p className="text-[16px] leading-[1.7] text-muted md:text-[19px]">{STICKIT.lede}</p>
          </Reveal>
        </div>
      </div>

      {/* ── The receipt, read ──
          The mechanism in one picture: a receipt floats in, a scan line passes,
          and the four fields the AI actually extracts leave the paper and head
          for the product. Sample values, obviously; the fields are the real
          ones. */}
      <div className="px-5 pt-20 md:px-8 md:pt-28">
        <div className="mx-auto grid max-w-[1600px] items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 30, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative mx-auto w-[250px]"
          >
            <div className="border border-line-strong bg-raise px-5 py-6 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.7)]">
              <p className="mono-label text-text">MERCHANT PTY LTD</p>
              <p className="mono-label mt-1 text-muted">12 MAR · 09:41</p>
              <span aria-hidden className="my-4 block h-px w-full bg-line" />
              {["FLAT WHITE        5.00", "NOTEBOOK A5      9.20", "GST INCL          1.29", "TOTAL           14.20"].map((line) => (
                <p key={line} className="mono-label py-1 normal-case tracking-[0.08em] text-muted">{line}</p>
              ))}
              <span aria-hidden className="mt-4 block h-2 w-full" style={{ background: "repeating-linear-gradient(90deg, var(--line-strong) 0 2px, transparent 2px 5px)" }} />
            </div>
            {/* The scan line. */}
            {!reduced && (
              <motion.span
                aria-hidden
                initial={{ top: "2%" }}
                whileInView={{ top: ["2%", "96%", "2%"] }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 2.4, ease: "easeInOut", delay: 0.6 }}
                className="absolute inset-x-[-6%] h-[2px] bg-accent/80 shadow-[0_0_18px_rgba(204,255,0,0.5)]"
              />
            )}
          </motion.div>

          <div>
            <p className="mono-label text-muted">What leaves the paper</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {["Merchant", "Amount", "Date", "GST"].map((field, i) => (
                <motion.span
                  key={field}
                  initial={reduced ? false : { opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 1 + i * 0.18 }}
                  className="mono-label border border-accent/60 px-3 py-2 text-accent-text"
                >
                  {field}
                </motion.span>
              ))}
            </div>
            <motion.p
              initial={reduced ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, ease: EASE, delay: 1.9 }}
              className="mt-8 max-w-[44ch] text-[15px] leading-[1.7] text-muted md:text-[17px]"
            >
              You never type a number in manually. The receipt is the interface;
              everything after it is the product.
            </motion.p>
          </div>
        </div>
      </div>

      {/* ── Sticky product walk ── */}
      <StickyScene
        steps={STICKIT.beats.map((b) => ({ id: b.id, label: b.label, title: b.title, body: b.body }))}
        side="left"
        className="pt-16 md:pt-24"
      >
        {(active) => (
          // `w-fit` matters: in the stacked (mobile / reduced-motion) layout this
          // wrapper is full width, and the halo's negative inset would then bleed
          // past the page gutter and widen the document. Shrinking it to the
          // phone keeps the glow attached to the thing it is glowing around.
          <div className="relative mx-auto w-fit">
            {/* Warm halo — StickIt's own brand colour, not this site's accent,
                because it is standing in for their product. */}
            <div
              aria-hidden
              className="absolute -inset-10 -z-10 rounded-full opacity-40 blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(245,190,40,0.28), transparent 62%)" }}
            />
            <motion.div
              animate={reduced ? undefined : { rotate: active % 2 === 0 ? -2 : 2, y: active * -6 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="w-[240px] sm:w-[280px] lg:w-[320px]"
            >
              <DeviceFrame asset={phone} sizes="(max-width: 640px) 240px, 320px" />
            </motion.div>

            {/* The one thing that changes per beat. */}
            <div className="mt-8 flex justify-center">
              <motion.span
                key={STICKIT.beats[active].chip}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="mono-label border border-accent/60 bg-ground/80 px-3 py-2 text-accent-text backdrop-blur-sm"
              >
                {STICKIT.beats[active].chip}
              </motion.span>
            </div>
          </div>
        )}
      </StickyScene>

      {/* ── The numbers that are actually the ATO's ── */}
      <div className="px-5 md:px-8">
        <div className="mx-auto max-w-[1600px]">
          <Stagger className="grid gap-x-10 gap-y-10 border-t border-line pt-10 md:grid-cols-3" stagger={0.08}>
            {STICKIT.facts.map((fact) => (
              <StaggerItem key={fact.label}>
                <p className="mono-label text-muted">{fact.label}</p>
                <p className="mt-4 font-display text-[clamp(32px,4.4vw,56px)] text-accent-text">
                  {fact.value}
                </p>
                <p className="mt-3 max-w-[34ch] text-[14px] leading-[1.6] text-muted">
                  {fact.detail}
                </p>
              </StaggerItem>
            ))}
          </Stagger>

          <Footnote>
            Rates are the ATO&apos;s published figures for the current financial year,
            not StickIt&apos;s. The product calculates against them.
          </Footnote>
        </div>
      </div>

      {/* ── The site he also built ── */}
      <div className="px-5 pb-28 pt-24 md:px-8 md:pb-40 md:pt-32">
        <div className="mx-auto max-w-[1600px]">
          <Stagger className="grid gap-8 lg:grid-cols-2" stagger={0.1}>
            <StaggerItem>
              <BrowserFrame
                asset={site}
                label="stickit.tax"
                sizes="(max-width: 1024px) 100vw, 46vw"
                maxRatio="16 / 10"
              />
            </StaggerItem>
            <StaggerItem>
              <BrowserFrame
                asset={how}
                label="stickit.tax/#how-it-works"
                sizes="(max-width: 1024px) 100vw, 46vw"
                maxRatio="16 / 10"
              />
            </StaggerItem>
          </Stagger>

          <Reveal className="mt-14">
            <div className="flex flex-wrap items-end justify-between gap-8 border-t border-line pt-8">
              <div>
                <p className="mono-label text-muted">Stack</p>
                <ul className="mt-4 flex max-w-[52ch] flex-wrap gap-x-4 gap-y-2">
                  {STICKIT.stack.map((item) => (
                    <li key={item} className="mono-label text-text">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 max-w-[46ch] text-[14px] leading-[1.6] text-muted">
                  {STICKIT.status}
                </p>
              </div>

              <Magnetic radius={50}>
                <a
                  href={STICKIT.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-accent"
                >
                  Visit stickit.tax
                  <span aria-hidden>↗</span>
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
