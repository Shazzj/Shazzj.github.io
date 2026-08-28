"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * A web homage to FluxGarage's RoboEyes, the Arduino library that draws
 * animated robot eyes on OLED displays over Adafruit GFX. The robot on the
 * bench carries exactly the kind of OLED this library exists for, which is why
 * it has earned a place in this chapter.
 *
 * Drawn from scratch as DOM + Framer springs, no library code: two
 * rounded-rect eyes on a 128×64-proportioned panel, running the behaviours the
 * real API exposes and labelled with the actual calls:
 *
 *   setMood(DEFAULT | HAPPY | TIRED | ANGRY)   the lid overlays
 *   setAutoblinker(ON, 3, 2)                   randomised blinking
 *   setIdleMode(ON, 2, 2)                      randomised gaze wandering
 *   setCuriosity(ON)                           outer eye grows at hard gaze
 *
 * On pointer-fine devices the gaze also follows the cursor when it is nearby,
 * which is the spirit of idle mode with somebody home. Under reduced motion
 * the eyes simply sit open in DEFAULT, which is a valid RoboEyes state too.
 */

type Mood = "DEFAULT" | "HAPPY" | "TIRED" | "ANGRY";
const MOODS: Mood[] = ["DEFAULT", "HAPPY", "TIRED", "ANGRY"];

const EASE = [0.16, 1, 0.3, 1] as const;

export function RoboEyes({ className }: { className?: string }) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const fine = useMediaQuery("(pointer: fine)");
  const panelRef = useRef<HTMLDivElement>(null);
  const [mood, setMood] = useState<Mood>("DEFAULT");
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  // The pointer owns the gaze while it is near the panel.
  const pointerGaze = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (reduced) return;
    let alive = true;
    const timers: ReturnType<typeof setTimeout>[] = [];

    // setAutoblinker(ON, 3, 2): a blink every 3s plus up to 2s of variation.
    const scheduleBlink = () => {
      timers.push(setTimeout(() => {
        if (!alive) return;
        setBlink(true);
        timers.push(setTimeout(() => { if (alive) setBlink(false); }, 130));
        scheduleBlink();
      }, 3000 + Math.random() * 2000));
    };

    // setIdleMode(ON, 2, 2): wander unless the pointer is steering.
    const scheduleGaze = () => {
      timers.push(setTimeout(() => {
        if (!alive) return;
        if (!pointerGaze.current) {
          setGaze({ x: (Math.random() * 2 - 1) * 0.9, y: (Math.random() * 2 - 1) * 0.55 });
        }
        scheduleGaze();
      }, 2000 + Math.random() * 2000));
    };

    // Mood tour, one expression at a time.
    let moodIndex = 0;
    const scheduleMood = () => {
      timers.push(setTimeout(() => {
        if (!alive) return;
        moodIndex = (moodIndex + 1) % MOODS.length;
        setMood(MOODS[moodIndex]);
        scheduleMood();
      }, 4200));
    };

    scheduleBlink();
    scheduleGaze();
    scheduleMood();
    return () => { alive = false; timers.forEach(clearTimeout); };
  }, [reduced]);

  // Cursor steering, pointer-fine only.
  useEffect(() => {
    if (reduced || !fine) return;
    const onMove = (event: PointerEvent) => {
      const panel = panelRef.current;
      if (!panel) return;
      const rect = panel.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (event.clientX - cx) / rect.width;
      const dy = (event.clientY - cy) / rect.height;
      // Only take the wheel within ~1.5 panel-widths, then hand back to idle.
      if (Math.abs(dx) < 1.5 && Math.abs(dy) < 2.5) {
        pointerGaze.current = { x: Math.max(-1, Math.min(1, dx * 1.6)), y: Math.max(-1, Math.min(1, dy * 1.2)) };
        setGaze({ x: pointerGaze.current.x * 0.9, y: pointerGaze.current.y * 0.5 });
      } else {
        pointerGaze.current = null;
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, fine]);

  // setCuriosity(ON): the outer eye stretches when the gaze is hard sideways.
  const hardLeft = gaze.x < -0.6;
  const hardRight = gaze.x > 0.6;

  return (
    <div className={className}>
      {/* The OLED. 2:1, the proportion of a 128×64 panel. */}
      <div
        ref={panelRef}
        className="relative overflow-hidden rounded-[10px] border border-line-strong bg-[#04050a]"
        style={{ aspectRatio: "2 / 1", boxShadow: "inset 0 0 40px rgba(120,160,255,0.06)" }}
      >
        <div className="absolute inset-0 flex items-center justify-center gap-[9%]">
          {([0, 1] as const).map((side) => {
            const curious = (side === 0 && hardLeft) || (side === 1 && hardRight);
            return (
              <motion.div
                key={side}
                animate={{
                  x: `${gaze.x * 46}%`,
                  y: `${gaze.y * 26}%`,
                  scaleY: blink ? 0.08 : curious ? 1.18 : 1,
                }}
                transition={{
                  x: { duration: 0.55, ease: EASE },
                  y: { duration: 0.55, ease: EASE },
                  scaleY: { duration: blink ? 0.09 : 0.4, ease: EASE },
                }}
                className="relative h-[42%] w-[21%]"
              >
                {/* The eye: white rounded rect, faint phosphor bloom. */}
                <div
                  className="absolute inset-0 rounded-[26%] bg-[#eaf2ff]"
                  style={{ boxShadow: "0 0 18px rgba(190,215,255,0.5)" }}
                />
                {/* HAPPY: the lower arc rises, leaving the smile crescent. */}
                <motion.div
                  animate={{ y: mood === "HAPPY" ? "52%" : "130%" }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="absolute inset-x-[-15%] bottom-0 h-full rounded-[50%] bg-[#04050a]"
                />
                {/* TIRED / ANGRY: upper lids. Tired droops outward, angry cuts inward. */}
                <motion.div
                  animate={{
                    y: mood === "TIRED" || mood === "ANGRY" ? "-48%" : "-135%",
                    rotate:
                      mood === "ANGRY" ? (side === 0 ? 18 : -18) :
                      mood === "TIRED" ? (side === 0 ? -14 : 14) : 0,
                  }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="absolute inset-x-[-25%] top-0 h-full bg-[#04050a]"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Scanline sheen, one hint of hardware. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{ background: "repeating-linear-gradient(0deg, transparent 0 3px, #ffffff 3px 4px)" }}
        />
      </div>

      {/* The call currently running, in the library's own vocabulary. */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="mono-label text-accent-text">setMood({mood});</p>
        <p className="mono-label text-muted">setAutoblinker(ON) · setIdleMode(ON) · setCuriosity(ON)</p>
      </div>
    </div>
  );
}
