"use client";

/**
 * 03 · L'ouverture
 * Typographic, no 3D. "Great Hope." and "Great Humanity." sit above and below a
 * small window onto a real photo (a couple in morning light). Scrolling opens
 * the window until the photo fills the screen and pushes the two lines apart;
 * then the intro, the buttons and the quick links settle on the photo.
 */

import { useRef } from "react";
import { HeroFrame } from "../shared/frame";
import { GrainGradient } from "../shared/grain";
import { HEADLINE, HeroButtons, INTRO, LINE_1, LINE_2, QuickLinks, seg, useScrollFrame } from "../shared/home";

const PHOTO = "/hero-lab/couple-balcony.webp";

function Scene() {
  const win = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const top = useRef<HTMLSpanElement>(null);
  const bottom = useRef<HTMLSpanElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);

  useScrollFrame((p) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const mobile = vw < 768;
    const o = seg(p, 0.06, 0.72);
    const w0 = mobile ? vw * 0.7 : Math.min(vw * 0.3, 520);
    const h0 = mobile ? vh * 0.2 : vh * 0.22;
    const w = w0 + (vw - w0) * o;
    const h = h0 + (vh - h0) * o;
    const cy = vh * (mobile ? 0.42 : 0.47) + (vh * 0.5 - vh * (mobile ? 0.42 : 0.47)) * o;
    if (win.current) {
      win.current.style.width = `${w}px`;
      win.current.style.height = `${h}px`;
      win.current.style.top = `${cy - h / 2}px`;
      win.current.style.borderRadius = `${(1 - o) * 28}px`;
    }
    if (img.current) img.current.style.transform = `translate(calc(-50% - ${(1 - o) * (mobile ? 14 : 17)}vw), calc(-50% + ${(1 - o) * 9}vh)) scale(${1.22 - 0.22 * o})`;
    const gap = 14 + o * 40;
    if (top.current) top.current.style.transform = `translate(-50%, calc(${cy - h / 2 - gap}px - 100%))`;
    if (bottom.current) bottom.current.style.transform = `translate(-50%, ${cy + h / 2 + gap}px)`;
    if (intro.current) {
      const a = 1 - seg(p, 0.02, 0.14);
      intro.current.style.opacity = String(a);
      intro.current.style.transform = `translate(-50%, ${cy + h / 2 + gap + (mobile ? 74 : 104)}px)`;
      intro.current.style.pointerEvents = a > 0.5 ? "auto" : "none";
    }
    const e = seg(p, 0.74, 0.92);
    if (end.current) {
      end.current.style.opacity = String(e);
      end.current.style.transform = `translateY(${(1 - e) * 24}px)`;
      end.current.style.pointerEvents = e > 0.5 ? "auto" : "none";
    }
    if (shade.current) shade.current.style.opacity = String(seg(p, 0.6, 0.85));
  });

  return (
    <>
      <GrainGradient colors={["#f3ede1", "#ebe2cf", "#f8f4ec", "#d9c28f"]} grain={0.045} speed={0.6} scale={1.4} />

      {/* the window onto the photo */}
      <div ref={win} className="absolute left-1/2 -translate-x-1/2 overflow-hidden shadow-[0_40px_90px_-40px_rgba(40,30,15,0.55)]">
        {/* eslint-disable-next-line @next/next/no-img-element -- sized by hand every frame */}
        <img
          ref={img}
          src={PHOTO}
          alt="An older couple standing close on a balcony in early morning light."
          className="absolute top-1/2 left-1/2 h-svh w-screen max-w-none object-cover"
        />
        <div ref={shade} className="absolute inset-0 bg-[linear-gradient(0deg,rgb(14_26_43/0.8)_0%,rgb(14_26_43/0.2)_60%,rgb(14_26_43/0.3)_100%),linear-gradient(90deg,rgb(14_26_43/0.6)_0%,transparent_60%)] opacity-0" />
      </div>

      {/* the two lines of the headline */}
      <h1 className="display pointer-events-none text-ink">
        <span ref={top} className="absolute top-0 left-1/2 block whitespace-nowrap text-[clamp(2.6rem,7.4vw,7rem)]">
          {LINE_1}
        </span>{" "}
        <span ref={bottom} className="absolute top-0 left-1/2 block whitespace-nowrap text-[clamp(2.6rem,7.4vw,7rem)]">
          {LINE_2}
        </span>
      </h1>

      {/* intro + buttons under the title, before scrolling */}
      <div ref={intro} className="absolute top-0 left-1/2 flex w-[min(92vw,38rem)] flex-col items-center text-center text-ink">
        <p className="text-[15px] leading-relaxed text-ink/75 md:text-[17px]">{INTRO}</p>
        <HeroButtons tone="light" className="mt-6 justify-center" />
      </div>

      {/* final state, on the photo */}
      <div ref={end} className="absolute inset-x-0 bottom-0 px-[var(--gutter)] pb-8 text-white opacity-0">
        <p aria-hidden="true" className="display max-w-[16ch]">
          {HEADLINE}
        </p>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{INTRO}</p>
        <HeroButtons className="mt-7" />
        <QuickLinks className="mt-10" />
      </div>

    </>
  );
}

export default function ApertureHero() {
  return (
    <HeroFrame label="L'ouverture" scroll={1.6} background="#f4efe4" tone="light">
      <Scene />
    </HeroFrame>
  );
}
