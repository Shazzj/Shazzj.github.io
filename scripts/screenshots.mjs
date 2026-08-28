/**
 * Screenshot driver — `npm run screenshots`.
 *
 * Shoots the built site into `screenshots/`: every section, both themes,
 * desktop and mobile, plus one full-page capture. Re-run it after editing
 * `lib/projects.ts` and the set is current again.
 *
 * Headless Chrome over CDP, deliberately. A Chrome window that is not actually
 * on screen has its requestAnimationFrame throttled to nothing, so every
 * entrance animation and the whole WebGL field freeze on their first frame —
 * screenshots taken that way show a blank page and a flat background, and look
 * like bugs that aren't there. Headless runs frames normally.
 *
 * Requires the built site to be served first:
 *
 *   npm run build
 *   npm run start          # serves out/ on :3000
 *   BASE=http://localhost:3000 npm run screenshots
 *
 * Never shoot the dev server — the dev overlay and unminified bundles change
 * both the picture and the timing.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9333;
const BASE = process.env.BASE ?? "http://localhost:3100";
const OUT = process.env.OUT ?? "./screenshots";
const PROFILE = process.env.PROFILE ?? "/tmp/shaz-shoot-profile";

mkdirSync(OUT, { recursive: true });

const chrome = spawn(CHROME, [
  "--headless=new",
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${PROFILE}`,
  "--no-first-run",
  "--no-default-browser-check",
  // Software WebGL, so the field actually renders without a GPU attached.
  "--use-angle=swiftshader",
  "--enable-unsafe-swiftshader",
  "--hide-scrollbars",
  "--force-color-profile=srgb",
  "about:blank",
], { stdio: "ignore" });

process.on("exit", () => chrome.kill());

// Wait for the debugger to come up.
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
await new Promise((res, rej) => {
  ws.addEventListener("open", res, { once: true });
  ws.addEventListener("error", rej, { once: true });
});

let nextId = 1;
const pending = new Map();
ws.addEventListener("message", (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(JSON.stringify(msg.error)));
    else resolve(msg.result);
  }
});

function send(method, params = {}) {
  const id = nextId++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

const evaluate = (expression) =>
  send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });

await send("Page.enable");
await send("Runtime.enable");

async function viewport({ width, height, dpr, mobile }) {
  await send("Emulation.setDeviceMetricsOverride", {
    width, height, deviceScaleFactor: dpr, mobile,
    screenWidth: width, screenHeight: height,
  });
  await send("Emulation.setTouchEmulationEnabled", { enabled: mobile, maxTouchPoints: 5 });
}

async function shoot(name, { url, theme = "dark", scrollTo = 0, settle = 2600, before, fullPage = false, sweep = false }) {
  // Theme lives in localStorage and is read by an inline script before paint,
  // so it has to be written on the origin and then the page reloaded.
  await send("Page.navigate", { url: `${BASE}/` });
  await sleep(400);
  await evaluate(`localStorage.setItem('shaz-theme', ${JSON.stringify(theme)}); sessionStorage.clear();`);

  await send("Page.navigate", { url });
  await sleep(600);
  if (before) await evaluate(before);

  // The boot panel and the hero entrance need real wall-clock time to play.
  await sleep(settle);

  // A full-page capture is a single frame of a page whose reveals fire on
  // intersection — so walk the whole document first to trigger every one of
  // them, then come back to the top.
  if (sweep) {
    const { result } = await evaluate("document.documentElement.scrollHeight");
    for (let y = 0; y < result.value; y += 700) {
      await evaluate(`window.scrollTo(0, ${y})`);
      await sleep(220);
    }
    await sleep(1400);
    await evaluate("window.scrollTo(0, 0)");
    await sleep(900);
  }

  if (scrollTo) {
    await evaluate(`
      (() => {
        const y = ${typeof scrollTo === "string" ? scrollTo : scrollTo};
        if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true });
        else window.scrollTo(0, y);
      })()
    `);
    // Reveals fire on intersection, then take ~0.9s.
    await sleep(2200);
  }

  const params = { format: "png", captureBeyondViewport: fullPage };
  if (fullPage) {
    const { result } = await evaluate("document.documentElement.scrollHeight");
    params.clip = { x: 0, y: 0, width: 1440, height: Math.min(result.value, 30000), scale: 1 };
  }
  const { data } = await send("Page.captureScreenshot", params);
  writeFileSync(`${OUT}/${name}.png`, Buffer.from(data, "base64"));
  console.log(`  ${name}.png`);
}

const sectionY = (id) => `document.getElementById('${id}').offsetTop - 30`;

console.log("desktop 1440x900 @2x");
await viewport({ width: 1440, height: 900, dpr: 2, mobile: false });
await shoot("01-hero", { url: `${BASE}/`, settle: 3400 });
await shoot("01b-contents", { url: `${BASE}/`, scrollTo: 900 });
// Pinned scenes: capture at fractions of each track. sectionY() gives the track
// top; the sticky pane shows stage N at top + N*perStage vh.
const vh = 900;
// Scroll target inside a pinned track: fraction of its scrubbable length.
const track = (id, frac) =>
  `(() => { const el = document.getElementById('${id}'); return el.offsetTop + (el.offsetHeight - innerHeight) * ${frac}; })()`;
await shoot("02-origin-header", { url: `${BASE}/`, scrollTo: sectionY("origin") });
await shoot("03-origin-wave", { url: `${BASE}/`, scrollTo: track("origin-scene", 0.3) });
await shoot("04-origin-models", { url: `${BASE}/`, scrollTo: track("origin-scene", 0.7) });
await shoot("05-graduation", { url: `${BASE}/`, scrollTo: "document.getElementById('origin-scene').offsetTop + document.getElementById('origin-scene').offsetHeight + 500" });
await shoot("06-honours", { url: `${BASE}/`, scrollTo: "document.getElementById('origin-scene').offsetTop + document.getElementById('origin-scene').offsetHeight + 1600" });
await shoot("07-enterprise-scene", { url: `${BASE}/`, scrollTo: track("enterprise-scene", 0.5) });
await shoot("08-platform-early", { url: `${BASE}/`, scrollTo: track("platform-scene", 0.2) });
await shoot("09-platform-split", { url: `${BASE}/`, scrollTo: track("platform-scene", 0.69) });
await shoot("10-platform-full", { url: `${BASE}/`, scrollTo: track("platform-scene", 0.95) });
await shoot("11b-impossible", { url: `${BASE}/`, scrollTo: "document.getElementById('platform-scene').offsetTop + document.getElementById('platform-scene').offsetHeight + 3600", settle: 3600 });
await shoot("11-conflict", { url: `${BASE}/`, scrollTo: "document.getElementById('platform-scene').offsetTop + document.getElementById('platform-scene').offsetHeight + 1500", settle: 3800 });
await shoot("12-numbers", { url: `${BASE}/`, scrollTo: sectionY("receipts") });
// Claude scene: track starts after receipts section; find via marker below.
await shoot("13-claude-plan", { url: `${BASE}/`, scrollTo: track("claude-scene", 0.25) });
await shoot("14-claude-chaos", { url: `${BASE}/`, scrollTo: track("claude-scene", 0.58) });
await shoot("15-claude-verify", { url: `${BASE}/`, scrollTo: track("claude-scene", 0.75) });
await shoot("15b-workflow-evidence", { url: `${BASE}/`, scrollTo: "document.getElementById('claude-scene').offsetTop + document.getElementById('claude-scene').offsetHeight + 300", settle: 3600 });
await shoot("16-claude-ship", { url: `${BASE}/`, scrollTo: track("claude-scene", 0.93) });
await shoot("17-products", { url: `${BASE}/`, scrollTo: sectionY("products") });
await shoot("18-receipt", { url: `${BASE}/`, scrollTo: `${sectionY("products")} + ${Math.round(1.2 * vh)}`, settle: 4200 });
await shoot("19-stickit-sticky", { url: `${BASE}/`, scrollTo: `${sectionY("products")} + ${Math.round(3.2 * vh)}` });
await shoot("20-mss-journey", { url: `${BASE}/`, scrollTo: track("mss-scene", 0.32) });
await shoot("21-mss-split", { url: `${BASE}/`, scrollTo: track("mss-scene", 0.72) });
await shoot("22-physical-pull", { url: `${BASE}/`, scrollTo: track("physical-scene", 0.5) });
await shoot("23-physical-desk", { url: `${BASE}/`, scrollTo: track("physical-scene", 0.86) });
await shoot("24-hardware", { url: `${BASE}/`, scrollTo: sectionY("hardware") });
await shoot("25-about", { url: `${BASE}/`, scrollTo: sectionY("about") });
await shoot("26-archive", { url: `${BASE}/`, scrollTo: sectionY("archive") });
await shoot("27-ending-contact", { url: `${BASE}/`, scrollTo: "document.body.scrollHeight - 1700" });
await shoot("28-detail-finops", { url: `${BASE}/work/finops-teams-agent/`, settle: 2800 });

console.log("light theme");
await shoot("29-hero-light", { url: `${BASE}/`, theme: "light", settle: 3400 });
await shoot("30-platform-light", { url: `${BASE}/`, theme: "light", scrollTo: track("platform-scene", 0.95) });

console.log("mobile 390x844 @3x");
await viewport({ width: 390, height: 844, dpr: 3, mobile: true });
await shoot("31-mobile-hero", { url: `${BASE}/`, settle: 3400 });
await shoot("32-mobile-origin", { url: `${BASE}/`, scrollTo: sectionY("origin") });
await shoot("33-mobile-platform", { url: `${BASE}/`, scrollTo: `${sectionY("enterprise")} + 2200` });
await shoot("34-mobile-claude", { url: `${BASE}/`, scrollTo: `${sectionY("receipts")} + 1100` });
await shoot("35-mobile-stickit", { url: `${BASE}/`, scrollTo: `${sectionY("products")} + 1500` });
await shoot("36-mobile-hardware", { url: `${BASE}/`, scrollTo: sectionY("hardware") });
await shoot("37-mobile-archive", { url: `${BASE}/`, scrollTo: sectionY("archive") });
await shoot("38-mobile-menu", {
  url: `${BASE}/`,
  settle: 3200,
  before: `setTimeout(() => [...document.querySelectorAll('button')].find(b => b.getAttribute('aria-label') === 'Open menu')?.click(), 2600)`,
});

console.log("full page");
await viewport({ width: 1440, height: 900, dpr: 1, mobile: false });
await shoot("39-full-page", { url: `${BASE}/`, settle: 3600, fullPage: true, sweep: true });

ws.close();
chrome.kill();
console.log("done");
process.exit(0);
