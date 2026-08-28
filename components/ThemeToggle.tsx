"use client";

import { useEffect, useSyncExternalStore } from "react";
import { getTheme, hydrateTheme, subscribeTheme, toggleTheme } from "@/lib/theme";

/**
 * Dark / light switch.
 *
 * The server can't know the theme — it lives in `localStorage` and is applied
 * by an inline script before paint — so the snapshot is `"dark"` until
 * `hydrateTheme()` reads back what that script decided. Rendering the label
 * from the store rather than from an effect keeps that a single re-render.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "dark" as const);

  useEffect(() => {
    hydrateTheme();
  }, []);

  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${next} theme`}
      className={`group relative inline-flex h-7 w-[52px] items-center rounded-full border border-line-strong px-[3px] transition-colors hover:border-accent ${className ?? ""}`}
    >
      <span
        className="size-[19px] rounded-full bg-text transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-accent"
        style={{ transform: `translateX(${theme === "light" ? 25 : 0}px)` }}
      />
    </button>
  );
}
