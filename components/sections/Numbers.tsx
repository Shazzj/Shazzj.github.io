"use client";

import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/lib/use-media-query";
import { NUMBERS } from "@/lib/story";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The receipts.
 *
 * Every figure here is something Shaz stated or something published on one of
 * his own product sites. Nothing is estimated, rounded up, or inferred. A
 * portfolio that invents a metric is worth less than one that leaves the space
 * empty, so this section is short on purpose: four numbers that are true beat
 * twelve that are decorative.
 */
export function Numbers() {
  return (
    <section id="receipts" className="relative scroll-mt-20 border-t border-line px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-center gap-4">
          <span className="mono-label text-accent-text">Receipts</span>
          <span className="h-px flex-1 bg-line" />
          <span className="mono-label text-muted">Nothing estimated</span>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {NUMBERS.map((item, i) => (
            <Figure key={item.label} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Figure({
  item,
  index,
}: {
  item: (typeof NUMBERS)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const numeric = Number(item.value);
  const countable = Number.isFinite(numeric);
  const [counted, setCounted] = useState<string | null>(null);

  // Derived during render rather than pushed from the effect. Anything that is
  // not a number, and everything under reduced motion, resolves to its final
  // value immediately: a figure reading "0" because an animation never fired
  // is a bug, not a graceful degradation. The effect only ever writes state
  // from inside the animation callback, which is also what keeps the
  // no-setState-in-an-effect rule satisfied.
  const display = !countable || reduced ? item.value : (counted ?? "0");

  useEffect(() => {
    if (!countable || reduced || !inView) return;
    // Match the target's own precision: "195" counts in integers, "16.6"
    // counts in tenths. Rounding 16.6 to 17 is exactly the kind of casual
    // inflation the panel's "nothing estimated" header forbids.
    const decimals = item.value.includes(".") ? 1 : 0;
    const controls = animate(0, numeric, {
      duration: 1.1,
      ease: EASE,
      delay: index * 0.08,
      onUpdate: (v) => setCounted(v.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, countable, numeric, reduced, index, item.value]);

  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.7, ease: EASE, delay: index * 0.08 }}
      className="border-t border-line-strong pt-6"
    >
      <p className="mono-label text-muted">{item.label}</p>
      <p className="mt-6 flex items-baseline gap-2">
        <span className="font-display text-[clamp(52px,7vw,104px)] leading-[0.9] text-text tabular-nums">
          {display}
        </span>
        <span className="mono-label text-accent-text">{item.unit}</span>
      </p>
      <p className="mt-5 max-w-[34ch] text-[14px] leading-[1.7] text-muted">{item.body}</p>
    </motion.div>
  );
}
