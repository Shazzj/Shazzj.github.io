/**
 * Media optimiser — `npm run optimize-media`.
 *
 * Raw captures live in `media-src/` and are never served. This turns them into
 * the WebP variants under `public/media/` that the site actually ships, so the
 * static export carries web-sized images instead of 2880px PNGs.
 *
 * The encoder is headless Chrome, driven over CDP — the same harness the
 * screenshot scripts already use. Chrome encodes WebP natively, so this avoids
 * pulling a native image dependency into the tree just to resize a dozen files.
 *
 * Every image gets two widths and the manifest in `lib/media.ts` points at them
 * as a `srcset`, so a phone downloads the small one.
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync } from "node:fs";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9337;
const ROOT = new URL("..", import.meta.url).pathname;
const SRC = `${ROOT}media-src`;
const DEST = `${ROOT}public/media`;

/** Widths per source, largest first. A file matching a key uses that key's set. */
const WIDTHS = {
  "stickit/app-dashboard": [900, 480],
  default: [1600, 800],
};
const QUALITY = 0.86;

const chrome = spawn(CHROME, [
  "--headless=new", `--remote-debugging-port=${PORT}`,
  "--user-data-dir=/tmp/shaz-optimize", "--no-first-run", "--no-default-browser-check",
  "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "about:blank",
], { stdio: "ignore" });
process.on("exit", () => chrome.kill());

let target;
for (let i = 0; i < 60; i++) {
  await sleep(250);
  try {
    const list = await fetch(`http://127.0.0.1:${PORT}/json/list`).then((r) => r.json());
    target = list.find((t) => t.type === "page");
    if (target) break;
  } catch { /* not up yet */ }
}
if (!target) throw new Error("Chrome debugger never came up");

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res) => ws.addEventListener("open", res, { once: true }));
let nextId = 1;
const pending = new Map();
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    const p = pending.get(m.id);
    pending.delete(m.id);
    if (m.error) p.rej(new Error(JSON.stringify(m.error)));
    else p.res(m.result);
  }
});
const send = (method, params = {}) =>
  new Promise((res, rej) => { const i = nextId++; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = (expression) =>
  send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });

await send("Runtime.enable");

function walk(dir, base = "") {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = `${dir}/${entry}`;
    if (statSync(full).isDirectory()) out.push(...walk(full, `${base}${entry}/`));
    else if (/\.(png|jpe?g)$/i.test(entry)) out.push({ full, rel: `${base}${entry}` });
  }
  return out;
}

const files = walk(SRC);
const manifest = [];

for (const file of files) {
  const key = file.rel.replace(/\.[^.]+$/, "");
  const widths = WIDTHS[key] ?? WIDTHS.default;
  const mime = /\.png$/i.test(file.full) ? "image/png" : "image/jpeg";
  const dataUrl = `data:${mime};base64,${readFileSync(file.full).toString("base64")}`;

  mkdirSync(`${DEST}/${key.split("/").slice(0, -1).join("/")}`, { recursive: true });

  const { result } = await evaluate(`
    (async () => {
      const img = new Image();
      img.src = ${JSON.stringify(dataUrl)};
      await img.decode();
      const out = { natural: [img.naturalWidth, img.naturalHeight], variants: [] };
      for (const w of ${JSON.stringify(widths)}) {
        // Never upscale: a 900px source asked for at 1600 just gets bigger, not better.
        const width = Math.min(w, img.naturalWidth);
        const height = Math.round(width * img.naturalHeight / img.naturalWidth);
        const c = document.createElement("canvas");
        c.width = width; c.height = height;
        const ctx = c.getContext("2d");
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, width, height);
        out.variants.push({ width, height, data: c.toDataURL("image/webp", ${QUALITY}).split(",")[1] });
      }
      return out;
    })()
  `);

  const info = result.value;
  const seen = new Set();
  const written = [];
  for (const v of info.variants) {
    if (seen.has(v.width)) continue;
    seen.add(v.width);
    const name = `${key}-${v.width}.webp`;
    writeFileSync(`${DEST}/${name}`, Buffer.from(v.data, "base64"));
    written.push({ width: v.width, height: v.height, src: `/media/${name}` });
  }
  manifest.push({ key, natural: info.natural, variants: written });
  const sizes = written.map((w) => `${w.width}w`).join(" ");
  console.log(`  ${key.padEnd(34)} ${String(info.natural[0]).padStart(5)}×${info.natural[1]}  →  ${sizes}`);
}

writeFileSync(`${DEST}/manifest.json`, JSON.stringify(manifest, null, 2));
console.log(`\n  manifest.json — ${manifest.length} images`);
ws.close();
chrome.kill();
process.exit(0);
