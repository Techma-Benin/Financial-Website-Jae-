"use client";

import { useRef, type ReactNode } from "react";
import { gsap, gsapEaseOut, useGSAP } from "@/lib/gsap";

export function StoryPortrait({ children }: { children: ReactNode }) {
  const portrait = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const image = portrait.current;
      if (!image) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          image,
          { clipPath: "inset(100% 0 0 0)" },
          {
            clipPath: "inset(0% 0 0 0)",
            duration: 0.85,
            ease: gsapEaseOut,
            scrollTrigger: { trigger: image, start: "top 88%", once: true },
          },
        );
      });

      return () => media.revert();
    },
    { scope: portrait },
  );

  return (
    <div
      ref={portrait}
      className="relative aspect-[5/4] overflow-hidden rounded-card bg-mist md:aspect-[4/5]"
    >
      {children}
    </div>
  );
}
