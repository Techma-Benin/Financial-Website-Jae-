"use client";

import { useRef, type ComponentPropsWithoutRef } from "react";
import { gsap, gsapEaseOut, useGSAP } from "@/lib/gsap";

export function Reveal({
  children,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(ref.current, {
          y: 18,
          opacity: 0,
          duration: 0.7,
          ease: gsapEaseOut,
          scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
        });
      });
      return () => media.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} {...props}>
      {children}
    </div>
  );
}
