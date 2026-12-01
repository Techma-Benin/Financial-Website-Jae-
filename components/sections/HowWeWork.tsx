"use client";

import { useId, useRef } from "react";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { home } from "@/content/home";
import { gsap, gsapEaseOut, useGSAP } from "@/lib/gsap";
import styles from "./HowWeWork.module.css";

export function HowWeWork() {
  const section = useRef<HTMLElement>(null);
  const steps = useRef<HTMLOListElement>(null);
  const lineMask = useRef<SVGPathElement>(null);
  const maskId = useId();
  const process = home.process;

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
        () => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: steps.current,
              start: "top 90%",
              end: "top 50%",
              scrub: true,
            },
          });

          timeline.fromTo(
            lineMask.current,
            { attr: { "stroke-dashoffset": 100 } },
            { attr: { "stroke-dashoffset": 0 }, duration: 1, ease: "none" },
          );

          steps.current?.querySelectorAll("li").forEach((step, index) => {
            timeline.from(
              step,
              { opacity: 0, y: 12, duration: 0.25, ease: gsapEaseOut },
              index / (process.steps.length - 1),
            );
          });
        },
      );
      return () => media.revert();
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      id="how-we-work"
      aria-labelledby="how-we-work-title"
      className="section-space grain bg-mist"
    >
      <Container>
        <Eyebrow className="mb-4 text-gold-ink">{process.eyebrow}</Eyebrow>
        <Headline
          id="how-we-work-title"
          className="heading"
          text={process.headline}
        />

        <div className={styles.diagram}>
          <svg
            aria-hidden="true"
            className={styles.line}
            viewBox="0 0 100 4"
            preserveAspectRatio="none"
          >
            <defs>
              <mask
                id={maskId}
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="100"
                height="4"
              >
                <path
                  ref={lineMask}
                  d="M 0 2 H 100"
                  fill="none"
                  stroke="white"
                  strokeWidth="4"
                  strokeDasharray="100"
                  strokeDashoffset="0"
                />
              </mask>
            </defs>
            <path
              className={styles.dashes}
              d="M 0 2 H 100"
              mask={`url(#${maskId})`}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <ol ref={steps} className={styles.steps} role="list">
            {process.steps.map((step) => (
              <li className={styles.step} key={step.number}>
                <span className={styles.number} aria-hidden="true">
                  {step.number}
                </span>
                <div>
                  <h3 className="subheading">{step.title}</h3>
                  <p className="mt-3 max-w-sm text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
