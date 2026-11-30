"use client";

import { useRef, type ReactNode } from "react";
import { gsap, gsapEaseOut, SplitText, useGSAP } from "@/lib/gsap";

export function MeetJaeMotion({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = section.current;
      const portrait = root?.querySelector("[data-meet-portrait]");
      const quote = root?.querySelector("[data-meet-quote]");
      if (!portrait || !quote) return;

      const preference = gsap.matchMedia();
      preference.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(portrait, {
          clipPath: "inset(100% 0 0 0)",
          duration: 0.85,
          ease: gsapEaseOut,
          scrollTrigger: { trigger: portrait, start: "top 88%", once: true },
        });

        const split = SplitText.create(quote, {
          type: "lines",
          autoSplit: true,
          onSplit: ({ lines }) =>
            gsap.from(lines, {
              opacity: 0,
              duration: 0.7,
              stagger: 0.1,
              ease: gsapEaseOut,
              scrollTrigger: { trigger: quote, start: "top 88%", once: true },
            }),
        });
        return () => split.revert();
      });
      return () => preference.revert();
    },
    { scope: section },
  );

  return (
    <section
      id="meet-jae"
      ref={section}
      className="section-space"
      aria-labelledby="meet-jae-heading"
    >
      {children}
    </section>
  );
}
