"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { NAV, RESUME, SITE, SOCIALS } from "@/lib/site";
import { scrollToId } from "./SmoothScroll";
import { ThemeToggle } from "./ThemeToggle";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Fixed top bar. It retracts on the way down and comes back the moment the
 * visitor scrolls up — navigation should be there when it is wanted and out of
 * the way of a 90vw headline when it isn't.
 *
 * Section links are real `/#id` hrefs, so they work from a project page and
 * from a cold load. They are intercepted for a smooth scroll only when the
 * target is actually on the current page.
 *
 * Below 640px the inline list doesn't fit next to the wordmark and the theme
 * switch, so it becomes a full-screen overlay. Hiding the links outright would
 * leave a phone with no way to reach a section at all.
 */
export function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setSolid(y > 24);
    // The 120px floor stops the bar flickering during the rubber-band at the
    // very top of the page.
    setHidden(!open && y > previous && y > 120);
  });

  // An overlay that scrolls the page behind it is a trap on iOS, and Escape is
  // the only way out for a keyboard.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.documentElement.classList.add("lenis-stopped");
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("lenis-stopped");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => (event: React.MouseEvent) => {
    setOpen(false);
    if (!onHome) return;
    event.preventDefault();
    scrollToId(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.45, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-[100] transition-colors duration-500 ${
          solid && !open
            ? "border-b border-line bg-ground/80 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[64px] max-w-[1600px] items-center justify-between px-5 md:px-8">
          <Link href="/" onClick={() => setOpen(false)} className="mono-label sweep text-text">
            {SITE.name}
            <span className="text-accent-text">.</span>
          </Link>

          <nav className="flex items-center gap-6 md:gap-8">
            <ul className="hidden items-center gap-5 lg:flex lg:gap-7">
              {NAV.filter((item) => item.desktop).map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/#${item.id}`}
                    onClick={go(item.id)}
                    className="mono-label sweep text-muted transition-colors hover:text-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <a
              href={RESUME.href}
              download
              className="mono-label hidden text-muted transition-colors hover:text-text lg:inline-block"
            >
              {RESUME.label}
            </a>

            <Link
              href="/#contact"
              onClick={go("contact")}
              className="mono-label hidden border border-line-strong px-3 py-2 text-text transition-colors hover:border-accent hover:text-accent-text lg:inline-block"
            >
              Contact
            </Link>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="mono-label text-text lg:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-0 z-[95] flex flex-col justify-between overflow-y-auto bg-ground px-5 pb-10 pt-[96px] lg:hidden"
          >
            <ul className="flex flex-col">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.05 + i * 0.05 }}
                  className="border-b border-line"
                >
                  <Link
                    href={`/#${item.id}`}
                    onClick={go(item.id)}
                    className="flex items-baseline justify-between py-4 font-display text-[clamp(28px,7vw,40px)] text-text"
                  >
                    {item.label}
                    <span className="mono-label text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>

            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              <li>
                <a href={RESUME.href} download className="mono-label sweep text-muted">
                  {RESUME.label}
                </a>
              </li>
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...(social.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer noopener" }
                      : {})}
                    className="mono-label sweep text-muted"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
