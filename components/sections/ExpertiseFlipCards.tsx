"use client";

import { RotateCw } from "lucide-react";
import { useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { home } from "@/content/home";
import { gsap, useGSAP } from "@/lib/gsap";
import styles from "./ExpertiseFlipCards.module.css";

const { eyebrow, headline, intro, cards } = home.expertise;

function FlipCard({ card }: { card: (typeof cards)[number] }) {
  const [turned, setTurned] = useState(false);
  const titleId = `expertise-card-${card.number}`;

  return (
    <li className={styles.card} data-turned={turned}>
      <div className={styles.manualTurn}>
        <div className={styles.scrollTurn} data-flip-card>
          <div className={`${styles.face} ${styles.front}`}>
            <h3 className="subheading" id={titleId}>
              {card.frontTitle}
            </h3>
            <p>{card.frontLine}</p>
          </div>
          <div className={`${styles.face} ${styles.back}`}>
            <p className="eyebrow">{card.backTitle}</p>
            <p>{card.backText}</p>
          </div>
        </div>
      </div>
      <button
        type="button"
        aria-label={`Turn card: ${card.frontTitle}`}
        aria-pressed={turned}
        className={styles.turnButton}
        onClick={() => setTurned((previous) => !previous)}
      >
        <RotateCw aria-hidden="true" size={18} strokeWidth={1.5} />
      </button>
    </li>
  );
}

export function ExpertiseFlipCards() {
  const section = useRef<HTMLElement>(null);
  const pinned = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = section.current;
      const pin = pinned.current;
      if (!root || !pin) return;

      const media = gsap.matchMedia();
      media.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const turns = pin.querySelectorAll<HTMLElement>("[data-flip-card]");
          const dots = pin.querySelectorAll<HTMLElement>("[data-flip-dot]");
          let active = 0;

          root.dataset.enhanced = "true";
          dots[active].dataset.active = "true";

          const timeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: pin,
              pin: true,
              start: "top top",
              end: () => `+=${window.innerHeight * 3}`,
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate(trigger) {
                const index = Math.min(
                  dots.length - 1,
                  Math.floor(trigger.progress * dots.length),
                );
                if (index === active) return;
                delete dots[active].dataset.active;
                dots[index].dataset.active = "true";
                active = index;
              },
            },
          });

          turns.forEach((turn, index) => {
            timeline.to(
              turn,
              { "--scroll-angle": "180deg", duration: 0.7 },
              index,
            );
          });

          return () => {
            delete root.dataset.enhanced;
            delete dots[active].dataset.active;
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
      id="expertise"
      aria-labelledby="expertise-heading"
      className="bg-night text-paper"
    >
      <div ref={pinned} className={styles.pin}>
        <Container>
          <div className="section-heading">
            <Eyebrow className="mb-5 text-line">{eyebrow}</Eyebrow>
            <Headline
              as="h2"
              id="expertise-heading"
              className="heading"
              text={headline}
            />
            <p className="body-large mt-5 max-w-xl text-line">{intro}</p>
          </div>
          <ul role="list" className={styles.cards}>
            {cards.map((card) => (
              <FlipCard key={card.number} card={card} />
            ))}
          </ul>
          <div className={styles.dots} aria-hidden="true">
            {cards.map((card) => (
              <span key={card.number} data-flip-dot="" />
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
