"use client";

import { useRef } from "react";
import { gsap, gsapEaseOut, useGSAP } from "@/lib/gsap";
import styles from "./TeamDiagram.module.css";

const specialistPositions = [
  styles.upperLeft,
  styles.upperRight,
  styles.lowerLeft,
  styles.lowerRight,
];

export function TeamDiagram({
  client,
  lead,
  specialists,
}: {
  client: string;
  lead: string;
  specialists: readonly string[];
}) {
  const diagram = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const figure = diagram.current;
      if (!figure) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          figure.querySelectorAll("[data-orbit-connection]"),
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 0.72,
            ease: gsapEaseOut,
            stagger: 0.09,
            scrollTrigger: { trigger: figure, start: "top 86%", once: true },
          },
        );
      });

      return () => media.revert();
    },
    { scope: diagram },
  );

  return (
    <figure
      ref={diagram}
      className={styles.diagram}
      aria-labelledby="team-heading"
      aria-describedby="team-description"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className={styles.lines}
        aria-hidden="true"
      >
        <ellipse
          cx="50"
          cy="51"
          rx="40"
          ry="38"
          className={styles.orbit}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M50 16 V52"
          pathLength="1"
          data-orbit-connection
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M50 16 C42 18 31 24 19 36"
          pathLength="1"
          data-orbit-connection
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M50 16 C58 18 69 24 81 36"
          pathLength="1"
          data-orbit-connection
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M50 16 C37 22 27 54 19 77"
          pathLength="1"
          data-orbit-connection
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M50 16 C63 22 73 54 81 77"
          pathLength="1"
          data-orbit-connection
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M50 16 V52"
          pathLength="1"
          className={styles.flow}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M50 16 C42 18 31 24 19 36"
          pathLength="1"
          className={styles.flow}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M50 16 C58 18 69 24 81 36"
          pathLength="1"
          className={styles.flow}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M50 16 C37 22 27 54 19 77"
          pathLength="1"
          className={styles.flow}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M50 16 C63 22 73 54 81 77"
          pathLength="1"
          className={styles.flow}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <ul role="list" className={styles.nodes}>
        <li className={`${styles.node} ${styles.client}`}>{client}</li>
        <li className={`${styles.node} ${styles.lead}`}>{lead}</li>
        {specialists.map((specialist, index) => (
          <li
            key={specialist}
            className={`${styles.node} ${styles.specialist} ${specialistPositions[index]}`}
          >
            {specialist}
          </li>
        ))}
      </ul>
    </figure>
  );
}
