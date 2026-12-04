"use client";

/**
 * 10 · Grain doux
 * The most sober one. A slow, grainy gradient in the brand colours fills the
 * screen; a large centred title, the intro, the two buttons and the four quick
 * links below. No scroll scene: everything is there at once.
 */

import { HeroFrame } from "../shared/frame";
import { GrainGradient } from "../shared/grain";
import { HEADLINE, HeroButtons, INTRO, QuickLinks } from "../shared/home";

export default function SoftGrainHero() {
  return (
    <HeroFrame label="Grain doux" scroll={0} background="#0e1a2b">
      <GrainGradient colors={["#0b1524", "#142a49", "#2a4a74", "#c9a964"]} grain={0.075} speed={0.8} scale={1.25} glow={0.35} />
      <div className="relative flex h-full flex-col items-center justify-between px-[var(--gutter)] pt-32 pb-8 text-center text-white md:pt-36">
        <div className="flex flex-1 flex-col items-center justify-center">
          <h1 className="display max-w-[14ch]">{HEADLINE}</h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">{INTRO}</p>
          <HeroButtons className="mt-9 justify-center" />
        </div>
        <QuickLinks className="mt-10 w-full max-w-6xl text-left" />
      </div>
    </HeroFrame>
  );
}
