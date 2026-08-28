import type { ReactNode } from "react";

/**
 * The small shared pieces. Everything here is a server component — none of it
 * animates on its own, it just enforces that a section index looks the same
 * in every section and a tag looks the same everywhere.
 */

/** The numbered rule that opens every section. */
export function SectionIndex({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="mono-label text-accent-text">{index}</span>
      <span className="h-px flex-1 bg-line" />
      <span className="mono-label text-muted">{label}</span>
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="mono-label border border-line px-2 py-1 text-muted transition-colors group-hover:border-line-strong">
      {children}
    </span>
  );
}

/** An external link with the arrow that says so. */
export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const external = href.startsWith("http") || href.startsWith("mailto:");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      className={`mono-label sweep inline-flex items-center gap-2 text-text ${className ?? ""}`}
    >
      {children}
      <span aria-hidden>↗</span>
    </a>
  );
}
