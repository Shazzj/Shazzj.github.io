"use client";

import dynamic from "next/dynamic";

/**
 * The field, loaded after hydration rather than with it.
 *
 * Compiling two fragment shaders and building the ping-pong targets is real
 * main-thread work, and it was landing inside the load. Splitting it out costs
 * nothing visually because the degradation path already exists: `StaticField`
 * is a server-rendered CSS lattice at the same cell size and colour, and it
 * only retires once `FieldCanvas` puts `gl-field` on `<html>`. A visitor sees
 * the grid immediately and it comes alive a moment later.
 *
 * `ssr: false` because there is nothing to server-render — it is a canvas.
 */
const FieldCanvas = dynamic(
  () => import("./FieldCanvas").then((m) => m.FieldCanvas),
  { ssr: false },
);

export function FieldCanvasLazy() {
  return <FieldCanvas />;
}
