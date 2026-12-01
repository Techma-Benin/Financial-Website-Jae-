"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";
import { ParticleWordmark } from "@/components/ui/particle-wordmark";

export function FooterWordmarkMotion() {
  const wordmark = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const target = wordmark.current;
      const pageShell = document.querySelector<HTMLElement>("[data-page-shell]");
      if (!target || !pageShell) return;

      const preference = gsap.matchMedia();
      preference.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            target,
            { opacity: 0.38, scale: 0.9, transformOrigin: "50% 100%" },
            {
              opacity: 1,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: pageShell,
                start: "bottom bottom",
                end: "max",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        },
      );

      return () => preference.revert();
    },
    { scope: wordmark },
  );

  return (
    <div data-grain-exclude className="static z-0 -mt-8 flex min-h-[clamp(12rem,28vh,22rem)] items-end grain-night overflow-hidden bg-night pt-8 leading-[0] text-white md:sticky md:bottom-0 motion-reduce:static">
      <div ref={wordmark} className="w-full px-[2.5vw]">
        <ParticleWordmark text={site.name} />
      </div>
    </div>
  );
}
