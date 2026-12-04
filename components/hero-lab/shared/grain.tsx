"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "./frame";

/**
 * A slow, grainy mesh gradient drawn with raw WebGL2 (no extra dependency).
 * Options add thin drafting lines and circles ("blueprint") and a soft glow that
 * follows the pointer. With reduced motion it draws one still frame.
 */

export type GrainOptions = {
  /** Four colours, from the base to the highlight. */
  colors: [string, string, string, string];
  /** Film grain strength, 0 → 0.2. */
  grain?: number;
  /** Drafting lines and circles, 0 → 1. */
  lines?: number;
  /** Pointer glow, 0 → 1. */
  glow?: number;
  /** Animation speed multiplier. */
  speed?: number;
  /** Zoom of the gradient shapes (bigger = larger blobs). */
  scale?: number;
  /** Where the drafting circles are centred, 0 → 1 of the screen. */
  center?: [number, number];
  className?: string;
};

const VERT = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uPointer;
uniform vec3 uC0; uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3;
uniform float uGrain; uniform float uLines; uniform float uGlow; uniform float uScale; uniform vec2 uCenter;
out vec4 o;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 5; i++){ v += a*noise(p); p = p*2.03 + 17.1; a *= .5; } return v; }
float stroke(float d){ return 1. - min(abs(d) / fwidth(d), 1.); }
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * asp, uv.y) / uScale;
  float t = uTime * .035;
  vec2 q = vec2(fbm(p*1.2 + t), fbm(p*1.2 - t + 5.2));
  vec2 r = vec2(fbm(p + q*1.7 + vec2(1.7, 9.2) + t*1.3), fbm(p + q*1.7 + vec2(8.3, 2.8) - t));
  float f = fbm(p*1.1 + r*1.5);
  vec3 col = mix(uC0, uC1, smoothstep(.15, .85, f));
  col = mix(col, uC2, smoothstep(.4, .95, r.x) * .85);
  col = mix(col, uC3, smoothstep(.62, 1., f * r.y * 1.9) * .55);
  vec2 pp = vec2(uPointer.x * asp, uPointer.y);
  vec2 pq = vec2(uv.x * asp, uv.y);
  float d = length(pq - pp);
  float halo = exp(-d*d*5.);
  col += uC3 * uGlow * .28 * halo;
  if (uLines > 0.) {
    vec2 g = gl_FragCoord.xy / (uRes.y / 9.);
    float grid = max(stroke(fract(g.x + .5) - .5), stroke(fract(g.y + .5) - .5));
    vec2 c = (gl_FragCoord.xy - uRes * uCenter) / uRes.y;
    float rr = length(c);
    float ring = 0.;
    for (int k = 1; k < 6; k++) { ring = max(ring, stroke(rr - float(k) * .13)); }
    float diag = max(stroke(c.x - c.y), stroke(c.x + c.y));
    float axis = max(stroke(c.x), stroke(c.y));
    float ink = grid * .05 + ring * .2 + (diag * .08 + axis * .14) * smoothstep(.75, .0, rr);
    col = mix(col, uC3, ink * uLines * (.55 + .8 * halo));
  }
  col *= mix(1., smoothstep(1.25, .25, length(uv - .5) * 1.3), .3);
  col += (hash(gl_FragCoord.xy + fract(uTime * 7.3) * 91.) - .5) * uGrain;
  o = vec4(col, 1.);
}`;

function hex(c: string): [number, number, number] {
  const n = parseInt(c.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function GrainGradient({
  colors,
  grain = 0.07,
  lines = 0,
  glow = 0,
  speed = 1,
  scale = 1,
  center = [0.7, 0.5],
  className = "",
}: GrainOptions) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const key = colors.join() + grain + lines + glow + speed + scale + center.join();

  useEffect(() => {
    const el = canvas.current;
    const gl = el?.getContext("webgl2", { antialias: false, premultipliedAlpha: false });
    if (!el || !gl) return;
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const [c0, c1, c2, c3] = colors.map(hex);
    gl.uniform3fv(u("uC0"), c0);
    gl.uniform3fv(u("uC1"), c1);
    gl.uniform3fv(u("uC2"), c2);
    gl.uniform3fv(u("uC3"), c3);
    gl.uniform1f(u("uGrain"), grain);
    gl.uniform1f(u("uLines"), lines);
    gl.uniform1f(u("uGlow"), glow);
    gl.uniform1f(u("uScale"), scale);
    gl.uniform2f(u("uCenter"), center[0], center[1]);
    const uRes = u("uRes");
    const uTime = u("uTime");
    const uPointer = u("uPointer");

    const pointer = { x: 0.7, y: 0.55, tx: 0.7, ty: 0.55 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.tx = (e.clientX - r.left) / r.width;
      pointer.ty = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      el.width = Math.max(1, Math.round(el.clientWidth * dpr));
      el.height = Math.max(1, Math.round(el.clientHeight * dpr));
      gl.viewport(0, 0, el.width, el.height);
      gl.uniform2f(uRes, el.width, el.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const start = performance.now();
    const draw = (now: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      gl.uniform1f(uTime, reduced ? 20 : ((now - start) / 1000) * speed + 20);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      if (visible) draw(now);
      raf = requestAnimationFrame(loop);
    };
    if (reduced) draw(start);
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      gl.deleteProgram(prog);
      gl.deleteBuffer(buf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `key` covers every option
  }, [key, reduced]);

  return <canvas ref={canvas} aria-hidden="true" className={`absolute inset-0 h-full w-full ${className}`} />;
}
