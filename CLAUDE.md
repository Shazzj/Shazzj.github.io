@AGENTS.md

# Shaz — portfolio

## What this is

The personal site for **Shaz**, a Melbourne engineer/architect who builds AI
agents, automation pipelines and full-stack products, and runs two startups on
the side.

It is a **film**, not a portfolio grid. V3's structural rule: the page is
seven pinned, scroll-scrubbed scenes with breathing room between them, and each
chapter's exit is the next chapter's material. The recurring particle field is
the atoms of the career: the same dots become a waveform, features, models,
data rows, a security boundary, a network, an architecture, files, a product,
a circuit. If a new scene introduces a disconnected visual style instead of
evolving that material, it is the wrong scene.

It is also a **story**, not a portfolio grid. The homepage runs as chapters —
intro, origin, enterprise, products, hardware, about — and the project archive
comes *after* all of it, as the index at the back. The emotional order matters
and is the whole design: who is this, how did he get here, wait he works on
enterprise systems, he ships his own products too, he builds hardware as well,
and he's 23.

If a change would turn a chapter back into a card grid, it is the wrong change.

Status: **local only.** No git remote, no deployment, no analytics, no form
backend. Enquiries are `mailto:` links.

`SITE.url` in `lib/site.ts` is `https://shaz.dev` and the GitHub and LinkedIn
handles in `CONTACT` are guesses — all three are marked TODO and need Shaz's
confirmation before this points at a real domain. A wrong social link is worse
than no social link.

## Commands

```bash
npm run dev              # dev server on :3000 (Turbopack)
npm run build            # static export -> out/
npm run start            # serve out/ on :3000 (the real artefact, not a dev server)
npm run lint             # eslint
npm run typecheck        # tsc --noEmit
npm run check-copy       # copy rules, checked against the rendered HTML
npm run check            # typecheck + lint + build + check-copy

npm run media            # capture-products + optimize-media
npm run capture-products # re-shoot stickit.tax / mysecuresend.com.au -> media-src/
npm run optimize-media   # media-src/ -> public/media/*.webp + manifest.json
npm run screenshots      # shoot this site -> screenshots/ (needs `npm run start`)
```

`npm run start` serves the **exported** `out/` directory, not `next start` —
`output: "export"` means there is no Node server to run. Always test the thing
that ships.

## Stack

- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- Tailwind CSS v4 — configured in CSS via `@theme` in `app/globals.css`, there
  is no `tailwind.config.js`
- **Framer Motion** for everything declarative: reveals, staggers, card hover
  orchestration, the filter grid's layout animation, the cursor springs, the
  scroll meter
- **Lenis** for smooth scrolling
- Raw WebGL2 for the background field (`lib/gl/`) — no three.js. Every pass is
  one fullscreen triangle with a fragment shader on it, so a scene graph would
  be all cost and no benefit

**There is no GSAP, and adding it would be a regression.** Nothing on this site
is scroll-*scrubbed* or pinned — the only scroll-linked value is the meter's
`scaleY`, which `useScroll` handles — so ScrollTrigger would buy nothing and
cost ~40KB. Framer Motion covers the declarative half and `lib/ticker.ts`
covers the imperative half.

`output: "export"` is deliberate. Everything renders from two data files, so
every route is a file. Anything that needs a request at runtime does not belong
here.

## Design

Dark by default, light on request. One accent. Nothing else.

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `ground` | `#08090A` | `#F4F4F2` | Page ground. Lives on `<html>`. |
| `raise` | `#0E1013` | `#FFFFFF` | Panels, when one is genuinely needed. |
| `text` | `#ECEDED` | `#14161A` | Everything readable. |
| `muted` | `#878C95` | `#5C6169` | Body copy, metadata, inactive states. |
| `line` | white 11% | ink 12% | The hairlines the whole layout hangs off. |
| `accent` | `#CCFF00` | `#CCFF00` | One colour. See below. |

**The accent is a signal colour, not a text colour.** It fills, rules, marks
and highlights: the cursor, the section index numbers, the active filter pill,
the button hover fill, the bullet squares, the field's travelling packets. In
dark mode small mono labels may be set in it. In light mode `--accent-text`
collapses to ink, because lime type on paper is illegible and a darkened lime
is just olive. Do not add a second accent to work around that.

**Type**: Inter Tight for display (600, `-0.035em`, sentence case — not the
all-caps slab of a marketing site), Inter for body, **JetBrains Mono for every
label, tag, index and piece of metadata**. The mono is the connective tissue;
`.mono-label` in `globals.css` is the only way to set it.

Corners are square everywhere except the cursor and the theme switch.

## Content

Four files, and nothing else in the repo hardcodes content.

- **`lib/story.ts`** — the narrative. Every line of homepage story copy, in
  reading order, so the arc can be edited as prose instead of hunted through
  JSX. Chapters, the timeline, the platform diagram's nodes and edges, both
  product stories, the lab, the about copy and the ending.
- **`lib/projects.ts`** — every project, in display order. Editing it updates
  the filter bar, the archive, the detail pages, the sitemap and the "next
  project" link together.
- **`lib/media.ts`** — the asset manifest. Geometry comes from the generated
  `public/media/manifest.json`; alt text and story slots are written by hand.
- **`lib/site.ts`** — the bio, the tech lists, the ticker, the nav and the
  contact details.

### No em dashes

Not a preference, a rule, and it is enforced. `scripts/check-copy.mjs` runs as
part of `npm run check` and fails the build if an em dash reaches the rendered
HTML. Use a comma, a colon, a full stop, or rewrite the sentence.

It checks the **built output**, not the source, because copy arrives from at
least four places: `lib/story.ts`, JSX literals, metadata templates and alt
strings. A source grep would miss one of those routes, and one did in fact hide
in a `\u2014` escape that no search for the character itself would have found.

### Ground rules for the copy

No invented metrics, clients, titles or features. Every specific number on the
site traces to something Shaz stated or to a public product page:

- StickIt's 70c/hr, 91c/km, 5,000km cap, 2–5s read and confidence scores are
  all on stickit.tax, and the rates are the ATO's.
- MySecureSend's AES-256, zero retention, Sydney residency, send-only OAuth
  scopes, PII subject redaction and audit log are all on mysecuresend.com.au.
  **No compliance guarantee is claimed anywhere** — the product is *positioned*
  around obligations, and that is how the copy describes it.
- The enterprise chapter has no audience sizes, because nobody has given us
  one. `SPEAKING.items` is four things he did, not four adjectives.
- `NUMBERS` is the whole set of figures the site is willing to claim. Four that
  are true beat twelve that are decorative. If a fifth arrives, it needs a
  source before it needs a slot.

### Footnotes are a credibility device, not a disclaimer

On a product launch page an asterisk is usually hiding something. Here every
one leads to a real source or a real caveat: the ATO publishes those rates, the
MySecureSend compliance line is positioning rather than a guarantee, and the
timeline years are an assumption. `components/story/Footnote.tsx` is the
component. Adding a number without a source is the thing to avoid; adding a
footnote is what makes a number usable.

**The timeline years in `lib/story.ts` are an assumption** and are marked TODO.
The order of the phases is his; the years attached to them were inferred from a
2021 start and a 2026 present.

`CATEGORIES` drives the filter bar and is a closed list of six. A project's
`tags` are display-only and can say anything — that is where "Architecture",
"B2B SaaS" and "Enablement" live, because they are not filters. `ACTIVE_CATEGORIES`
filters out any category with no projects, so the bar can never show a dead
filter.

Exactly four projects carry `featured: true`. The "Selected work" grid is a
two-column layout that assumes an even number.

**Do not invent metrics.** The only numbers on the site — 195 Wrike licences,
100 clients, three architecture options — came from Shaz. Nothing else gets a
figure attached to it.

## Motion

One `requestAnimationFrame` loop, in `lib/ticker.ts`. Lenis, the WebGL field
and the cursor all subscribe to it. **Do not add a second rAF loop**: the
field's scroll offset has to advance in the same frame the page moves, or the
background visibly lags the content by a frame.

| Component | What it does |
| --- | --- |
| `FieldCanvas` | The live background. See below. |
| `Boot` | Load-in: a filling rule and a counter, then the panel lifts. Home page only, once per tab. Owns `useBootDone()`. |
| `motion/MaskReveal` | The signature. Display lines slide up out of a clipped box. |
| `motion/Reveal` / `Stagger` / `StaggerItem` | Fade + slide for copy, rows and cards. |
| `motion/Magnetic` | Pulls its child toward the pointer, springs back on exit. |
| `ProjectCard` | Card hover, as one orchestrated variant state. |
| `Marquee` | Seamless loop (track + one clone) on a CSS animation. |
| `Cursor` | Accent dot plus a lagging ring, pointer-fine devices only. |
| `ScrollMeter` | Vertical progress rule on the right edge. |
| `Nav` | Retracts on scroll down; full-screen overlay menu under 1024px. |
| `Contents` | The map. Six chapters with hooks, directly under the hero. |
| `Numbers` | The receipts. Count-ups that resolve instantly under reduced motion. |
| `WhatsNext` | Direction rather than tally, immediately before the sign off. |
| `Footnote` / `PointerHint` | Dotted-leader asterisks, and the hint that the field is interactive. |
| `StorySection` / `ChapterHeader` | The rhythm every chapter shares. |
| `StoryTransition` | The pivot lines between chapters — a whole screen each. |
| `TimelineRail` | The origin timeline; the rail fills as you scroll. |
| `ProgressionRail` | Data → Cyber → Automation → Agentic → Architecture. |
| `StickyScene` | Sticky visual, progressing copy. Desktop only. |
| `ArchitectureScene` | The agent platform, HTML nodes over one SVG of connectors. |
| `DataJourney` | MySecureSend's two channels, drawn. |
| `Blueprint` | The robot as a technical elevation. |
| `GridImage` | An image opening out of the background lattice. |
| `DeviceFrame` / `BrowserFrame` / `FullBleedMedia` | Product and photo treatments. |

Anything above the fold takes `waitForBoot` and animates off `useBootDone()`,
not off the viewport — a viewport trigger has already fired by the time the
boot panel lifts, so the entrance would be over before it was visible.

`Boot` only plays on `/`. Somebody opening a shared `/work/...` link did not
come through the front door, and sitting them behind a load panel to read one
project is rude. `useBootDone()` still resolves everywhere — it just resolves
immediately off the home page — so `waitForBoot` stays the right prop to use on
a detail page.

The detail page's entrance delays are deliberately shorter than the home
page's. With no boot panel in front of them, every millisecond of stagger sits
directly in front of that page's largest contentful paint.

### The background field

`components/FieldCanvas.tsx` is a fixed full-viewport canvas behind everything.
Two passes per frame:

1. **Trail** — a low-res ping-pong buffer holding where the pointer has been:
   ink that decays, carrying a velocity field that advects itself. A cheap
   stand-in for a fluid solve; there is no pressure projection, and at this
   scale nobody can tell.
2. **Field** — two lattices at different depths. Regions wake up in
   constellations, awake neighbours grow links between them, sparse rows act as
   buses with a bright head travelling along, and single cells twinkle. The
   pointer parallaxes the two layers by different amounts — that difference in
   rate is the depth. The trail displaces the lattice and lights it in accent,
   so the field opens up around the cursor. Scroll translates the field and
   drags the heads.

   Links stay **grey and rare** on purpose. Tinted accent and dense, they turned
   the background into a circuit board that competed with the architecture
   diagram drawn on top of it. `linkGate` is the dial; higher is rarer.

   `uDepth` is 0 on coarse-pointer devices — a phone gets the near layer only,
   since the far lattice is a second full-screen pass of hashes and a noise
   sample, and there is no pointer to parallax it with.

The lattice is the point. The site is about agents, pipelines and systems, and
this is what those look like when you draw them. It is emphatically not a
gradient blob.

**Legibility is enforced, not hoped for.** Content fills the middle of the
viewport at every breakpoint, so an x-position mask cannot protect it. Instead
the *linear* elements — the bus lines and their accent heads — are confined to
the outer margins by `margin` in `FIELD_FS`, so a packet crossing the page
fades behind the text column and returns on the far side. The dot lattice stays
even across the whole viewport, because a uniform grid at low luminance is
calmer than one that gradients. If the field ever competes with type again,
that mask is the dial — not the type colour.

It degrades in three steps, and every one lands on something finished:

| Condition | Result |
| --- | --- |
| No WebGL2 | Effect returns before touching the canvas; a context-less canvas is transparent, `<html>`'s ground shows, and the CSS `StaticField` grid stays |
| Reduced motion | One frame drawn synchronously with `uIntro` at 1 — the resolved state, no loop, no pointer response |
| Otherwise | The full thing |

`.gl-field` on `<html>` is set only once the loop is actually running, and it
is what retires `StaticField`. Never set it optimistically.

**Pixel budget, not DPR.** `resolution()` caps total device pixels and derives
an effective DPR from that, so a 5K display renders at a lower DPR rather than
a lower frame rate. Coarse-pointer devices get less than half the budget.

### Verifying the field headlessly

A browser window that is not actually on screen gets its rAF throttled to
nothing, so the field freezes on its first frame — flat ground colour — and
screenshots of it look like the shader is broken when it is fine. In
development only, `FieldCanvas` exposes `window.__fieldStep(dt)` and asks for
`preserveDrawingBuffer`, so frames can be driven by hand:

```js
for (let i = 0; i < 150; i++) window.__fieldStep(1 / 60);
// then drawImage the canvas into a 2D context and read pixels
```

Both are gated on `NODE_ENV !== "production"` and neither ships.

### Reduced motion

`prefers-reduced-motion: reduce` must always land on the *finished* state,
never a blank one. `Boot` skips entirely, Lenis doesn't initialise, `Cursor`
and `Magnetic` don't mount, `Marquee` renders one static track with no clone,
`FieldCanvas` draws a single resolved frame, and every motion primitive returns
a plain `<div>` instead of a `motion.div`. Any new animation that hides content
first needs the same treatment — the CSS `@media` block is a backstop, not the
mechanism.

## The scene engine

Three primitives carry every cinematic sequence:

- **`components/scene/ScrubScene.tsx`** — the pin. A tall track, a sticky
  100svh stage, and two outputs: raw scroll progress as a MotionValue (for
  canvases and drawn paths) and a coarse stage index as React state (for
  captions and reveals). Progress never touches React state; the stage index is
  the only re-render, at boundaries. Phones and reduced motion get `fallback`,
  stacked and unpinned, same information.
- **`lib/formations.ts` + `components/scene/MorphCanvas.tsx`** — the particles.
  Pure, seeded formation generators feed a WebGL2 points renderer that morphs
  between them with per-particle stagger, pointer repulsion and a camera scrub.
  Segment changes re-upload two attribute buffers; everything else is vertex
  shader. Deterministic, so screenshots reproduce.
- **Stage-driven HTML/SVG scenes** (PlatformScene, ClaudeScene, MSSJourneyScene,
  PhysicalScene, ConflictBeat) — labels stay real text, reveals key off the
  stage index.

Scenes carry ids (`origin-scene`, `platform-scene`, `claude-scene`,
`mss-scene`, `physical-scene`, `enterprise-scene`) so the screenshot harness
can target `track(id, fraction)` deterministically.

### Gotcha: Framer `pathLength` + `vectorEffect="non-scaling-stroke"` = dashes

Framer implements `pathLength` animation as a normalised dash pattern.
`non-scaling-stroke` makes the browser compute dashes in screen space, which
shreds that pattern into 1px confetti. Never combine them: give the SVG a
viewBox matching the container's aspect ratio and use viewBox-unit stroke
widths instead. PlatformScene and ConflictBeat are the reference; the MSS
rails became plain scaled divs for the same reason.

### The easter egg is gone, on request

There was a procedural Sharingan-inspired eye in the Claude scene. Shaz called
it tacky and it was removed entirely; the chaos to clean transition is carried
by the terminal copy and the chip choreography alone. Do not reintroduce it.

## Resume facts

`photostouse/Shazer_Jang_Resume.docx` is the source of truth for career facts,
and `public/Shazer_Jang_Resume.docx` is the copy the nav serves. Rules learned
the hard way:

- The promotion is **effective October 2026**. Until that date has passed, the
  copy must say "promoted, effective October 2026", never present tense.
- UTS, Bachelor of Computer Science, AI & Data Analytics, First Class Honours,
  **2021 to 2024**. The Dotline consulting job overlapped the degree.
- There were exactly **three rotations**: Data Engineering, Cyber,
  Architecture. Automation and agentic AI happened inside the architecture
  rotation; never present them as rotations of their own.
- The About chapter's `voice` paragraphs in `lib/story.ts` are Shaz's own
  words, lightly punctuated. Edit them only on his instruction.
- Internal system names stay out: the write MCPs are "per source system", the
  warehouse is "the warehouse". "OneTWE Agent Hub" itself is fine; it is in
  the resume he hands out.
- The FinOps latency figures (16.6s cold / 11.3s warm) are real and were filed
  as an NFR gap; that framing is the point of the ConflictBeat.
- StickIt's "~25 Claude Code sessions" is a resume figure and anchors the
  AI-workflow scene.

## Media

Raw captures live in **`media-src/`**, which is never served. `npm run
optimize-media` turns them into the WebP variants under `public/media/` that
actually ship, and writes `manifest.json` alongside them.

The encoder is headless Chrome over CDP — Chrome encodes WebP natively, so a
dozen images do not justify pulling a native image dependency into the tree.
Two widths per source; `lib/media.ts` emits them as a `srcSet` so a phone
downloads the small one. Total shipped media is about 800KB.

`asset(key)` **throws** on an unknown key or missing alt text. Both are
authoring mistakes that should stop the build rather than degrade into a broken
image or an unlabelled one.

### There is one photograph

`photostouse/` contained exactly one usable image — a graduation portrait. It is
spent in Chapter 01, which is the chapter about education ending and is
literally a picture of that. Using it twice would dilute the single emotional
beat the media budget can buy.

Every other chapter is therefore typographic or diagrammatic, and that is a
constraint rather than a style: `ArchitectureScene`, `DataJourney` and
`Blueprint` exist because there were no photographs for those sections and a
stock image would have been a lie about his bench.

`storyMedia` in `lib/media.ts` has empty slots for `enterprise`, `speaking`,
`hardware` and `about`. Chapters read those slots and **fall back to a
typographic treatment when a slot is empty — they never render an empty frame.**
Drop files into `media-src/personal/`, add alt text, re-run the optimiser and
list the keys; the chapters pick them up with no component changes.

## Performance

Measured against the built `out/` (`npm run start`), Lighthouse mobile unless
noted:

| Page | Perf | A11y | Best practices | SEO |
| --- | --- | --- | --- | --- |
| `/` desktop | 100 | 100 | 100 | 100 |
| `/` mobile | 92 | 100 | 100 | 100 |
| `/work/stickit/` mobile | 91 | 100 | 100 | 100 |

TBT is 0ms and CLS is 0 everywhere, on a 24,000px homepage. Two decisions did
most of that:

- **The WebGL field is dynamically imported** (`FieldCanvasLazy`). Compiling two
  fragment shaders and building the ping-pong targets is real main-thread work,
  and it was landing inside the load — it alone was 390ms of TBT. Splitting it
  out costs nothing visually because `StaticField` already covers the gap.
- **Every image has explicit `width`/`height`** and there are no layout-animated
  images, which is most of why CLS is 0.

The remaining weak number is LCP at ~3.4s on mobile, and it is
**entrance-animation bound, not payload bound.** The h1 is hidden by its own
mask until hydration finishes and the reveal plays, so LCP lands after that.
The dials, in order of effect: `Boot`'s `DURATION`, `MaskReveal`'s duration, and
the hero's `delay`. Each is a straight trade of entrance for metric — make it
deliberately, because the entrance is the product here.

Re-measure with the static export served, never the dev server:

```bash
npm run build && npm run start   # then, in another shell:
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  npx lighthouse http://localhost:3000/ --chrome-flags="--headless=new" --view
```

Two things keep the payload honest and are easy to undo by accident:

- **Only the font weights actually used are loaded** — Inter Tight 600, Inter
  400, JetBrains Mono 500. `next/font` preloads each weight as its own request
  on the critical path. The `.font-display` rule in the base layer is what makes
  a single display weight safe (see below).
- **No image component and no images.** Nothing on this site is a bitmap, which
  is most of why LCP and CLS behave.

## Screenshots

`npm run screenshots` shoots every section, both themes, desktop and mobile
into `screenshots/`, driving headless Chrome over CDP. It needs the built site
served first (`npm run build && npm run start`), and it must never be pointed at
the dev server.

The reason it is headless rather than a normal browser is the same reason
`window.__fieldStep` exists: **an off-screen Chrome window throttles rAF to
nothing**, so entrance animations and the WebGL field freeze on frame one and
the screenshots come out blank and flat. That looks exactly like a bug and is
not one.

## Structure

```
app/
  layout.tsx            root: fonts, metadata, JSON-LD, theme boot script, chrome
  template.tsx          page transition (re-mounts per navigation)
  page.tsx              the story, in chapter order
  work/[slug]/page.tsx  one static case study per project
  globals.css           tokens, .mono-label, .btn, .sweep, mask-line, Lenis
  icon.svg  opengraph-image.tsx  robots.ts  sitemap.ts  not-found.tsx
components/
  sections/             Hero, ChapterOrigin, ChapterEnterprise, ChapterProducts,
                        StickItShowcase, MySecureSendShowcase, ChapterHardware,
                        About, ProjectIndex, Ending, Contact
  story/                StorySection/ChapterHeader, StoryTransition, TimelineRail,
                        ProgressionRail, StickyScene, ArchitectureScene,
                        DataJourney, Blueprint, TechnicalLabel
  media/                MediaFigure, GridImage, Frames (Device/Browser/FullBleed)
  motion/               MaskReveal, Reveal/Stagger, Magnetic
  *.tsx                 Nav, Footer, Boot, Cursor, ScrollMeter, SmoothScroll,
                        FieldCanvas, FieldCanvasLazy, StaticField, Marquee,
                        ProjectCard, ThemeToggle, LocalTime, ui
lib/
  story.ts              the narrative — all homepage copy, in reading order
  projects.ts           every project, as a case study
  media.ts              asset manifest + story media slots
  site.ts               everything else about Shaz
  theme.ts              theme store + the pre-paint boot script
  ticker.ts             the one rAF loop
  pointer.ts            shared pointer/scroll store — one set of listeners
  use-media-query.ts    useSyncExternalStore media query hook (incl. reduced motion)
  gl/core.ts            WebGL2 helpers: programs, ping-pong targets
  gl/shaders.ts         the trail and field fragment shaders
media-src/              raw captures + source photos — never served
public/media/           the WebP variants that ship + manifest.json
scripts/                screenshots, capture-products, optimize-media
```

## Conventions

- Sections are `components/sections/*`; motion primitives are
  `components/motion/*`; anything else reusable is a bare `components/*`.
- Server components by default. `"use client"` only where an effect, a ref or
  an event handler actually needs it. `Hero`, `SelectedWork`, `About` and
  `Contact` are server components that happen to render client children.
- No `setState` inside an effect, and no writing a ref during render — the
  ESLint config errors on both. Reach for `useSyncExternalStore` (see
  `use-media-query.ts`, `Boot`'s `useBootDone`, `theme.ts`) or write the ref
  from an effect.
- Prefer variants over per-element transitions for anything with more than one
  moving part. `ProjectCard`'s hover is one `whileHover="hot"` with three
  variant children; four independent CSS transitions always end up feeling like
  four separate things happening near each other.
- External links carry `target="_blank" rel="noreferrer noopener"`. Internal
  links use `next/link`.

### Gotcha: the field lives on a negative z-index, so `<body>` gets no background

`FieldCanvas` sits at `-z-10`. A negative-z-index child paints above the *root*
element's background but below every in-flow element's background — including
`<body>`'s own. So the ground colour goes on `<html>` and `<body>` must stay
transparent, or the field is buried and the page looks exactly like it did
before, with no error anywhere.

Sections show the field by simply not setting a background. `Footer` keeps its
`bg-ground`, and the nav gets one once scrolled.

### Gotcha: never call `loseContext()` in cleanup

A canvas hands back the *same* context object from every `getContext` call.
Killing the context on unmount means React's dev-mode double-mount — and any
later remount — re-runs the effect against a dead context, where shader
compilation fails with a **null** info log and nothing renders. Delete the
programs, textures and framebuffers explicitly instead; that is what actually
frees the memory.

### Gotcha: use `useMediaQuery` for reduced motion, never Framer's hook

Framer's `useReducedMotion()` reads the media query during the **first client
render**. Components here branch on it structurally (`if (reduced) return
<plain/>`), so a reduced-motion visitor got a different tree than the server
sent and React threw a hydration mismatch — **error #418, on every page**, which
is invisible in dev and only shows up in a production console.

`lib/use-media-query.ts` is `useSyncExternalStore` with a `getServerSnapshot`,
so React uses the server value during hydration and the real value arrives in
the commit right after. Structural branching is then safe. Every component in
this repo uses that hook; none import `useReducedMotion`.

### Gotcha: `overflow-x` belongs on `<body>`, not `<html>`

`body { overflow-x: hidden }` works *because* `<html>` stays `overflow:
visible`: the body's value propagates to the viewport and body itself computes
back to `visible`, so body is not a scroll container and `position: sticky`
inside it still works.

Putting any non-visible overflow on `<html>` — including `overflow-x: clip` —
stops that propagation, makes body a real scroll container, and **silently
breaks every sticky product scene.** It looks like the sticky pane simply
scrolls away, with no error anywhere.

So when something bleeds past the viewport, fix the element. Two have done it
so far, and both were negative insets on decorations: the scrim behind the
architecture diagram (`-3%` horizontally, wider than the page gutter), and the
halo behind the StickIt phone (`-inset-10` in a full-width stacked container —
fixed with `w-fit` so the glow hugs the phone).

### Rejected: `content-visibility` on the chapters

It looks like the obvious win on a 24,000px page, and it does cut Style &
Layout. It was tried and reverted, because `contain-intrinsic-size` makes
offscreen sections report a *placeholder* height — so `offsetTop` is wrong for
anything below the fold, and every `/#archive`-style anchor jump lands in the
wrong place on first load. It also breaks the sticky scenes, for the same
containment reason as above.

It also turned out to be unnecessary: deferring the WebGL canvas was the entire
TBT win (390ms → 0ms), and removing the containment afterwards cost nothing.

### Gotcha: the theme has to be applied before paint

`THEME_BOOT_SCRIPT` in `lib/theme.ts` is inlined into `<head>` as a string and
runs before any bundle loads. If the `data-theme` attribute lands after
hydration instead, a visitor who chose light gets a dark flash on every
navigation. The string duplicates `apply()` on purpose — keep the two in sync,
and keep `suppressHydrationWarning` on `<html>`, because the server cannot know
what that script decided.

### Gotcha: `output: "export"` needs `dynamic = "force-static"` stated

`opengraph-image.tsx`, `sitemap.ts` and `robots.ts` each declare
`export const dynamic = "force-static"`. Without it the build treats the route
as dynamic and refuses to emit it, with an error that does not mention which
file. Any new metadata route needs the same line.

`opengraph-image.tsx` also runs through Satori, which rejects a `<div>` with
more than one child and no explicit `display`. Two adjacent JSX expressions
count as two children — build the string with a template literal instead.
