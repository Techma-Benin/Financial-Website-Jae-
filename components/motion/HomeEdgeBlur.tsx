"use client";

import { useEffect, useState } from "react";

const edgeBlurHeight = 136;

export function HomeEdgeBlur() {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-home-hero]");
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      setPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden="true"
      data-home-blur
      className="pointer-events-none sticky bottom-0 z-20 [mask-image:linear-gradient(to_bottom,transparent,black)]"
      style={{
        height: edgeBlurHeight,
        marginTop: -edgeBlurHeight,
        visibility: pastHero ? "visible" : "hidden",
        backdropFilter: "blur(7px)",
      }}
    />
  );
}
