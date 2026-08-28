/**
 * Theme state, as a module-level store rather than React context.
 *
 * Two consumers with very different needs read this: the toggle button, which
 * wants a React value, and the WebGL field, which wants a number it can read
 * inside its render loop without causing a re-render. A `useSyncExternalStore`
 * over a plain module variable serves both, and there is no provider to thread
 * through the tree.
 *
 * Dark is the default and always has been — `resolve()` never consults
 * `prefers-color-scheme`. A visitor who wants light asks for it.
 */

export type Theme = "dark" | "light";

export const THEME_KEY = "shaz-theme";

/**
 * Runs before first paint, inlined into <head>. Duplicated as a string rather
 * than imported because it has to execute before any bundle loads — if the
 * class lands after hydration the page flashes dark on the way to light.
 *
 * Keep this in sync with `apply()` below.
 */
export const THEME_BOOT_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t}}catch(e){}})()`;

let current: Theme = "dark";
const listeners = new Set<() => void>();

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* private mode — the theme just won't persist */
  }
}

/** Read what the boot script already decided. Safe to call more than once. */
export function hydrateTheme() {
  const attr = document.documentElement.dataset.theme;
  current = attr === "light" ? "light" : "dark";
  listeners.forEach((listener) => listener());
}

export function setTheme(theme: Theme) {
  if (theme === current) return;
  current = theme;
  apply(theme);
  listeners.forEach((listener) => listener());
}

export function toggleTheme() {
  setTheme(current === "dark" ? "light" : "dark");
}

export function getTheme(): Theme {
  return current;
}

export function subscribeTheme(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** What the shader wants: 0 for dark, 1 for light. */
export function themeValue(): number {
  return current === "light" ? 1 : 0;
}
