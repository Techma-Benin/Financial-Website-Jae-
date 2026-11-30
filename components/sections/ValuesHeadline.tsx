"use client";

import { useRef } from "react";
import { Headline } from "@/components/ui/Headline";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

export function ValuesHeadline({ headline }: { headline: string }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const heading = scope.current?.querySelector("#values-heading");
      if (!heading) return;

      const media = gsap.matchMedia();
      media.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
        () => {
          const split = SplitText.create(heading, {
            type: "words",
            tag: "span",
          });
          gsap.fromTo(
            split.words,
            { filter: "blur(8px)", opacity: 0.65 },
            {
              filter: "blur(0px)",
              opacity: 1,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: heading,
                start: "top 92%",
                end: "top 50%",
                scrub: true,
              },
            },
          );
          return () => split.revert();
        },
      );

      return () => media.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className="section-heading max-w-[45rem]">
      <Headline id="values-heading" className="heading" text={headline} />
    </div>
  );
}
