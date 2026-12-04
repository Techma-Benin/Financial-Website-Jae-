"use client";

/**
 * 07 · La vidéo qui grandit
 * The headline sits at the top, on warm paper. Below it, a small video card:
 * an older couple walking in a sunny park (Pexels). Scrolling grows the card
 * to full screen and plays the clip with the scroll (scrubbed, not autoplayed).
 * At the end the intro, buttons and quick links settle on the video.
 */

import { useEffect, useRef } from "react";
import { HeroFrame, ScrollCue } from "../shared/frame";
import { GrainGradient } from "../shared/grain";
import { HEADLINE, HeroButtons, INTRO, QuickLinks, seg, useScrollFrame } from "../shared/home";

const VIDEO = "/hero-lab/couple-walk.mp4";
const POSTER = "/hero-lab/couple-walk-poster.webp";

function Scene() {
  const card = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const target = useRef(0);

  // Seek only when the previous seek is done: smooth scrubbing without a backlog.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    let busy = false;
    const onSeeked = () => (busy = false);
    v.addEventListener("seeked", onSeeked);
    let raf = 0;
    const tick = () => {
      if (!busy && v.duration && Math.abs(v.currentTime - target.current * v.duration) > 0.03) {
        busy = true;
        v.currentTime = target.current * (v.duration - 0.05);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      v.removeEventListener("seeked", onSeeked);
    };
  }, []);

  useScrollFrame((p) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const mobile = vw < 768;
    const g = seg(p, 0.08, 0.7);
    const w0 = mobile ? vw * 0.86 : Math.min(vw * 0.34, 560);
    const h0 = w0 * 0.5625;
    const top0 = vh * (mobile ? 0.58 : 0.6);
    const w = w0 + (vw - w0) * g;
    const h = h0 + (vh - h0) * g;
    const top = top0 + (0 - top0) * g;
    if (card.current) {
      card.current.style.width = `${w}px`;
      card.current.style.height = `${h}px`;
      card.current.style.top = `${top}px`;
      card.current.style.borderRadius = `${(1 - g) * 22}px`;
    }
    target.current = seg(p, 0.02, 0.98);
    if (head.current) {
      const out = seg(p, 0.1, 0.4);
      head.current.style.opacity = String(1 - out);
      head.current.style.transform = `translateY(${-out * 8}vh)`;
      head.current.style.pointerEvents = out > 0.5 ? "none" : "auto";
    }
    const e = seg(p, 0.72, 0.9);
    if (end.current) {
      end.current.style.opacity = String(e);
      end.current.style.transform = `translateY(${(1 - e) * 24}px)`;
      end.current.style.pointerEvents = e > 0.5 ? "auto" : "none";
    }
    if (shade.current) shade.current.style.opacity = String(seg(p, 0.55, 0.85));
  });

  return (
    <>
      <GrainGradient colors={["#f4efe4", "#ece3d0", "#faf7f1", "#d9c28f"]} grain={0.045} speed={0.6} scale={1.4} />

      <div ref={head} className="absolute inset-x-0 top-0 flex flex-col items-center px-[var(--gutter)] pt-28 text-center text-ink md:pt-32">
        <h1 className="display" style={{ fontSize: "clamp(2.4rem, 4.8vw, 4.6rem)" }}>
          {HEADLINE}
        </h1>
        <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink/75 md:text-lg">{INTRO}</p>
        <HeroButtons tone="light" className="mt-7 justify-center" />
      </div>

      <div ref={card} className="absolute left-1/2 -translate-x-1/2 overflow-hidden bg-ink shadow-[0_40px_80px_-40px_rgba(40,30,15,0.6)]">
        <video
          ref={video}
          src={VIDEO}
          poster={POSTER}
          muted
          playsInline
          preload="auto"
          aria-label="An older couple walking arm in arm through a sunny park."
          className="h-full w-full object-cover"
        />
        <div ref={shade} className="absolute inset-0 bg-[linear-gradient(0deg,rgb(10_18_30/0.8)_0%,rgb(10_18_30/0.15)_60%,rgb(10_18_30/0.3)_100%),linear-gradient(90deg,rgb(10_18_30/0.5)_0%,transparent_60%)] opacity-0" />
      </div>

      <div ref={end} className="absolute inset-x-0 bottom-0 px-[var(--gutter)] pb-8 text-white opacity-0">
        <p aria-hidden="true" className="display max-w-[16ch]">
          {HEADLINE}
        </p>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{INTRO}</p>
        <HeroButtons className="mt-7" />
        <QuickLinks className="mt-10" />
      </div>
      <ScrollCue label="Scroll to play" />
    </>
  );
}

export default function GrowingVideoHero() {
  return (
    <HeroFrame label="La vidéo qui grandit" scroll={1.8} background="#f4efe4" tone="light">
      <Scene />
    </HeroFrame>
  );
}
