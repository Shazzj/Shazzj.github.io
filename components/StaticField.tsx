/**
 * The field's floor: a plain CSS lattice, matching the WebGL one's cell size
 * and colour, sitting at the same depth.
 *
 * It renders on the server, so the page has its texture in the very first
 * paint — before any JavaScript — and it stays forever on a device without
 * WebGL2. `FieldCanvas` retires it by putting `gl-field` on <html>, and only
 * once its loop is genuinely running. Never set that class optimistically:
 * the whole point is that a failed context lands on this instead of on a flat
 * void.
 */
export function StaticField() {
  return (
    <div
      aria-hidden
      className="static-field pointer-events-none fixed inset-0 -z-20"
      style={{
        backgroundImage:
          "radial-gradient(currentColor 1px, transparent 1px)",
        backgroundSize: "34px 34px",
        color: "var(--line-strong)",
        opacity: 0.5,
        maskImage:
          "radial-gradient(120% 90% at 50% 0%, #000 20%, rgba(0,0,0,0.35) 70%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(120% 90% at 50% 0%, #000 20%, rgba(0,0,0,0.35) 70%, transparent 100%)",
      }}
    />
  );
}
