"use client";

import { useRef, type ReactNode } from "react";
import { gsap, gsapEaseOut, useGSAP } from "@/lib/gsap";

export function InsightsRowMotion({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = section.current?.querySelectorAll(
        "[data-insights-cards] > li",
      );
      if (!cards?.length) return;

      const preference = gsap.matchMedia();
      preference.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(cards, {
            y: 20,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: gsapEaseOut,
            scrollTrigger: { trigger: cards[0], start: "top 89%", once: true },
          });
        },
      );
      return () => preference.revert();
    },
    { scope: section },
  );

  return (
    <section
      id="insights"
      ref={section}
      className="section-space border-t border-line"
      aria-labelledby="insights-heading"
    >
      {children}
    </section>
  );
}
