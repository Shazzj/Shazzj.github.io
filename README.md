# Shaz — portfolio

A cinematic, story-driven career site for Shaz, a Melbourne engineer/architect
building AI agents, automation pipelines and full-stack products.

The homepage is chapters, not cards: intro, contents, origin, enterprise,
receipts, products, hardware, about, archive, what's next, and the sign off.

Next.js 16 (App Router) · TypeScript · Tailwind v4 · Framer Motion · Lenis ·
a two-layer WebGL2 field. Statically exported — `npm run build` emits `out/`,
which deploys to Vercel or any static host as-is.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
```

## Ship it

```bash
npm run check   # typecheck + lint + build + copy rules
npm run start   # serve out/, the artefact that actually deploys
```

`npm run check` fails if an em dash reaches the rendered HTML. Use a comma, a
colon, a full stop, or rewrite the sentence.

## Edit the content

Four files. No component hardcodes copy.

- `lib/story.ts`, the narrative: every line of homepage story copy, in reading
  order. Contents, chapters, timeline, honours, receipts, both product stories,
  the lab, about, what's next, the ending.
- `lib/projects.ts`, every project as a case study (`why`, `built`, `how`,
  `stack`, `outcome`). `categories` drives the archive filter; `tags` are
  display only.
- `lib/media.ts`, alt text and which images belong to which chapter.
- `lib/site.ts`, bio, tech lists, ticker, nav, contact.

## Media

```bash
npm run media   # re-capture the product sites and re-encode everything
```

Raw captures and source photos live in `media-src/` and are never served.
`npm run optimize-media` turns them into the WebP variants in `public/media/`
that ship, plus `manifest.json`. Adding a photo: drop it in
`media-src/personal/`, add alt text in `lib/media.ts`, run the optimiser, and
list the key in `storyMedia`.

## Screenshots

```bash
npm run build && npm run start
BASE=http://localhost:3000 npm run screenshots
```

## Before this goes live

`lib/site.ts` has three TODOs: the domain in `SITE.url`, and the GitHub and
LinkedIn handles in `CONTACT`. The timeline years in `lib/story.ts` are an
assumption and need confirming.

See `CLAUDE.md` for the design system, the motion architecture and the traps.
