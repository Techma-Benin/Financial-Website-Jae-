"use client";

import { useRef } from "react";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { gh2Edge } from "@/content/gh2-edge";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

const { heading, intro, items } = gh2Edge.steps;

export function ProgramTimeline() {
  const timeline = useRef<HTMLOListElement>(null);

  useGSAP(() => {
    timeline.current?.querySelectorAll("li").forEach((row) => {
      ScrollTrigger.create({
        trigger: row,
        start: "top center",
        end: "bottom center",
        toggleClass: "is-current",
      });
    });
  }, { scope: timeline });

  return (
    <section id="how-it-works" className="section-space bg-paper">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow className="mb-4 text-gold-ink">The program</Eyebrow>
            <h2 className="heading">{heading}</h2>
            <p className="body-large mt-6 max-w-md text-muted">{intro}</p>
          </div>
        </div>
        <ol ref={timeline} role="list" className="lg:col-span-7">
          {items.map(({ title, when, text }, index) => (
            <li
              key={title}
              className="group grid grid-cols-[3.5rem_1fr] gap-x-4 border-t border-line py-9 first:border-t-0 first:pt-0 sm:grid-cols-[5rem_1fr]"
            >
              <span className="font-heading text-5xl leading-none tracking-tight text-ink group-[.is-current]:text-orange-700 motion-safe:transition-colors motion-safe:duration-700 motion-safe:ease-out sm:text-6xl">
                {index + 1}
              </span>
              <div>
                <Eyebrow className="text-gold-ink">{when}</Eyebrow>
                <h3 className="subheading mt-2">{title}</h3>
                <p className="mt-3 max-w-lg text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
