"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { home } from "@/content/home";
import { services } from "@/content/services";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import styles from "./ServicesScroll.module.css";

const { eyebrow, headline, intro, link } = home.services;

function formatCount(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function ServicesScroll() {
  const section = useRef<HTMLElement>(null);
  const pinned = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const root = section.current;
      const pin = pinned.current;
      const frame = viewport.current;
      const panels = track.current;
      const activeCount = counter.current;
      if (!root || !pin || !frame || !panels || !activeCount) return;

      const media = gsap.matchMedia();
      media.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          root.dataset.enhanced = "true";

          const cards = Array.from(
            panels.querySelectorAll<HTMLElement>("[data-service-panel]"),
          );
          const distance = () =>
            Math.max(1, panels.scrollWidth - frame.clientWidth);
          let active = 0;

          const horizontal = gsap.to(panels, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: pin,
              pin: true,
              start: "top top",
              end: () => `+=${distance()}`,
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate(trigger) {
                const index = Math.round(trigger.progress * (cards.length - 1));
                if (index === active) return;
                activeCount.textContent = formatCount(index);
                active = index;
              },
            },
          });

          cards.forEach((card) => {
            const image = card.querySelector("[data-service-image]");
            if (!image) return;
            gsap.fromTo(
              image,
              { scale: 1.15 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: horizontal,
                  start: "left right",
                  end: "right right",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              },
            );
          });

          let focusFrame = 0;
          // Keep the focused panel visible after the browser's own focus scroll.
          const revealFocusedPanel = (event: FocusEvent) => {
            if (!(event.target instanceof HTMLElement)) return;
            const card = event.target.closest<HTMLElement>(
              "[data-service-panel]",
            );
            const trigger = horizontal.scrollTrigger;
            if (!card || !trigger) return;

            cancelAnimationFrame(focusFrame);
            focusFrame = requestAnimationFrame(() => {
              const left = card.offsetLeft;
              const right = left + card.offsetWidth;
              const range = trigger.end - trigger.start;
              const travel = distance();
              const progress = gsap.utils.clamp(
                0,
                1,
                (trigger.scroll() - trigger.start) / range,
              );
              const traveled = progress * travel;
              if (left >= traveled && right <= traveled + frame.clientWidth)
                return;

              const target = left < traveled ? left : right - frame.clientWidth;
              trigger.scroll(
                trigger.start + range * gsap.utils.clamp(0, 1, target / travel),
              );
              ScrollTrigger.update();
            });
          };

          panels.addEventListener("focusin", revealFocusedPanel);
          return () => {
            cancelAnimationFrame(focusFrame);
            panels.removeEventListener("focusin", revealFocusedPanel);
            delete root.dataset.enhanced;
            activeCount.textContent = formatCount(0);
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
      id="services"
      aria-labelledby="services-heading"
      className="bg-paper"
    >
      <div ref={pinned} className={styles.pin}>
        <Container>
          <div className="section-heading">
            <Eyebrow className="mb-5 text-cobalt">{eyebrow}</Eyebrow>
            <Headline
              as="h2"
              id="services-heading"
              className="heading"
              text={headline}
            />
            <p className="body-large mt-5 max-w-xl text-muted">{intro}</p>
          </div>
          <div ref={viewport} className={styles.viewport}>
            <ul ref={track} className={styles.track} role="list">
              {services.map((service) => (
                <li key={service.slug} data-service-panel="">
                  <Link
                    prefetch={false}
                    href={`/services#${service.slug}`}
                    className={`${styles.card} site-card`}
                  >
                    <div className={styles.imageFrame}>
                      <Image
                        alt=""
                        src={`/images/${service.image}.webp`}
                        fill
                        className="object-cover"
                        data-service-image=""
                        sizes="(min-width: 1376px) and (prefers-reduced-motion: reduce) 500px, (min-width: 768px) and (prefers-reduced-motion: reduce) 36vw, (min-width: 1376px) 375px, (min-width: 768px) max(15rem, 28vw), 92vw"
                      />
                    </div>
                    <div className={styles.copy}>
                      <div className="min-w-0">
                        <h3 className="subheading">{service.title}</h3>
                        <p className="mt-2 text-muted">{service.short}</p>
                      </div>
                      <ArrowUpRight
                        className={styles.arrow}
                        aria-hidden="true"
                        size={20}
                        strokeWidth={1.6}
                      />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.bottom}>
            <p className={styles.counter} aria-hidden="true">
              <span ref={counter}>{formatCount(0)}</span>
              <span className="text-muted">
                {" "}
                / {formatCount(services.length - 1)}
              </span>
            </p>
            <ButtonLink variant="secondary" href="/services">
              {link}
            </ButtonLink>
          </div>
        </Container>
      </div>
    </section>
  );
}
