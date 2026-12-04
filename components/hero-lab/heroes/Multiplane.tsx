"use client";

/**
 * 05 · La photo en profondeur
 * One real photo (an older couple embracing by a lake, Pexels) split into
 * three depth planes: the lake and sky behind, the couple in the middle, and a soft,
 * out-of-focus foreground. Scrolling flies the camera into the scene: each
 * plane moves at its own speed, like a multiplane camera. Then the text appears.
 */

import { useRef } from "react";
import { HeroFrame, ScrollCue } from "../shared/frame";
import { HEADLINE, HeroButtons, INTRO, QuickLinks, seg, useScrollFrame } from "../shared/home";

const PHOTO = "/hero-lab/couple-lake.webp";
/** Where the family sits in the photo (object-position and zoom centre). */
const FOCUS = "28% 50%";
const MASK = "radial-gradient(ellipse 17% 44% at 30% 56%, #000 72%, transparent 100%)";

function Scene() {
  const back = useRef<HTMLDivElement>(null);
  const mid = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);

  useScrollFrame((p) => {
    const t = seg(p, 0, 0.8);
    if (back.current) {
      back.current.style.transform = `scale(${1.08 + t * 0.12})`;
      back.current.style.filter = `blur(${Math.min(1, t * 3) * 12}px) brightness(${1 - t * 0.3})`;
    }
    if (mid.current) {
      mid.current.style.transform = `scale(${1.08 + t * 0.62})`;
      // on a narrow screen the couple fills more of the frame: a wider cut-out
      const m = window.innerWidth < 768 ? "radial-gradient(ellipse 48% 42% at 30% 56%, #000 72%, transparent 100%)" : MASK;
      if (mid.current.style.maskImage !== m) {
        mid.current.style.maskImage = m;
        mid.current.style.webkitMaskImage = m;
      }
    }
    if (front.current) {
      front.current.style.transform = `scale(${1.08 + t * 2.4})`;
      front.current.style.opacity = String(1 - seg(p, 0.35, 0.7));
    }
    if (shade.current) shade.current.style.opacity = String(0.35 + seg(p, 0.5, 0.85) * 0.65);
    if (intro.current) {
      const o = seg(p, 0.04, 0.2);
      intro.current.style.opacity = String(1 - o);
      intro.current.style.transform = `scale(${1 + o * 0.15})`;
      intro.current.style.pointerEvents = o > 0.5 ? "none" : "auto";
    }
    if (copy.current) {
      const e = seg(p, 0.66, 0.86);
      copy.current.style.opacity = String(e);
      copy.current.style.transform = `translateY(${(1 - e) * 28}px)`;
      copy.current.style.pointerEvents = e > 0.5 ? "auto" : "none";
    }
  });

  const layer = "absolute inset-0 bg-cover will-change-transform";
  return (
    <>
      {/* back plane: the whole photo */}
      <div ref={back} className={layer} style={{ backgroundImage: `url(${PHOTO})`, backgroundPosition: FOCUS, transformOrigin: FOCUS }} />
      {/* middle plane: the couple, cut out with a soft oval */}
      <div
        ref={mid}
        className={layer}
        style={{
          backgroundImage: `url(${PHOTO})`,
          backgroundPosition: FOCUS,
          transformOrigin: FOCUS,
          maskImage: MASK,
          WebkitMaskImage: MASK,
        }}
      />
      {/* front plane: an out-of-focus frame that flies past the camera */}
      <div
        ref={front}
        className={layer}
        aria-hidden="true"
        style={{
          backgroundImage: `url(${PHOTO})`,
          backgroundPosition: FOCUS,
          transformOrigin: FOCUS,
          filter: "blur(10px) brightness(0.7) saturate(1.1)",
          maskImage: "radial-gradient(ellipse 60% 70% at 30% 56%, transparent 62%, #000 82%)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 70% at 30% 56%, transparent 62%, #000 82%)",
        }}
      />
      <div
        ref={shade}
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgb(10_18_30/0.8)_0%,rgb(10_18_30/0.1)_55%,rgb(10_18_30/0.35)_100%),linear-gradient(270deg,rgb(10_18_30/0.55)_0%,transparent_55%)]"
      />

      {/* at rest: the title, centred over the scene */}
      <div ref={intro} className="absolute inset-0 flex flex-col items-center justify-center px-[var(--gutter)] pt-16 text-center text-white">
        <h1 className="display max-w-[14ch] [text-shadow:0_2px_30px_rgb(10_18_30/0.45)]">{HEADLINE}</h1>
        <HeroButtons className="mt-9 justify-center" />
      </div>

      {/* after the flight: the full copy */}
      <div ref={copy} className="absolute inset-x-0 bottom-0 px-[var(--gutter)] pb-8 text-white opacity-0">
        <div className="md:ml-auto md:max-w-[40rem]">
          <p aria-hidden="true" className="display">
            {HEADLINE}
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{INTRO}</p>
          <HeroButtons className="mt-7" />
        </div>
        <QuickLinks className="mt-10" />
      </div>
      <ScrollCue label="Scroll" />
    </>
  );
}

export default function MultiplaneHero() {
  return (
    <HeroFrame label="La photo en profondeur" scroll={1.6} background="#1b2533">
      <Scene />
    </HeroFrame>
  );
}
