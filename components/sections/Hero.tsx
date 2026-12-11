"use client";

/**
 * Homepage hero, from the former landing-lab version B · Éditorial, which Jae chose on the
 * 11 Dec 2026 call: a full-height photo in a framed panel, the title set low on
 * the left, the call to action on the right. On load the frame opens, the photo
 * settles and the title rises line by line; on scroll the photo drifts and the
 * frame closes in a little. Reduced motion shows everything still.
 */

import Image from "next/image";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { gsap, gsapEaseOut, SplitText, useGSAP } from "@/lib/gsap";

const plain = (s: string) => s.replace(/\*/g, "");

export function Hero() {
  const { hero } = home;
  const lines = plain(hero.headline).split(/(?<=\.)\s+/);
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".hero-frame",
          { clipPath: "inset(6% 6% 6% 6% round 20px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 12px)",
            duration: 1.6,
            ease: gsapEaseOut,
          },
        );
        gsap.fromTo(
          ".hero-photo",
          { scale: 1.18 },
          { scale: 1, duration: 2.2, ease: gsapEaseOut },
        );
        const split = SplitText.create(".hero-heading", {
          type: "lines",
          mask: "lines",
        });
        gsap.from(split.lines, {
          yPercent: 110,
          duration: 1.2,
          ease: gsapEaseOut,
          stagger: 0.1,
          delay: 0.5,
        });
        gsap.from(".hero-side > *", {
          y: 24,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: gsapEaseOut,
          delay: 0.8,
        });
        const scroll = {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        };
        gsap.to(".hero-photo", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: scroll,
        });
        gsap.to(".hero-frame", {
          scale: 0.94,
          ease: "none",
          scrollTrigger: scroll,
        });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="home-heading"
      data-home-hero
      className="bg-paper px-3 pt-3 sm:px-4 sm:pt-4"
    >
      <div className="hero-frame relative h-[calc(100svh-1.5rem)] min-h-[40rem] overflow-hidden rounded-xl">
        <Image
          src="/hero-lab/couple-balcony.webp"
          alt="An older couple standing close on a balcony in early morning light."
          fill
          priority
          sizes="100vw"
          className="hero-photo object-cover object-[62%_40%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(10_18_30/0.72)_0%,rgb(10_18_30/0.15)_50%,rgb(10_18_30/0.25)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 grid items-end gap-8 p-6 text-white sm:p-10 md:grid-cols-[1.7fr_1fr] md:p-14">
          <h1
            id="home-heading"
            className="hero-heading font-heading text-[clamp(2.8rem,6.2vw,6.6rem)] leading-[0.96] tracking-[-0.035em]"
          >
            {lines.map((line, i) => (
              <span key={line}>
                {line}
                {i < lines.length - 1 && <br />}
              </span>
            ))}
          </h1>
          <div className="hero-side md:pb-3">
            <ButtonLink href={site.hello.href} variant="gold">
              {hero.primary}
            </ButtonLink>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-white/85">
              {hero.intro}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
