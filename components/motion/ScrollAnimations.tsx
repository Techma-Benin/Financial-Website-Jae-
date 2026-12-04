"use client";

import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Page-wide scroll motion, driven by class names so sections stay plain:
 * - `.heading` titles rise word by word,
 * - `.eyebrow`, `.body-large` and `[data-reveal]` fade up,
 * - `[data-stagger] > *` children arrive one after another.
 * Everything is static with reduced motion.
 */
export function ScrollAnimations() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const splits: SplitText[] = [];
        let cancelled = false;

        const run = () => {
          if (cancelled) return;
          document.querySelectorAll<HTMLElement>("main .heading").forEach((el) => {
            const split = SplitText.create(el, { type: "words,lines", mask: "lines", linesClass: "split-line" });
            splits.push(split);
            gsap.from(split.words, {
              yPercent: 110,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.045,
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            });
          });

          document
            .querySelectorAll<HTMLElement>("main .eyebrow, main .body-large, :is(main, footer) [data-reveal]")
            .forEach((el) => {
              gsap.from(el, {
                y: 24,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: { trigger: el, start: "top 90%", once: true },
              });
            });

          document.querySelectorAll<HTMLElement>(":is(main, footer) [data-stagger]").forEach((group) => {
            gsap.from(group.children, {
              y: 40,
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.12,
              scrollTrigger: { trigger: group, start: "top 85%", once: true },
            });
          });
          ScrollTrigger.refresh();
        };

        document.fonts.ready.then(run);
        return () => {
          cancelled = true;
          splits.forEach((s) => s.revert());
        };
      });
      return () => media.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
