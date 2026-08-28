/**
 * The two fragment shaders behind the page.
 *
 * Pass 1 (TRAIL_FS) keeps a low-resolution buffer of where the pointer has
 * been: ink that fades, carrying a velocity field that advects itself. A
 * deliberately cheap stand-in for a real fluid solve — no pressure projection,
 * no divergence pass — because at this scale nobody can tell and six extra
 * passes per frame is a real cost.
 *
 * Pass 2 (FIELD_FS) draws the page background: two lattices of marks at
 * different depths, with data running through them. Regions of the grid wake up
 * in constellations, awake neighbours grow links between them, sparse rows act
 * as buses with a bright head travelling along, and single cells twinkle. The
 * pointer parallaxes the two layers by different amounts, and the trail from
 * pass 1 displaces the lattice and lights it in accent, so the field opens up
 * around the cursor.
 *
 * The lattice is the point: the site is about agents, pipelines and systems,
 * and this is what those look like when you draw them. It is emphatically not
 * a gradient blob.
 *
 * Channel layout for the trail buffer (RGBA8):
 *   r    ink, 0..1
 *   g,b  velocity, encoded as v * 0.5 + 0.5
 *   a    unused
 */

/* Ashima's 2D simplex noise. Public domain. One octave is all this field
   asks for — it is a broad tonal drift under a hard geometric lattice, and
   extra octaves would cost as much as everything else in the shader. */
const SIMPLEX = /* glsl */ `
vec3 s2_permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = s2_permute(s2_permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}`;

export const TRAIL_FS = /* glsl */ `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 frag;

uniform sampler2D uPrev;
uniform vec2  uTexel;      // 1 / trail resolution
uniform vec2  uPointer;    // pointer position in UV
uniform vec2  uPointerVel; // pointer travel this frame, in UV
uniform float uAspect;     // width / height
uniform float uDt;         // frame delta, seconds (clamped)
uniform float uActive;     // 0 while the pointer is off-screen

void main() {
  vec4 prev = texture(uPrev, vUv);
  vec2 vel = prev.gb * 2.0 - 1.0;

  // Semi-Lagrangian advection: read from where this texel's content came from.
  vec2 src = vUv - vel * uDt * 0.55;
  vec4 carried = texture(uPrev, src);

  // A 4-tap box blur stands in for viscous diffusion and, more importantly,
  // hides the advection's bilinear stair-stepping.
  vec4 blurred = 0.25 * (
      texture(uPrev, src + vec2(uTexel.x, 0.0))
    + texture(uPrev, src - vec2(uTexel.x, 0.0))
    + texture(uPrev, src + vec2(0.0, uTexel.y))
    + texture(uPrev, src - vec2(0.0, uTexel.y)));
  vec4 field = mix(carried, blurred, 0.26);

  // Frame-rate independent decay. Ink outlives velocity, so the lattice snaps
  // back into its grid while the glow is still fading.
  float ink = field.r * exp(-3.1 * uDt);
  vec2 flow = (field.gb * 2.0 - 1.0) * exp(-4.6 * uDt);

  // Splat under the pointer, weighted by speed — a parked cursor should barely
  // register, a flick should tear the lattice open.
  vec2 d = (vUv - uPointer) * vec2(uAspect, 1.0);
  float falloff = exp(-dot(d, d) / 0.0026);
  float speed = min(length(uPointerVel) * 26.0, 1.4);
  ink  += falloff * (0.09 + speed * 0.85) * uActive;
  flow += uPointerVel * falloff * 7.0 * uActive;

  frag = vec4(clamp(ink, 0.0, 1.0), clamp(flow, -1.0, 1.0) * 0.5 + 0.5, 1.0);
}`;

export const FIELD_FS = /* glsl */ `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 frag;

uniform sampler2D uTrail;
uniform float uAspect;
uniform float uTime;
uniform float uScroll;     // page progress, 0..1
uniform float uScrollVel;  // smoothed scroll speed, viewport-heights/sec
uniform float uIntro;      // 0 -> 1 once the page has landed
uniform float uTheme;      // 0 dark, 1 light — animated, so the swap is a fade
uniform vec2  uParallax;   // smoothed pointer, -0.5..0.5, already aspect-scaled
uniform float uDepth;      // 1 = draw the far layer, 0 = near layer only

${SIMPLEX}

/* The three colours from globals.css and nothing else. The shader does not
   get to invent a fourth. */
const vec3 GROUND_DARK  = vec3(0.031, 0.035, 0.039); // #08090A
const vec3 GROUND_LIGHT = vec3(0.957, 0.957, 0.949); // #F4F4F2
const vec3 MARK_DARK    = vec3(0.925, 0.929, 0.937);
const vec3 MARK_LIGHT   = vec3(0.078, 0.086, 0.102);
const vec3 ACCENT       = vec3(0.800, 1.000, 0.000); // #CCFF00

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

/**
 * One lattice layer.
 *
 * Returns (energy, hot): total luminance, and the portion of it that should be
 * tinted accent. Two of these at different scales and parallax rates is what
 * gives the field depth — the far one is smaller, softer and slower, which the
 * eye reads as distance without any actual blur.
 *
 * Links are the interesting part. A cell decides by hash whether it connects to
 * its right and upper neighbour; the neighbour derives the *same* hash for its
 * own left and lower link, so the two half-segments meet exactly and the grid
 * grows real connections instead of dashes that nearly line up.
 */
vec2 lattice(vec2 q, float cell, float dotLo, float dotHi, float linkGate, float t) {
  vec2 g = q / cell;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;

  float dotMask = 1.0 - smoothstep(dotLo, dotHi, length(f));

  // Constellations: a slow low-frequency field deciding which regions of the
  // grid are awake, so brightness clusters instead of spreading evenly.
  float cluster = smoothstep(0.10, 0.80, snoise(id * 0.085 + t * 0.018) * 0.5 + 0.5);

  float h = hash21(id);
  float twinkle = smoothstep(0.984, 1.0, h) * (0.55 + 0.45 * sin(t * 1.7 + h * 57.0));

  // Right/left and up/down halves of each link share a hash, so they join.
  float lr = step(linkGate, hash21(id + vec2(7.3, 3.1)));
  float ll = step(linkGate, hash21(id + vec2(6.3, 3.1)));
  float lu = step(linkGate, hash21(id + vec2(2.7, 9.4)));
  float ld = step(linkGate, hash21(id + vec2(2.7, 8.4)));

  float hSeg = (lr * step(0.0, f.x) + ll * step(f.x, 0.0))
             * (1.0 - smoothstep(0.006, 0.026, abs(f.y)));
  float vSeg = (lu * step(0.0, f.y) + ld * step(f.y, 0.0))
             * (1.0 - smoothstep(0.006, 0.026, abs(f.x)));
  float link = clamp(hSeg + vSeg, 0.0, 1.0) * cluster;

  // Links stay grey and stay rare. Tinting them accent turned the background
  // into a circuit board that competed with the architecture diagram drawn on
  // top of it — the field is meant to be the room, not another diagram.
  float energy = dotMask * (0.09 + cluster * 0.52 + twinkle * 1.05) + link * 0.10;
  float hot = twinkle * dotMask * 0.75;
  return vec2(energy, hot);
}

void main() {
  vec4 trail = texture(uTrail, vUv);
  float ink = trail.r;
  vec2 push = trail.gb * 2.0 - 1.0;

  vec2 p = vec2(vUv.x * uAspect, vUv.y);

  // Near layer: full size, full parallax, full scroll rate.
  vec2 qNear = p + push * 0.055 + uParallax * 0.022;
  qNear.y -= uScroll * 1.35;
  qNear.y += uTime * 0.006;

  vec2 l = lattice(qNear, 0.055, 0.035, 0.085, 0.955, uTime);

  // Far layer: smaller cells, softer edges, a third of the parallax and a
  // slower scroll rate. Everything about it says "further away".
  if (uDepth > 0.5) {
    vec2 qFar = p + push * 0.018 + uParallax * 0.007;
    qFar.y -= uScroll * 0.85;
    qFar.y += uTime * 0.003;
    vec2 far = lattice(qFar, 0.031, 0.06, 0.16, 0.975, uTime * 0.7);
    l += far * vec2(0.34, 0.18);
  }

  float energy = l.x;
  float hotMix = l.y;

  // ── Buses: sparse rows with a bright head travelling along them ──
  // Scroll speed drags the heads, so flinging the page pushes data through it.
  float drag = clamp(uScrollVel, -2.0, 2.0) * 0.05;
  vec2 gb = qNear / 0.055;
  vec2 idb = floor(gb);
  vec2 fb = fract(gb) - 0.5;

  float rowH = hash21(vec2(idb.y, 11.3));
  float row = step(0.93, rowH) * (1.0 - smoothstep(0.008, 0.04, abs(fb.y)));
  float rowHead = pow(fract(qNear.x * 0.18 - uTime * (0.06 + rowH * 0.05) + rowH * 3.1 - drag), 18.0);

  float colH = hash21(vec2(idb.x, 5.9));
  float col = step(0.96, colH) * (1.0 - smoothstep(0.008, 0.04, abs(fb.x)));
  float colHead = pow(fract(qNear.y * 0.18 + uTime * (0.05 + colH * 0.05) + colH * 2.3 + drag), 18.0);

  float heads = row * rowHead * 1.1 + col * colHead * 0.9;

  // ── Legibility, enforced here rather than hoped for ──
  //
  // Content fills the middle of the viewport at every breakpoint, so an
  // x-position mask can't protect it — but the *loud* parts of the field are
  // all linear: the bus lines and the bright heads travelling along them.
  // Those get confined to the outer margins. A packet crossing the page fades
  // out behind the text column and comes back on the far side, which reads as
  // it passing behind the content rather than through it.
  float toEdge = abs(vUv.x - 0.5) * 2.0;
  float margin = smoothstep(0.5, 0.94, toEdge);
  heads *= margin;

  energy += (row * 0.05 + col * 0.04) * margin + heads;

  // The pointer lights the lattice it is over, at full strength — the one place
  // the field is allowed to be loud.
  float heat = smoothstep(0.02, 0.75, ink);
  energy += heat * 2.2;

  vec3 ground = mix(GROUND_DARK, GROUND_LIGHT, uTheme);
  vec3 mark = mix(MARK_DARK, MARK_LIGHT, uTheme);

  // A broad tonal drift so a full-viewport flat colour isn't quite flat.
  float drift = snoise(p * 0.55 + uTime * 0.015);
  ground += drift * mix(0.014, -0.016, uTheme);

  vec3 col3 = mix(ground, mark, clamp(energy, 0.0, 1.0) * mix(0.50, 0.34, uTheme));
  // Accent only on the live parts: heads, twinkles, links and the cursor.
  float hot = clamp(heads + hotMix + heat * 1.3, 0.0, 1.0);
  col3 = mix(col3, ACCENT, hot * 0.7);

  // Hold flat ground until the page has landed, then resolve into the field.
  col3 = mix(ground, col3, uIntro);

  // A 100vh sweep of near-identical near-blacks bands badly on 8-bit displays.
  // A fraction of a level of noise removes it completely.
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uTime) * 43758.5453);
  col3 += (grain - 0.5) * 0.012;

  frag = vec4(col3, 1.0);
}`;
