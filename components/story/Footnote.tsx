import type { ReactNode } from "react";

/**
 * Footnotes, with a dotted leader.
 *
 * A device borrowed in spirit from product-launch pages, and used here for the
 * opposite reason. On a launch page the asterisk is usually hiding something.
 * On a portfolio it is the cheapest way to be precise about where a number came
 * from, which is the difference between a figure a reader trusts and one they
 * quietly discount.
 *
 * So every asterisk on this site leads to a real source or a real caveat: the
 * ATO publishes those rates, the compliance line is a positioning claim rather
 * than a guarantee, and the timeline years are an assumption.
 */
export function FootnoteMark({ n = "*" }: { n?: string }) {
  return (
    <sup className="ml-[1px] align-super text-[0.55em] text-accent-text">{n}</sup>
  );
}

export function Footnote({
  mark = "*",
  children,
  align = "left",
  className,
}: {
  mark?: string;
  children: ReactNode;
  align?: "left" | "right";
  className?: string;
}) {
  return (
    <div
      className={`mt-8 flex max-w-[46ch] flex-col gap-2 ${
        align === "right" ? "ml-auto items-end text-right" : ""
      } ${className ?? ""}`}
    >
      <span
        aria-hidden
        className="h-px w-full"
        style={{
          background:
            "repeating-linear-gradient(to right, var(--line-strong) 0 2px, transparent 2px 5px)",
        }}
      />
      <p className="mono-label leading-[1.6] text-muted">
        <span className="text-accent-text">{mark}</span> {children}
      </p>
    </div>
  );
}

/**
 * An interaction hint.
 *
 * The background field reacts to the pointer and nothing on the page said so,
 * which meant most visitors never found out. One quiet mono line fixes that
 * without turning it into a tutorial. Hidden on touch, where there is no
 * pointer to move and the sentence would be a lie.
 */
export function PointerHint({ children }: { children: ReactNode }) {
  return (
    <p className="mono-label hidden items-center gap-3 text-muted lg:flex">
      <span
        aria-hidden
        className="inline-block h-px w-10"
        style={{
          background:
            "repeating-linear-gradient(to right, var(--line-strong) 0 2px, transparent 2px 5px)",
        }}
      />
      {children}
    </p>
  );
}
