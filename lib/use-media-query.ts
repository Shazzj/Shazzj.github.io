"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Subscribe to a media query. `useSyncExternalStore` rather than
 * `useState` + `useEffect` so there is no post-mount setState cascade and the
 * value stays correct if the query flips (rotate a tablet, plug in a mouse).
 *
 * Server snapshot is always `false` — treat the query as unmatched until the
 * client can actually answer it.
 *
 * **Use this for `prefers-reduced-motion`, not Framer's `useReducedMotion`.**
 * Framer's hook reads the media query during the first client render, so a
 * reduced-motion visitor gets a different tree than the server sent and React
 * throws a hydration mismatch (#418) on every page. `useSyncExternalStore`
 * hands React `getServerSnapshot` during hydration, so the first client render
 * matches the HTML and the real value arrives in the commit right after.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
