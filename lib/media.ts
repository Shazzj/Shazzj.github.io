import manifest from "@/public/media/manifest.json";

/**
 * The asset manifest.
 *
 * Geometry comes from `public/media/manifest.json`, which `npm run
 * optimize-media` regenerates from `media-src/`. Meaning — alt text, and which
 * part of the story an image belongs to — is written here by hand, because no
 * script can decide what a photograph is of.
 *
 * Components address images by key (`"stickit/app-dashboard"`), never by
 * filename, so re-running the optimiser at different widths changes nothing in
 * the component tree.
 */

export type MediaVariant = { width: number; height: number; src: string };

export type MediaAsset = {
  key: string;
  /** Largest available variant — the `src` fallback. */
  src: string;
  srcSet: string;
  /** Intrinsic ratio of the *source*, used to reserve space and avoid CLS. */
  width: number;
  height: number;
  alt: string;
};

/**
 * Alt text, per key. An image with no entry here is a build-time mistake, not a
 * silent empty `alt` — `asset()` throws rather than shipping an unlabelled
 * image.
 */
const ALT: Record<string, string> = {
  "personal/graduation":
    "Shaz at his UTS graduation, wearing a cap and academic hood, on a lit stage.",
  "personal/suit":
    "Shaz in a tan suit, photographed in an ornate gold-framed mirror at an event venue.",
  "personal/desk":
    "Shaz at his desk at night, monitor running code behind him, laptop and notebook beside the keyboard.",
  "stickit/hero":
    "The StickIt marketing site: 'Snap it. We sort it. Tax done.' beside a phone showing the deduction dashboard.",
  "stickit/app-dashboard":
    "The StickIt app dashboard: $3,020.45 of deductions tracked across 14 receipts and 128 work-from-home hours, broken down by category.",
  "stickit/how-it-works":
    "StickIt's three-step flow: snap a receipt, let the AI sort it against ATO rules, generate the EOFY report.",
  "stickit/features":
    "StickIt's feature grid: receipt AI, work-from-home calculator, vehicle log, Ask StickIt, tax calendar and EOFY report.",
  "stickit/who-its-for":
    "StickIt's audience: sole traders, gig workers, freelancers and PAYG employees.",
  "mysecuresend/hero":
    "The MySecureSend site: 'Encrypted file delivery for regulated industries', with AES-256, Australian data residency and zero file retention called out.",
  "mysecuresend/features":
    "MySecureSend's feature grid: AES-256 encryption, sending from your own domain, password by SMS, zero file retention, PII subject redaction and a tamper-evident audit log.",
  "mysecuresend/how-it-works":
    "MySecureSend's three steps: upload a file, enter recipient details, and the file is encrypted and sent.",
  "mysecuresend/outlook-plugin":
    "The MySecureSend Outlook add-in, which encrypts and sends a file without leaving the inbox.",
  "mysecuresend/encryption":
    "MySecureSend's security page describing AES-256 encryption performed on Sydney servers.",
  "mysecuresend/industries":
    "MySecureSend's target industries: medical, legal, finance and real estate.",
};

type ManifestEntry = {
  key: string;
  natural: [number, number] | number[];
  variants: MediaVariant[];
};

const BY_KEY = new Map<string, ManifestEntry>(
  (manifest as ManifestEntry[]).map((entry) => [entry.key, entry]),
);

/**
 * Resolve a key to everything an `<img>` needs.
 *
 * Throws on an unknown key or a missing alt. Both are authoring mistakes that
 * should stop the build, not degrade quietly into a broken image or an
 * unlabelled one.
 */
export function asset(key: string): MediaAsset {
  const entry = BY_KEY.get(key);
  if (!entry) {
    throw new Error(
      `Unknown media key "${key}". Add the source to media-src/ and run \`npm run optimize-media\`.`,
    );
  }
  const alt = ALT[key];
  if (!alt) throw new Error(`Media key "${key}" has no alt text in lib/media.ts.`);

  const sorted = [...entry.variants].sort((a, b) => b.width - a.width);
  return {
    key,
    src: sorted[0].src,
    srcSet: sorted.map((v) => `${v.src} ${v.width}w`).join(", "),
    width: entry.natural[0],
    height: entry.natural[1],
    alt,
  };
}

export function hasAsset(key: string): boolean {
  return BY_KEY.has(key);
}

/**
 * Where photography would go if it existed.
 *
 * `media-src/personal/` currently holds exactly one usable photograph, so most
 * of these are empty. Chapters read this and fall back to a typographic or
 * diagrammatic treatment when a slot is empty — they never render an empty
 * frame. Drop files into `media-src/personal/`, add alt text above, re-run the
 * optimiser and list the keys here; the chapters pick them up with no component
 * changes.
 */
export const storyMedia = {
  origin: ["personal/graduation"],
  enterprise: [] as string[],
  speaking: [] as string[],
  hardware: ["personal/desk"],
  about: [] as string[], // the suit photo is registered but deliberately unused
  stickit: [
    "stickit/app-dashboard",
    "stickit/hero",
    "stickit/how-it-works",
    "stickit/features",
  ],
  mySecureSend: [
    "mysecuresend/hero",
    "mysecuresend/features",
    "mysecuresend/how-it-works",
    "mysecuresend/outlook-plugin",
  ],
} satisfies Record<string, string[]>;

/** Available keys in a slot, filtered to what actually exists on disk. */
export function slot(name: keyof typeof storyMedia): MediaAsset[] {
  return storyMedia[name].filter(hasAsset).map(asset);
}
