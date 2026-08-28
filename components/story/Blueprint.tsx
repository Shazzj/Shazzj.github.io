"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * A technical elevation of the robot, drawn rather than photographed.
 *
 * There are no workshop photographs in `media-src/`, and a stock picture of
 * somebody else's breadboard would be a lie about his bench. A schematic is the
 * honest alternative: it is obviously a drawing, it carries the same
 * information, and it belongs to this design system in a way a photograph of
 * different lighting never would.
 *
 * Deliberately unmeasured. Dimension lines with invented millimetre figures
 * would be fabricating spec for a build nobody has published — so the leaders
 * point at parts and name them, and the ticks along the edges are scale marks
 * with no numbers attached.
 *
 * It draws itself on scroll, which is the whole reason it earns the space.
 */
export function Blueprint({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "center 0.55"] });
  const draw = useTransform(scrollYProgress, [0, 0.85], [0, 1]);
  const fade = useTransform(scrollYProgress, [0.35, 0.8], [0, 1]);

  const stroke = "var(--line-strong)";

  return (
    <div ref={ref} className={className}>
      <svg
        viewBox="0 0 640 400"
        className="w-full"
        role="img"
        aria-label="Technical elevation of the robot build: a 3D-printed chassis plate carrying an ESP32-S3-Pico board and an OLED display, with mounting points at each corner."
      >
        {/* Blueprint grid */}
        <defs>
          <pattern id="bp-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--line)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect x="40" y="40" width="440" height="320" fill="url(#bp-grid)" opacity="0.7" />

        {/* Chassis plate */}
        <motion.rect
          x="80" y="80" width="360" height="240" rx="10"
          fill="none" stroke={stroke} strokeWidth="1.2"
          style={reduced ? { pathLength: 1 } : { pathLength: draw }}
        />

        {/* Board */}
        <motion.rect
          x="140" y="150" width="150" height="100" rx="4"
          fill="none" stroke="var(--accent)" strokeWidth="1.2" strokeOpacity="0.75"
          style={reduced ? { pathLength: 1 } : { pathLength: draw }}
        />

        {/* OLED */}
        <motion.rect
          x="320" y="160" width="80" height="52" rx="2"
          fill="none" stroke={stroke} strokeWidth="1.2"
          style={reduced ? { pathLength: 1 } : { pathLength: draw }}
        />
        <motion.rect
          x="328" y="168" width="64" height="36" rx="1"
          fill="var(--accent)" fillOpacity="0.10" stroke="none"
          style={reduced ? { opacity: 1 } : { opacity: fade }}
        />

        {/* Mounting points */}
        {[
          [110, 110], [410, 110], [110, 290], [410, 290],
        ].map(([cx, cy]) => (
          <motion.circle
            key={`${cx}-${cy}`}
            cx={cx} cy={cy} r="6"
            fill="none" stroke={stroke} strokeWidth="1"
            style={reduced ? { pathLength: 1 } : { pathLength: draw }}
          />
        ))}

        {/* Scale marks — no numbers, because there are none to quote. */}
        {Array.from({ length: 19 }).map((_, i) => (
          <line
            key={i}
            x1={80 + i * 20} y1={340}
            x2={80 + i * 20} y2={i % 5 === 0 ? 330 : 335}
            stroke={stroke} strokeWidth="0.8"
          />
        ))}
        <line x1="80" y1="340" x2="440" y2="340" stroke={stroke} strokeWidth="0.8" />

        {/* Leaders */}
        <motion.g
          style={reduced ? { opacity: 1 } : { opacity: fade }}
          stroke={stroke}
          strokeWidth="0.8"
          fill="none"
        >
          <path d="M 215 150 L 215 110 L 500 110" />
          <path d="M 360 160 L 360 128 L 500 128" />
          <path d="M 440 200 L 500 200" />
          <path d="M 410 290 L 460 290 L 460 246 L 500 246" />
        </motion.g>

        <motion.g style={reduced ? { opacity: 1 } : { opacity: fade }}>
          <text x="508" y="114" className="bp-label">ESP32-S3-PICO</text>
          <text x="508" y="132" className="bp-label">OLED DISPLAY</text>
          <text x="508" y="204" className="bp-label">CHASSIS / OPENSCAD</text>
          <text x="508" y="250" className="bp-label">MOUNTING ×4</text>
        </motion.g>

        <style>{`
          .bp-label {
            fill: var(--muted);
            font-family: var(--font-mono-face), ui-monospace, monospace;
            font-size: 9px;
            letter-spacing: 0.12em;
          }
        `}</style>
      </svg>
    </div>
  );
}
