"use client";

/**
 * 04 · Deux photos, deux mots
 * Photo A, a calm horizon at first light, is "Great Hope." It is cut into
 * vertical slats. Scrolling opens the slats from the centre outward, like a
 * blind, onto photo B, three generations together: "Great Humanity."
 * The headline hands over line by line as the second photo appears.
 */

import { useRef } from "react";
import { HeroFrame, ScrollCue } from "../shared/frame";
import { HeroButtons, INTRO, LINE_1, LINE_2, QuickLinks, seg, useScrollFrame } from "../shared/home";

const A = "/hero-lab/horizon.webp";
const B = "/hero-lab/family-deck.webp";
const N = 11;

function Scene() {
  const slats = useRef<(HTMLDivElement | null)[]>([]);
  const b = useRef<HTMLDivElement>(null);
  const l1 = useRef<HTMLSpanElement>(null);
  const l2 = useRef<HTMLSpanElement>(null);
  const links = useRef<HTMLDivElement>(null);

  useScrollFrame((p) => {
    const mid = (N - 1) / 2;
    slats.current.forEach((el, i) => {
      if (!el) return;
      const d = Math.abs(i - mid) / mid; // 0 at the centre, 1 at the edges
      const t = seg(p, 0.08 + d * 0.3, 0.38 + d * 0.3);
      // each slat narrows toward its own centre line and lifts a little
      el.style.clipPath = t < 0.001 ? "none" : `inset(0 ${t * 50}% 0 ${t * 50}%)`;
    });
    if (b.current) b.current.style.transform = `scale(${1.12 - seg(p, 0.1, 0.8) * 0.12})`;
    const h = seg(p, 0.3, 0.55);
    if (l1.current) l1.current.style.opacity = String(1 - h * 0.35);
    if (l2.current) {
      l2.current.style.opacity = String(h);
      l2.current.style.transform = `translateY(${(1 - h) * 0.4}em)`;
    }
    if (links.current) {
      const e = seg(p, 0.75, 0.92);
      links.current.style.opacity = String(e);
      links.current.style.transform = `translateY(${(1 - e) * 20}px)`;
      links.current.style.pointerEvents = e > 0.5 ? "auto" : "none";
    }
  });

  return (
    <>
      {/* photo B, revealed */}
      <div ref={b} className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element -- full-bleed art direction */}
        <img src={B} alt="Grandparents laughing with their granddaughter on a wooden deck." className="h-full w-full object-cover object-[22%_40%]" />
      </div>

      {/* photo A, in slats */}
      <div className="absolute inset-0" aria-hidden="true">
        {Array.from({ length: N }, (_, i) => (
          <div
            key={i}
            ref={(el) => {
              slats.current[i] = el;
            }}
            className="absolute inset-y-0 overflow-hidden"
            style={{ left: `calc(${i} * 100vw / ${N})`, width: `calc(100vw / ${N} + 1px)` }}
          >
            <div
              className="absolute inset-y-0 w-screen bg-cover bg-center"
              style={{ backgroundImage: `url(${A})`, left: `calc(${-i} * 100vw / ${N})` }}
            />
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgb(10_18_30/0.8)_0%,rgb(10_18_30/0.15)_55%,rgb(10_18_30/0.3)_100%),linear-gradient(90deg,rgb(10_18_30/0.55)_0%,transparent_55%)]" />

      <div className="relative flex h-full flex-col justify-end px-[var(--gutter)] pt-28 pb-8 text-white">
        <h1 className="display">
          <span ref={l1} className="block">
            {LINE_1}
          </span>
          <span ref={l2} className="block opacity-0">
            {LINE_2}
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{INTRO}</p>
        <HeroButtons className="mt-8" />
        <div ref={links} className="opacity-0">
          <QuickLinks className="mt-10" />
        </div>
      </div>
      <ScrollCue label="Scroll" />
    </>
  );
}

export default function SlatsHero() {
  return (
    <HeroFrame label="Deux photos" scroll={1.5} background="#1b2533">
      <Scene />
    </HeroFrame>
  );
}
