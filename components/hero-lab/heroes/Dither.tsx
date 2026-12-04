"use client";

/**
 * 06 · Du flou à la netteté
 * The photo of an adviser with clients starts as a coarse two-tone halftone
 * screen, like a page of small print: hard to read. Scrolling shrinks the dots
 * until the photo is sharp and in full colour. A clear lens follows the pointer
 * meanwhile. From confusion to a clear plan. Raw WebGL2, no extra dependency.
 */

import { useEffect, useRef } from "react";
import { HeroFrame, ScrollCue, useHero } from "../shared/frame";
import { HEADLINE, HeroButtons, INTRO, QuickLinks, seg, useScrollFrame } from "../shared/home";

const PHOTO = "/images/client-adviser.webp";

const VERT = `#version 300 es
in vec2 a; out vec2 vUv; void main(){ vUv = a * .5 + .5; gl_Position = vec4(a, 0., 1.); }`;

const FRAG = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uTex; uniform vec2 uRes; uniform vec2 uImg; uniform float uClear; uniform vec2 uPointer; uniform float uLens;
vec2 cover(vec2 uv){ float s = max(uRes.x / uImg.x, uRes.y / uImg.y); vec2 size = uImg * s; vec2 off = (uRes - size) * vec2(.62, .5);
  vec2 px = uv * uRes; return vec2((px.x - off.x) / size.x, 1. - (px.y - off.y) / size.y); }
void main(){
  vec2 px = vUv * uRes;
  float asp = uRes.x / uRes.y;
  float lens = uLens * (1. - smoothstep(.12, .2, length((vUv - uPointer) * vec2(asp, 1.))));
  float clear = clamp(uClear + lens, 0., 1.);
  float cell = mix(15., 1.2, pow(clear, .7)) * (uRes.y / 900.);
  // rotated halftone grid
  mat2 rot = mat2(.7071, -.7071, .7071, .7071);
  vec2 g = rot * px / cell;
  vec2 c = (floor(g) + .5);
  vec2 centre = transpose(rot) * c * cell;
  vec3 photo = texture(uTex, cover(vUv)).rgb;
  vec3 cellCol = texture(uTex, cover(centre / uRes)).rgb;
  float lum = dot(cellCol, vec3(.299, .587, .114));
  float r = sqrt(1. - lum) * .62;
  float d = length(fract(g) - .5);
  float dotMask = 1. - smoothstep(r - .06, r + .06, d);
  vec3 ink = vec3(.055, .102, .169);
  vec3 paper = vec3(.957, .937, .894);
  vec3 tone = mix(paper, ink, dotMask);
  vec3 col = mix(tone, photo, smoothstep(.35, 1., clear));
  o = vec4(col, 1.);
}`;

function Halftone({ clear }: { clear: React.RefObject<number> }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const { reduced } = useHero();

  useEffect(() => {
    const el = canvas.current;
    const gl = el?.getContext("webgl2");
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
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(prog, 0, "a");
    gl.vertexAttribPointer(gl.getAttribLocation(prog, "a"), 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const tex = gl.createTexture();
    let ready = false;
    const img = new Image();
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.uniform2f(u("uImg"), img.width, img.height);
      ready = true;
    };
    img.src = PHOTO;

    const pointer = { x: 0.7, y: 0.5, tx: 0.7, ty: 0.5, on: 0, ton: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.tx = (e.clientX - r.left) / r.width;
      pointer.ty = 1 - (e.clientY - r.top) / r.height;
      pointer.ton = e.pointerType === "mouse" ? 1 : 0;
    };
    const onLeave = () => (pointer.ton = 0);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(el.clientWidth * dpr);
      el.height = Math.round(el.clientHeight * dpr);
      gl.viewport(0, 0, el.width, el.height);
      gl.uniform2f(u("uRes"), el.width, el.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let raf = 0;
    const loop = () => {
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;
      pointer.on += (pointer.ton - pointer.on) * 0.08;
      if (ready) {
        gl.uniform1f(u("uClear"), reduced ? 1 : clear.current ?? 0);
        gl.uniform2f(u("uPointer"), pointer.x, pointer.y);
        gl.uniform1f(u("uLens"), reduced ? 0 : pointer.on);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      ro.disconnect();
      gl.deleteProgram(prog);
      gl.deleteTexture(tex);
    };
  }, [clear, reduced]);

  return <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

function Copy() {
  const clear = useRef(0);
  const paper = useRef<HTMLDivElement>(null);
  useScrollFrame((p) => {
    if (paper.current) paper.current.style.opacity = String(1 - seg(p, 0.35, 0.75) * 0.25);
    clear.current = seg(p, 0.05, 0.8);
  });
  return (
    <>
      <Halftone clear={clear} />
      <div ref={paper} className="pointer-events-none absolute inset-0 max-md:!bg-[rgb(244_239_228/0.82)] bg-[linear-gradient(90deg,rgb(244_239_228/0.96)_0%,rgb(244_239_228/0.8)_38%,transparent_62%)]" />
      <div className="relative flex h-full flex-col justify-between gap-10 px-[var(--gutter)] pt-28 pb-8 text-ink sm:pt-32">
        <div className="max-w-[44rem]">
          <h1 className="display">{HEADLINE}</h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed opacity-85 sm:text-xl">{INTRO}</p>
          <HeroButtons tone="light" className="mt-9" />
        </div>
        <QuickLinks tone="light" />
      </div>
    </>
  );
}

export default function DitherHero() {
  return (
    <HeroFrame label="Du flou à la netteté" scroll={1.3} background="#f4efe4">
      <Copy />
      <ScrollCue label="Scroll to bring it into focus" />
    </HeroFrame>
  );
}
