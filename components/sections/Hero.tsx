"use client";

/**
 * Homepage hero as in Jae's Replit project (Dec 2026): a framed, full-height
 * looping video (a still photo on phones and for reduced motion), a small
 * eyebrow, two statements that fade into each other ("Great Hope." and "Great
 * Humanity."), one button and two dots to pick a statement. On load the frame
 * opens and the picture settles; on scroll the picture drifts and the frame
 * closes in a little. With reduced motion everything stays still and the first
 * statement is shown.
 */

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ButtonLink } from "@/components/ui/Button";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { gsap, gsapEaseOut, useGSAP } from "@/lib/gsap";

/** Each statement stays on screen this long, the fade included (Jae's values). */
const HOLD_MS = 5200;
const FADE_MS = 900;

const query = "(max-width: 767px)";
function subscribe(notify: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}
/** Phones get the still photo, so they never download the video. */
function useIsMobile() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => true,
  );
}

export function Hero() {
  const { hero } = home;
  const root = useRef<HTMLElement>(null);
  const fadeTimer = useRef<number | null>(null);
  const reduced = useReducedMotion();
  const mobile = useIsMobile();
  const [slide, setSlide] = useState(0);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const current = hero.slides[slide];
  // Jae wants the video on every desktop, so it plays even when the system asks
  // for reduced motion; those visitors get a pause button (WCAG 2.2.2).
  const showVideo = !mobile;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  };

  const goTo = (next: number) => {
    if (fadeTimer.current !== null) window.clearTimeout(fadeTimer.current);
    setVisible(false);
    fadeTimer.current = window.setTimeout(() => {
      setSlide(next);
      setVisible(true);
      fadeTimer.current = null;
    }, FADE_MS);
  };

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setTimeout(
      () => goTo((slide + 1) % hero.slides.length),
      HOLD_MS,
    );
    return () => window.clearTimeout(timer);
  }, [slide, paused, reduced, hero.slides.length]);

  useEffect(
    () => () => {
      if (fadeTimer.current !== null) window.clearTimeout(fadeTimer.current);
    },
    [],
  );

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
        gsap.from(".hero-content > *", {
          y: 24,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: gsapEaseOut,
          delay: 0.6,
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
      <div className="hero-frame relative h-[calc(100svh-1.5rem)] min-h-[40rem] overflow-hidden rounded-xl bg-night">
        {showVideo ? (
          <video
            ref={videoRef}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            src={hero.video}
            poster={hero.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            className="hero-photo absolute inset-0 h-full w-full object-cover object-right"
          />
        ) : (
          <Image
            src={hero.poster}
            alt={hero.posterAlt}
            fill
            priority
            sizes="100vw"
            className="hero-photo object-cover object-[88%_25%] md:object-right"
          />
        )}
        {showVideo && reduced ? (
          <button
            type="button"
            onClick={togglePlay}
            className="absolute bottom-5 right-5 z-20 rounded-full bg-white/15 px-4 py-2 text-xs font-medium text-white backdrop-blur"
          >
            {playing ? "Pause video" : "Play video"}
          </button>
        ) : null}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_50%,rgb(10_18_30/0.54)_0%,rgb(10_18_30/0.22)_65%,rgb(10_18_30/0.38)_100%),linear-gradient(0deg,rgb(10_18_30/0.56)_0%,rgb(10_18_30/0.12)_50%,rgb(10_18_30/0.26)_100%)]"
        />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 pt-16 text-center text-white sm:px-10">
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            className="hero-content flex max-w-4xl flex-col items-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:text-sm">
              {hero.title}
            </p>

            <div
              aria-live="polite"
              className="mt-5 flex min-h-[10.5rem] w-full flex-col items-center justify-center transition-opacity ease-out sm:min-h-[12.5rem]"
              style={{ opacity: visible ? 1 : 0, transitionDuration: `${FADE_MS}ms` }}
            >
              <h1
                id="home-heading"
                className="font-heading text-[clamp(3rem,7.2vw,6.6rem)] leading-none tracking-[-0.03em] drop-shadow-[0_4px_24px_rgba(0,0,0,0.38)]"
              >
                {current.headline}
              </h1>
              <p className="mt-4 max-w-2xl text-[clamp(1.15rem,2.2vw,1.7rem)] tracking-[-0.01em] text-white/90 drop-shadow-[0_2px_14px_rgba(0,0,0,0.4)]">
                {current.subcaption}
              </p>
            </div>

            <div className="mt-8 flex flex-col items-center gap-5">
              <ButtonLink href={site.hello.href} variant="gold">
                {hero.primary}
              </ButtonLink>
              <div
                role="group"
                aria-label="Hero statements"
                className="flex items-center gap-1"
              >
                {hero.slides.map(({ headline }, index) => {
                  const active = index === slide;
                  return (
                    <button
                      key={headline}
                      type="button"
                      aria-label={`Show ${headline}`}
                      aria-pressed={active}
                      onClick={() => {
                        if (!active) goTo(index);
                      }}
                      className="grid h-6 w-9 place-items-center"
                    >
                      <span
                        className={`h-2 rounded-full transition-all duration-500 ${
                          active ? "w-8 bg-gold" : "w-2 bg-white/45"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
