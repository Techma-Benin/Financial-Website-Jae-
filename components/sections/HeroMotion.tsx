"use client";

import { useRef, type ReactNode } from "react";
import { gsap, gsapEaseOut, SplitText, useGSAP } from "@/lib/gsap";

export function HeroMotion({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = section.current;
      const headline = root?.querySelector("#home-heading");
      const media = root?.querySelector("[data-hero-media]");
      if (!headline || !media) return;

      const preference = gsap.matchMedia();
      preference.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(headline, {
          type: "words",
          mask: "words",
          tag: "span",
        });
        gsap.from(split.words, {
          yPercent: 100,
          duration: 0.9,
          stagger: 0.06,
          ease: gsapEaseOut,
        });
        return () => split.revert();
      });
      preference.add(
        "(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.to(media, {
            clipPath: "inset(0 0% round 0rem)",
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: () => `+=${window.innerHeight}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        },
      );
      return () => preference.revert();
    },
    { scope: section },
  );

  return (
    <section id="hero" ref={section} aria-labelledby="home-heading">
      {children}
    </section>
  );
}
