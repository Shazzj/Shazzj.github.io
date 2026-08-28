"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * Page transition.
 *
 * `template.tsx` rather than `layout.tsx` because a template re-mounts on every
 * navigation — which is exactly what makes the animation run when you move
 * between project pages, and what a layout would prevent.
 *
 * Deliberately short and deliberately opacity-plus-lift only. Anything longer
 * puts a delay between the click and the content, and a page that slides in
 * from the side turns "next project" into a carousel. This is the difference
 * between a navigation that feels considered and one that feels slow.
 *
 * No exit animation: without one, the next page starts painting immediately.
 */
export default function Template({ children }: { children: ReactNode }) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  if (reduced) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
