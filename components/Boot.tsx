"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useState, useSyncExternalStore } from "react";
import { SITE } from "@/lib/site";

const KEY = "shaz-boot-played";
/** Never let a stuck boot screen hold the page hostage. */
const FALLBACK_MS = 2600;

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* ── "Has the boot screen finished?", as an external store ─────────────────
   A store rather than state + an effect, so consumers read the already-settled
   value on their first render. Visitors who skip the boot screen — a second
   page view, or reduced motion — get no setState cascade and no flash. */

let done = false;
const listeners = new Set<() => void>();

function markDone() {
  if (done) return;
  done = true;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const fallback = done ? undefined : setTimeout(markDone, FALLBACK_MS);
  return () => {
    listeners.delete(listener);
    if (fallback) clearTimeout(fallback);
  };
}

/** Resolves once the boot screen has cleared. Hero animations wait on this. */
export function useBootDone() {
  return useSyncExternalStore(
    subscribe,
    () => done,
    () => false,
  );
}

/**
 * The load-in: a flat panel with a filling rule and a counter, which then lifts
 * away. Once per tab, and not at all under reduced motion.
 *
 * It is deliberately mono and unstyled-looking — a status line, not a splash
 * screen. The site's first statement should be that it is precise.
 *
 * It only plays on the home page. This is the front door, and somebody opening
 * a shared `/work/...` link did not come through it — making them sit behind a
 * load panel to read one project is rude, and it pushed that page's LCP past
 * three seconds on mobile for no benefit at all.
 */
export function Boot() {
  const [mounted, setMounted] = useState(true);
  const [lifting, setLifting] = useState(false);
  const [pct, setPct] = useState(0);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useIso(() => {
    let played = false;
    try {
      played = sessionStorage.getItem(KEY) === "1";
    } catch {
      /* private mode — just play it */
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isHome || played || reduced) {
      setMounted(false); // removed before paint, so there is no flash
      const t = setTimeout(markDone, 0);
      return () => clearTimeout(t);
    }

    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }

    document.documentElement.classList.add("lenis-stopped");

    const start = performance.now();
    // Kept short on purpose. Everything behind this panel is already painted,
    // so every millisecond it stays up is a millisecond added to LCP — and
    // under Lighthouse's mobile throttling that multiplies. It is a beat, not
    // a splash screen.
    const DURATION = 520;
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      // Ease-out, so it reads as loading rather than as a linear fake.
      setPct(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    const lift = setTimeout(() => setLifting(true), DURATION + 80);
    // The hero starts arriving while the panel is still clearing — the two
    // motions overlap rather than queue, which is what stops the entrance
    // feeling like two separate loading steps.
    const finish = setTimeout(() => {
      markDone();
      document.documentElement.classList.remove("lenis-stopped");
    }, DURATION + 200);
    // Unmount once the panel has cleared, so the overlay can never sit
    // invisible on top of the page eating clicks.
    const unmount = setTimeout(() => setMounted(false), DURATION + 900);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(lift);
      clearTimeout(finish);
      clearTimeout(unmount);
      document.documentElement.classList.remove("lenis-stopped");
    };
  }, [isHome]);

  if (!mounted) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[200] bg-ground"
      style={{
        transform: lifting ? "translateY(-101%)" : "translateY(0)",
        transition: "transform 0.9s cubic-bezier(0.76, 0, 0.24, 1)",
      }}
    >
      <div
        className="absolute inset-x-5 bottom-5 md:inset-x-8 md:bottom-8"
        style={{
          opacity: lifting ? 0 : 1,
          transition: "opacity 0.35s ease",
        }}
      >
        <div className="mono-label flex items-end justify-between text-muted">
          <span>
            {SITE.name}, {SITE.location}
          </span>
          <span className="tabular-nums text-text">
            {String(pct).padStart(3, "0")}
          </span>
        </div>
        <div className="rule mt-4">
          <span
            className="block h-full origin-left bg-accent"
            style={{ transform: `scaleX(${pct / 100})` }}
          />
        </div>
      </div>
    </div>
  );
}
