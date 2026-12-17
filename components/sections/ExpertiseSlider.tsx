"use client";

import { ArrowDown, ArrowUp, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { mocks } from "@/components/sections/ExpertiseCards";
import { Headline } from "@/components/ui/Headline";
import { home } from "@/content/home";

const { headline, intro, cards, words, panelLabel, behindLabel } =
  home.expertise;

/** Time each panel stays on screen, the dissolve included (Jae: 9 s, 2 s dissolve). */
const HOLD_MS = 9000;

/** One frame colour per panel, alternating as in Jae's Replit project. */
const frames = [
  { bg: "bg-mist", dark: false },
  { bg: "bg-night", dark: true },
  { bg: "bg-mist", dark: false },
  { bg: "bg-night", dark: true },
];

/**
 * "Simple on the front. Serious behind it." as a big-word slider: a very large
 * word on the left that rolls in letter by letter, the expert work behind it,
 * and a stack of photo cards on the right that moves up one card at a time.
 * Plays on its own while in view, pauses on hover or focus. Built from scratch
 * with CSS transitions (layout idea from Jae's clone, no Scrolltide code).
 */
export function ExpertiseSlider() {
  const section = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [visible, setVisible] = useState(false);
  const count = cards.length;
  const running = visible && !hovered && !stopped && !reduced;

  useEffect(() => {
    const node = section.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      {
        threshold: 0.35,
      },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(
      () => setActive((index) => (index + 1) % count),
      HOLD_MS,
    );
    return () => window.clearTimeout(timer);
  }, [active, running, count]);

  const go = (step: 1 | -1) =>
    setActive((index) => (index + step + count) % count);
  const frame = frames[active % frames.length];
  const word = words[active] ?? "";
  // Multi-word panels wrap word by word; each word keeps the letter-by-letter roll-in.
  const wordTokens = word.split(" ").reduce<
    { token: string; start: number; last: boolean }[]
  >((list, token, index, all) => {
    const prev = list[list.length - 1];
    const start = prev ? prev.start + prev.token.length + 1 : 0;
    return [...list, { token, start, last: index === all.length - 1 }];
  }, []);
  const number = (index: number) => String(index + 1).padStart(2, "0");

  return (
    <section
      ref={section}
      id="expertise"
      aria-labelledby="expertise-heading"
      className="section-space bg-paper"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Headline
            as="h2"
            id="expertise-heading"
            className="heading max-w-[14ch] lg:col-span-7"
            text={headline}
          />
          <p className="body-large max-w-md text-muted lg:col-span-5 lg:justify-self-end">
            {intro}
          </p>
        </div>

        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="What you see, and what we do behind it"
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          className={`expertise-frame mt-14 grid gap-10 overflow-hidden rounded-xl p-6 sm:p-10 lg:mt-20 lg:min-h-[min(80vh,46rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 lg:p-16 ${frame.bg} ${frame.dark ? "text-white" : "text-ink"}`}
        >
          {/* Left: the word, what is behind it, and the controls. */}
          <div className="flex flex-col justify-between gap-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] opacity-70">
              {number(active)} · {panelLabel}
            </p>

            <div>
              <p
                key={active}
                aria-live={running ? "off" : "polite"}
                className={`expertise-word font-heading tracking-tight ${
                  word.includes(" ")
                    ? "text-[clamp(2.25rem,3.9vw,4.1rem)] leading-[1.05]"
                    : "text-[clamp(2.75rem,5.4vw,6.25rem)] leading-[0.95]"
                }`}
              >
                <span className="sr-only">{word}.</span>
                <span
                  aria-hidden="true"
                  className="inline-flex flex-wrap gap-x-[0.26em] overflow-hidden pb-[0.12em]"
                >
                  {wordTokens.map(({ token, start, last }) => (
                    <span key={start} className="inline-flex">
                      {[...token].map((char, index) => (
                        <span
                          key={index}
                          className="expertise-word__char inline-block"
                          style={{ animationDelay: `${(start + index) * 30}ms` }}
                        >
                          {char}
                        </span>
                      ))}
                      {last && (
                        <span
                          className="expertise-word__char inline-block text-gold"
                          style={{
                            animationDelay: `${(start + token.length) * 30}ms`,
                          }}
                        >
                          .
                        </span>
                      )}
                    </span>
                  ))}
                </span>
              </p>

              <div className="mt-8 grid max-w-md">
                {cards.map((card, index) => (
                  <div
                    key={card.number}
                    aria-hidden={index !== active}
                    data-active={index === active}
                    className="expertise-fade [grid-area:1/1]"
                  >
                    <p
                      className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-ink data-[dark=true]:text-gold-light"
                      data-dark={frame.dark}
                    >
                      {behindLabel}
                    </p>
                    <p className="mt-2 text-base leading-relaxed opacity-85 sm:text-lg">
                      {card.backText}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next panel"
                className="expertise-arrow grid size-14 place-items-center rounded-full border border-current/30"
              >
                <ArrowDown size={20} aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous panel"
                className="expertise-arrow grid size-14 place-items-center rounded-full border border-current/30"
              >
                <ArrowUp size={20} aria-hidden />
              </button>
              <p className="ml-3 text-lg tabular-nums">
                {number(active)}{" "}
                <span className="opacity-50">/ {number(count - 1)}</span>
              </p>
              <button
                type="button"
                onClick={() => setStopped((value) => !value)}
                aria-label={stopped ? "Play the panels" : "Pause the panels"}
                className="ml-auto grid size-10 place-items-center rounded-full opacity-70 transition-opacity hover:opacity-100"
              >
                {stopped ? (
                  <Play size={15} aria-hidden />
                ) : (
                  <Pause size={15} aria-hidden />
                )}
              </button>
            </div>
            <span
              aria-hidden="true"
              className="relative -mt-6 block h-[2px] overflow-hidden rounded-full bg-current/15"
            >
              <span
                key={`${active}-${running}`}
                data-running={running}
                className="expertise-progress absolute inset-y-0 left-0 w-full rounded-full bg-gold"
                style={{ animationDuration: `${HOLD_MS}ms` }}
              />
            </span>
          </div>

          {/* Right: the photo cards, moving up one at a time. */}
          <div className="relative h-[28rem] sm:h-[32rem] lg:h-auto">
            {cards.map((card, index) => {
              const offset = (index - active + count) % count;
              const position =
                offset === 0
                  ? "active"
                  : offset === count - 1
                    ? "previous"
                    : offset === 1
                      ? "next"
                      : "hidden";
              return (
                <article
                  key={card.number}
                  aria-hidden={index !== active}
                  data-position={position}
                  data-inview={index === active ? "visible" : "pending"}
                  className="expertise-card absolute inset-0 isolate flex flex-col justify-between gap-6 overflow-hidden rounded-xl bg-night p-6 text-white shadow-2xl shadow-black/25 sm:p-8"
                >
                  <Image
                    src={`/images/${card.image}.webp`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="expertise-card__image -z-20 object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-linear-to-b from-black/80 via-black/45 to-black/70"
                  />
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-3 sm:gap-4">
                    <span className="text-sm font-medium tabular-nums text-gold-light">
                      {number(index)}
                    </span>
                    <div>
                      <h3 className="subheading">{card.frontTitle}</h3>
                      <p className="mt-2 max-w-[40ch] text-sm text-white/85">
                        {card.frontLine}
                      </p>
                    </div>
                  </div>
                  <div className="flex w-full justify-center sm:justify-end">
                    {mocks[card.visual]}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
