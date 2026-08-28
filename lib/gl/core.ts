/**
 * The smallest WebGL2 layer that will do the job: a fullscreen-triangle
 * renderer with ping-pong render targets.
 *
 * Deliberately not three.js. Nothing here draws geometry — every pass is one
 * triangle covering the viewport with a fragment shader on it — so a 600KB
 * scene graph would be pure overhead. This is ~150 lines and ships nothing.
 *
 * Carried over from the stagetwo-website build; it is generic infrastructure
 * and none of it knows what is being drawn.
 */

export type GL = WebGL2RenderingContext;

/** A colour target we can render into and sample from. */
export type Target = {
  fbo: WebGLFramebuffer;
  tex: WebGLTexture;
  width: number;
  height: number;
};

/** Ping-pong pair: read `src`, draw into `dst`, then `swap()`. */
export type PingPong = {
  src: Target;
  dst: Target;
  swap: () => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
};

/**
 * Every pass shares this vertex shader. One oversized triangle beats a quad —
 * no diagonal seam, one less vertex, and no attribute buffers at all: the
 * positions are looked up from a constant array by `gl_VertexID`.
 */
export const FULLSCREEN_VS = /* glsl */ `#version 300 es
precision highp float;
out vec2 vUv;
const vec2 P[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  vec2 p = P[gl_VertexID];
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}`;

function compile(gl: GL, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    // Shader bugs are silent otherwise — a failed link just renders nothing.
    if (process.env.NODE_ENV !== "production") {
      console.error(gl.getShaderInfoLog(shader), source);
    }
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function createProgram(gl: GL, vs: string, fs: string): WebGLProgram | null {
  const vertex = compile(gl, gl.VERTEX_SHADER, vs);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fs);
  if (!vertex || !fragment) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  // The shaders are owned by the program once linked.
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (process.env.NODE_ENV !== "production") {
      console.error(gl.getProgramInfoLog(program));
    }
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

/** Cache uniform locations once — `getUniformLocation` is a sync GL call. */
export function uniforms(gl: GL, program: WebGLProgram, names: readonly string[]) {
  const map: Record<string, WebGLUniformLocation | null> = {};
  for (const name of names) map[name] = gl.getUniformLocation(program, name);
  return map;
}

function createTarget(gl: GL, width: number, height: number): Target {
  const tex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  // LINEAR because the trail pass samples between texels when it advects.
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  // CLAMP so the trail dies at the edges instead of wrapping around the screen.
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const fbo = gl.createFramebuffer()!;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);

  // Start empty: zero ink, and a velocity of 0.5 (the encoded zero).
  gl.clearColor(0, 0.5, 0.5, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  return { fbo, tex, width, height };
}

export function createPingPong(gl: GL, width: number, height: number): PingPong {
  let a = createTarget(gl, width, height);
  let b = createTarget(gl, width, height);

  return {
    get src() {
      return a;
    },
    get dst() {
      return b;
    },
    swap() {
      const t = a;
      a = b;
      b = t;
    },
    resize(w, h) {
      if (w === a.width && h === a.height) return;
      gl.deleteFramebuffer(a.fbo);
      gl.deleteTexture(a.tex);
      gl.deleteFramebuffer(b.fbo);
      gl.deleteTexture(b.tex);
      // The trail is transient; dropping its history on resize is invisible.
      a = createTarget(gl, w, h);
      b = createTarget(gl, w, h);
    },
    dispose() {
      gl.deleteFramebuffer(a.fbo);
      gl.deleteTexture(a.tex);
      gl.deleteFramebuffer(b.fbo);
      gl.deleteTexture(b.tex);
    },
  };
}

/** Bind a target (or the canvas, when `null`) and match the viewport to it. */
export function bindTarget(gl: GL, target: Target | null, canvasW: number, canvasH: number) {
  if (target) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
    gl.viewport(0, 0, target.width, target.height);
  } else {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvasW, canvasH);
  }
}

/** Draw the fullscreen triangle. Assumes a program is already bound. */
export function drawFullscreen(gl: GL) {
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
