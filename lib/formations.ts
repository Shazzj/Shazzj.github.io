/**
 * Particle formations.
 *
 * Every pinned scene morphs one particle population through a sequence of
 * these shapes. That continuity is the whole point: the same dots that hang in
 * the hero become a waveform, become feature columns, become data rows, become
 * an architecture, become circuit traces. One material, evolving, rather than
 * ten disconnected effects.
 *
 * Each function returns interleaved xyz for `count` particles in a normalised
 * space: x and y in roughly [-1, 1] (aspect corrected by the renderer), z in
 * [0, 1] where higher is nearer. They are pure and deterministic, seeded by a
 * cheap hash, so every visit lays the particles out identically and screenshot
 * runs stay reproducible.
 */

/** Deterministic hash to [0, 1). The classic sin-fract trick is plenty here. */
function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function make(count: number, fill: (i: number, out: Float32Array) => void): Float32Array {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) fill(i, out);
  return out;
}

/** Even lattice with jitter: visually continuous with the background field. */
export function grid(count: number): Float32Array {
  const cols = Math.ceil(Math.sqrt(count * 1.7));
  const rows = Math.ceil(count / cols);
  return make(count, (i, out) => {
    const cx = i % cols;
    const cy = Math.floor(i / cols);
    out[i * 3] = (cx / (cols - 1)) * 2 - 1 + (hash(i) - 0.5) * 0.02;
    out[i * 3 + 1] = (cy / (rows - 1)) * 1.7 - 0.85 + (hash(i + 9e3) - 0.5) * 0.02;
    out[i * 3 + 2] = hash(i + 5e3);
  });
}

/** Loose cloud, used as the resting "atoms" state. */
export function scatter(count: number): Float32Array {
  return make(count, (i, out) => {
    out[i * 3] = (hash(i) * 2 - 1) * 1.05;
    out[i * 3 + 1] = (hash(i + 1e4) * 2 - 1) * 0.9;
    out[i * 3 + 2] = hash(i + 2e4);
  });
}

/** A voice: a horizontal waveform bundle, amplitude enveloped like speech. */
export function waveform(count: number): Float32Array {
  return make(count, (i, out) => {
    const t = i / count;
    const x = t * 2 - 1;
    // Two syllable-ish envelope humps, carrier + harmonic so it reads as sound.
    const env = Math.exp(-Math.pow((x + 0.35) / 0.28, 2)) * 0.7 + Math.exp(-Math.pow((x - 0.3) / 0.4, 2));
    const y = (Math.sin(x * 24) * 0.55 + Math.sin(x * 61 + 1.7) * 0.25) * env * 0.42;
    out[i * 3] = x + (hash(i) - 0.5) * 0.012;
    out[i * 3 + 1] = y + (hash(i + 3e4) - 0.5) * 0.05;
    out[i * 3 + 2] = 0.4 + hash(i + 4e4) * 0.5;
  });
}

/** Feature extraction: the signal binned into measured columns. */
export function columns(count: number, bars = 14): Float32Array {
  return make(count, (i, out) => {
    const bar = i % bars;
    const h = 0.25 + hash(bar * 77 + 3) * 0.75;
    const x = (bar / (bars - 1)) * 1.7 - 0.85;
    out[i * 3] = x + (hash(i) - 0.5) * 0.055;
    out[i * 3 + 1] = -0.55 + hash(i + 6e4) * h * 1.1;
    out[i * 3 + 2] = 0.3 + hash(i + 7e4) * 0.6;
  });
}

/** N gaussian blobs: two of them read as two competing models. */
export function clusters(count: number, centers: ReadonlyArray<[number, number]>): Float32Array {
  return make(count, (i, out) => {
    const c = centers[i % centers.length];
    // Box-Muller-ish via two hashes, cheap and fine.
    const a = hash(i) * Math.PI * 2;
    const r = Math.sqrt(-2 * Math.log(Math.max(1e-4, hash(i + 8e4)))) * 0.13;
    out[i * 3] = c[0] + Math.cos(a) * r;
    out[i * 3 + 1] = c[1] + Math.sin(a) * r * 0.8;
    out[i * 3 + 2] = 0.3 + hash(i + 9e4) * 0.6;
  });
}

/** One tight point of light: a prediction, an answer, an agent waking up. */
export function focus(count: number): Float32Array {
  return clusters(count, [[0, 0]]).map((v, idx) => (idx % 3 === 2 ? v : v * 0.5)) as Float32Array;
}

/** Database rows: ranked lines of records, the enterprise's raw material. */
export function rows(count: number, lines = 9): Float32Array {
  return make(count, (i, out) => {
    const row = i % lines;
    out[i * 3] = (hash(i) * 2 - 1) * 0.88;
    out[i * 3 + 1] = 0.62 - (row / (lines - 1)) * 1.24 + (hash(i + 11e4) - 0.5) * 0.016;
    out[i * 3 + 2] = 0.25 + hash(i + 12e4) * 0.55;
  });
}

/** A security boundary: dense rounded-rect perimeter, sparse guarded interior. */
export function boundary(count: number): Float32Array {
  const w = 0.85, h = 0.6, r = 0.16;
  const perim = 2 * (w - r) * 2 + 2 * (h - r) * 2 + 2 * Math.PI * r;
  return make(count, (i, out) => {
    if (hash(i + 13e4) < 0.72) {
      // Walk the rounded rectangle by arc length.
      let d = hash(i) * perim;
      let x = 0, y = 0;
      const straightW = 2 * (w - r), straightH = 2 * (h - r), corner = (Math.PI * r) / 2;
      const segs: Array<[number, (t: number) => [number, number]]> = [
        [straightW, (t) => [-(w - r) + t * straightW, h]],
        [corner, (t) => [w - r + Math.cos(Math.PI / 2 - (t * Math.PI) / 2) * r, h - r + Math.sin(Math.PI / 2 - (t * Math.PI) / 2) * r]],
        [straightH, (t) => [w, h - r - t * straightH]],
        [corner, (t) => [w - r + Math.cos(-(t * Math.PI) / 2) * r, -(h - r) + Math.sin(-(t * Math.PI) / 2) * r]],
        [straightW, (t) => [w - r - t * straightW, -h]],
        [corner, (t) => [-(w - r) + Math.cos(-Math.PI / 2 - (t * Math.PI) / 2) * r, -(h - r) + Math.sin(-Math.PI / 2 - (t * Math.PI) / 2) * r]],
        [straightH, (t) => [-w, -(h - r) + t * straightH]],
        [corner, (t) => [-(w - r) + Math.cos(Math.PI + (t * Math.PI) / 2) * r, h - r + Math.sin(Math.PI + (t * Math.PI) / 2) * r]],
      ];
      for (const [len, fn] of segs) {
        if (d <= len) { [x, y] = fn(d / len); break; }
        d -= len;
      }
      out[i * 3] = x + (hash(i + 14e4) - 0.5) * 0.02;
      out[i * 3 + 1] = y + (hash(i + 15e4) - 0.5) * 0.02;
    } else {
      out[i * 3] = (hash(i) * 2 - 1) * 0.7;
      out[i * 3 + 1] = (hash(i + 16e4) * 2 - 1) * 0.45;
    }
    out[i * 3 + 2] = 0.3 + hash(i + 17e4) * 0.6;
  });
}

const HUBS: ReadonlyArray<[number, number]> = [
  [-0.75, 0.45], [-0.2, 0.6], [0.45, 0.5], [0.85, 0.15],
  [-0.8, -0.25], [-0.25, -0.15], [0.3, -0.35], [0.8, -0.5], [0, 0.05],
];

/**
 * Systems joined up: hub clusters with particles strung along the links
 * between them. `connect` in [0,1] moves particles from isolated hubs onto the
 * connections, which is exactly the automation story.
 */
export function network(count: number, connect = 1): Float32Array {
  const links: Array<[number, number]> = [[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [1, 8], [5, 8], [8, 6], [8, 2]];
  return make(count, (i, out) => {
    const onLink = hash(i + 18e4) < 0.5 * connect;
    if (onLink) {
      const [a, b] = links[i % links.length];
      const t = hash(i + 19e4);
      out[i * 3] = HUBS[a][0] + (HUBS[b][0] - HUBS[a][0]) * t + (hash(i) - 0.5) * 0.02;
      out[i * 3 + 1] = HUBS[a][1] + (HUBS[b][1] - HUBS[a][1]) * t + (hash(i + 20e4) - 0.5) * 0.02;
    } else {
      const c = HUBS[i % HUBS.length];
      const a = hash(i) * Math.PI * 2;
      const r = Math.sqrt(hash(i + 21e4)) * 0.11;
      out[i * 3] = c[0] + Math.cos(a) * r;
      out[i * 3 + 1] = c[1] + Math.sin(a) * r * 0.85;
    }
    out[i * 3 + 2] = 0.25 + hash(i + 22e4) * 0.65;
  });
}

/** Circuit traces: manhattan runs, the last stop before actual copper. */
export function circuit(count: number): Float32Array {
  const runs = 12;
  return make(count, (i, out) => {
    const run = i % runs;
    const y0 = 0.7 - (run / (runs - 1)) * 1.4;
    const bendAt = -0.6 + hash(run * 31 + 7) * 1.2;
    const t = hash(i + 23e4);
    const x = -0.9 + t * 1.8;
    // Before the bend the trace runs level; after it, it steps to a new rail.
    const y = x < bendAt ? y0 : y0 + (hash(run * 57 + 11) - 0.5) * 0.32;
    out[i * 3] = x + (hash(i) - 0.5) * 0.008;
    out[i * 3 + 1] = y + (hash(i + 24e4) - 0.5) * 0.012;
    out[i * 3 + 2] = 0.3 + hash(i + 25e4) * 0.6;
  });
}
