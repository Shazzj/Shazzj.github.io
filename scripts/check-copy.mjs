/**
 * Copy guard, run as part of `npm run check` after the build.
 *
 * Checks the **rendered HTML** rather than the source, because that is the only
 * thing that actually reaches a reader. Copy can arrive from `lib/story.ts`, a
 * JSX literal, a metadata template or an alt string, and a source-level grep
 * would miss at least one of those routes.
 *
 * Currently enforces one rule: no em dashes anywhere in user-facing text. Use a
 * comma, a colon, a full stop, or rewrite the sentence.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";

const ROOT = new URL("..", import.meta.url).pathname;
const OUT = `${ROOT}out`;

const RULES = [
  {
    name: "em dash",
    pattern: /—/g,
    fix: 'Use a comma, a colon, a full stop, or rewrite the sentence.',
  },
];

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = `${dir}/${entry}`;
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (entry.endsWith(".html")) out.push(full);
  }
  return out;
}

/** Strip everything the reader never sees, so scripts and JSON-LD don't count. */
function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");
}

let files;
try {
  files = walk(OUT);
} catch {
  console.error("check-copy: no out/ directory. Run `next build` first.");
  process.exit(1);
}

const failures = [];
for (const file of files) {
  const text = visibleText(readFileSync(file, "utf8"));
  for (const rule of RULES) {
    for (const match of text.matchAll(rule.pattern)) {
      const at = match.index ?? 0;
      const context = text.slice(Math.max(0, at - 60), at + 60).replace(/\s+/g, " ").trim();
      failures.push({ file: file.replace(ROOT, ""), rule: rule.name, context, fix: rule.fix });
    }
  }
}

if (failures.length) {
  console.error(`\ncheck-copy: ${failures.length} problem(s)\n`);
  // One line per distinct string, not per occurrence: the same nav label on
  // fourteen pages is one thing to fix, not fourteen.
  const seen = new Set();
  for (const f of failures) {
    if (seen.has(f.context)) continue;
    seen.add(f.context);
    console.error(`  ${f.rule}  ${f.file}`);
    console.error(`    ...${f.context}...`);
    console.error(`    ${f.fix}\n`);
  }
  process.exit(1);
}

console.log(`check-copy: ${files.length} pages clean`);
