import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Static export. The whole site is content from `lib/projects.ts` and
   * `lib/site.ts` — there is no server, no database and no form backend, so
   * every route can be a file. `next build` emits `out/`, which Vercel (or any
   * static host) serves directly.
   */
  output: "export",
  // Static hosts serve `/work/stickit/index.html`; without this the links to
  // `/work/stickit` 404 on anything that isn't Vercel's rewriter.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
