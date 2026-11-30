"use client";

import { useRef } from "react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Headline } from "@/components/ui/Headline";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { gsap, gsapEaseOut, useGSAP } from "@/lib/gsap";
import styles from "./SayHelloBand.module.css";

export function SayHelloBand() {
  const section = useRef<HTMLElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const action = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLDivElement>(null);
  const band = home.band;

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(glow.current, {
          xPercent: -12,
          yPercent: -7,
          duration: 12,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      media.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
        () => {
          const target = action.current;
          if (!target || !button.current) return;

          const moveX = gsap.quickTo(button.current, "x", {
            duration: 0.4,
            ease: gsapEaseOut,
          });
          const moveY = gsap.quickTo(button.current, "y", {
            duration: 0.4,
            ease: gsapEaseOut,
          });

          function followPointer(event: PointerEvent) {
            const bounds = target!.getBoundingClientRect();
            const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
            const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
            const scale = 8 / Math.max(1, Math.hypot(x, y));
            moveX(x * scale);
            moveY(y * scale);
          }

          function resetPosition() {
            moveX(0);
            moveY(0);
          }

          target.addEventListener("pointermove", followPointer);
          target.addEventListener("pointerleave", resetPosition);
          return () => {
            target.removeEventListener("pointermove", followPointer);
            target.removeEventListener("pointerleave", resetPosition);
          };
        },
      );

      return () => media.revert();
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      id="say-hello-band"
      aria-labelledby="say-hello-band-title"
      className="section-space relative isolate overflow-hidden bg-night text-paper"
    >
      <div ref={glow} className={styles.glow} aria-hidden="true" />
      <Container className="relative grid items-center gap-8 md:grid-cols-12">
        <div className="md:col-span-8">
          <Headline
            id="say-hello-band-title"
            className="heading max-w-[20ch]"
            text={band.headline}
          />
          <p className="body-large mt-5 text-mist">{band.text}</p>
        </div>
        <div
          ref={action}
          className="justify-self-start md:col-span-4 md:justify-self-end"
        >
          <div ref={button}>
            <ButtonLink href={site.hello.href}>{band.button}</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
