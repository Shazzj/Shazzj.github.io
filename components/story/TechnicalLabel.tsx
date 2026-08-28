import type { ReactNode } from "react";

/**
 * A component callout — the label that sits beside a part on a bench, or
 * beside a node on a diagram.
 *
 * Mono, uppercase, with a leader rule. Used sparingly: the moment every piece
 * of text on a page has a technical label, none of them mean anything.
 */
export function TechnicalLabel({
  label,
  spec,
  children,
  className,
}: {
  label: string;
  spec?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`border-t border-line pt-4 ${className ?? ""}`}>
      <div className="flex items-baseline gap-3">
        <span className="mono-label text-accent-text">{label}</span>
        {spec && <span className="mono-label truncate text-muted">{spec}</span>}
      </div>
      {children && (
        <p className="mt-3 max-w-[42ch] text-[14px] leading-[1.65] text-muted">{children}</p>
      )}
    </div>
  );
}

/** A measurement tick — decorative, used along diagram edges. */
export function Ticks({ count = 12, className }: { count?: number; className?: string }) {
  return (
    <div aria-hidden className={`flex items-end gap-[6px] ${className ?? ""}`}>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="w-px bg-line-strong"
          style={{ height: i % 4 === 0 ? 12 : 6 }}
        />
      ))}
    </div>
  );
}
