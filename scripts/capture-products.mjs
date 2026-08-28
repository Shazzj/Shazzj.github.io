/**
 * Product screenshot capture — `npm run capture-products`.
 *
 * Shoots the public marketing sites for StickIt and MySecureSend into
 * `public/media/<product>/`, so the portfolio never hotlinks imagery it depends
 * on. Same headless-Chrome-over-CDP approach as `scripts/screenshots.mjs`, for
 * the same reason: no extra dependency stack, and frames actually run.
 *
 * Only public, unauthenticated pages are visited. Nothing here signs in.
 *
 * A shot is either a full-page capture or a clip, and a clip resolves from a CSS
 * selector's bounding box at capture time rather than from hardcoded pixel
 * offsets — so a layout tweak on the source site moves the crop with it instead
 * of silently slicing through the middle of a heading.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 9334;
const PROFILE = "/tmp/shaz-capture-profile";
const ROOT = new URL("..", import.meta.url).pathname;

/** Hide consent furniture, floating widgets, and sticky bars that would repeat. */
const DECHROME = `
  (() => {
    const KILL = /cookie|consent|gdpr|chat-widget|intercom|crisp|drift|toast/i;
    document.querySelectorAll("body *").forEach((el) => {
      const id = (el.id || "") + " " + (typeof el.className === "string" ? el.className : "");
      if (KILL.test(id)) el.style.setProperty("display", "none", "important");
      const cs = getComputedStyle(el);
      if ((cs.position === "fixed" || cs.position === "sticky") && el.getBoundingClientRect().height < 220) {
        el.style.setProperty("position", "static", "important");
      }
    });
    document.documentElement.style.scrollBehavior = "auto";
    return true;
  })()
`;

/**
 * `find` is a JS expression evaluated in the page that must return a
 * `{x, y, width, height}` document-space rect, or null. Resolving the crop from
 * the live DOM rather than from hardcoded pixel offsets means a layout change on
 * the source site moves the crop with it, instead of silently slicing through
 * the middle of a heading.
 */
const rectOf = (sel, i = 0) => `
  (() => {
    const el = document.querySelectorAll(${JSON.stringify(sel)})[${i}];
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height };
  })()
`;

/** Find a section by the text it contains — resilient to class churn. */
const rectContaining = (text, tag = "section") => `
  (() => {
    const el = [...document.querySelectorAll(${JSON.stringify(tag)})]
      .find((n) => (n.innerText || "").includes(${JSON.stringify(text)}));
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height };
  })()
`;

const SHOTS = [
  // ── MySecureSend — dark UI, teal accent ───────────────────────────────────
  { dir: "mysecuresend", name: "hero", url: "https://mysecuresend.com.au/", find: rectOf("section", 0) },
  { dir: "mysecuresend", name: "features", url: "https://mysecuresend.com.au/", find: rectOf("#features") },
  { dir: "mysecuresend", name: "how-it-works", url: "https://mysecuresend.com.au/", find: rectOf("#how-it-works") },
  { dir: "mysecuresend", name: "industries", url: "https://mysecuresend.com.au/", find: rectContaining("Built for regulated industries") },
  { dir: "mysecuresend", name: "outlook-plugin", url: "https://mysecuresend.com.au/how-it-works", find: rectContaining("Send directly from Outlook") },
  { dir: "mysecuresend", name: "encryption", url: "https://mysecuresend.com.au/security", find: rectOf("#encryption") },
  { dir: "mysecuresend", name: "data-residency", url: "https://mysecuresend.com.au/security", find: rectContaining("Where your data lives", "div") },

  // ── StickIt — cream UI, yellow accent ─────────────────────────────────────
  { dir: "stickit", name: "hero", url: "https://stickit.tax/", find: rectOf("section", 0) },
  // The app UI inside the bezel, screen only — it goes into our own DeviceFrame,
  // so their bezel would be a second frame around the first.
  { dir: "stickit", name: "app-dashboard", url: "https://stickit.tax/", dpr: 3, find: `
      (() => {
        const el = [...document.querySelectorAll("div")].find((n) => {
          const r = n.getBoundingClientRect();
          return r.width > 240 && r.width < 320 && r.height > 420 && r.height < 520
            && (n.innerText || "").includes("DEDUCTIONS TRACKED");
        });
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height };
      })()
  ` },
  { dir: "stickit", name: "features", url: "https://stickit.tax/", find: rectOf("#features") },
  { dir: "stickit", name: "who-its-for", url: "https://stickit.tax/", find: rectOf("#who-its-for") },
  // #how-it-works is ~3000px tall; take only the opening statement of it.
  { dir: "stickit", name: "how-it-works", url: "https://stickit.tax/", find: `
      (() => {
        const el = document.querySelector("#how-it-works");
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: Math.min(r.height, 900) };
      })()
  ` },
];

const chrome = spawn(CHROME, [
  "--headless=new",
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${PROFILE}`,
  "--no-first-run",
  "--no-default-browser-check",
  "--use-angle=swiftshader",
  "--enable-unsafe-swiftshader",
  "--hide-scrollbars",
  "--force-color-profile=srgb",
  "about:blank",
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

for (const shot of SHOTS) {
  const width = shot.width ?? 1440;
  const height = shot.height ?? 900;
  const dpr = shot.dpr ?? 2;
  mkdirSync(`${ROOT}public/media/${shot.dir}`, { recursive: true });

  await send("Emulation.setDeviceMetricsOverride", {
    width, height, deviceScaleFactor: dpr, mobile: Boolean(shot.mobile),
    screenWidth: width, screenHeight: height,
  });
  await send("Emulation.setTouchEmulationEnabled", { enabled: Boolean(shot.mobile), maxTouchPoints: 5 });

  await send("Page.navigate", { url: shot.url });
  await sleep(4200);
  await evaluate(DECHROME);

  // Walk the page so anything behind an intersection observer has fired.
  const { result: h } = await evaluate("document.documentElement.scrollHeight");
  for (let y = 0; y < h.value; y += 600) {
    await evaluate(`window.scrollTo(0, ${y})`);
    await sleep(180);
  }
  await evaluate("window.scrollTo(0, 0)");
  await sleep(1600);

  const params = { format: "png", captureBeyondViewport: true };
  if (shot.fullPage) {
    const { result } = await evaluate("document.documentElement.scrollHeight");
    params.clip = { x: 0, y: 0, width, height: Math.min(result.value, 24000), scale: 1 };
  } else if (shot.find) {
    const { result } = await evaluate(shot.find);
    if (!result.value) {
      // Loud, not silent: a missed crop should look like a missing asset, not
      // like a page that quietly changed shape.
      console.log(`  SKIP ${shot.dir}/${shot.name} — target not found on page`);
      continue;
    }
    params.clip = { ...result.value, scale: 1 };
  }
  const { data } = await send("Page.captureScreenshot", params);
  writeFileSync(`${ROOT}public/media/${shot.dir}/${shot.name}.png`, Buffer.from(data, "base64"));
  console.log(`  ${shot.dir}/${shot.name}.png`);
}

ws.close();
chrome.kill();
console.log("done");
process.exit(0);
