"use client";

import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { Headline } from "@/components/ui/Headline";
import { home } from "@/content/home";
import { services } from "@/content/services";

const { headline, intro, endTitle, endLink, hint } = home.services;
const featured = services.slice(0, 5);

/**
 * "Everything your money touches, in one place." as an accordion of tall photo
 * cards: one card is open with its text and button, the others are narrow with
 * a vertical title. A card opens on hover, focus or tap, so nobody has to click
 * first. On phones the cards stack and open downwards. Layout idea from Jae's
 * clone, built from scratch (no Scrolltide code).
 */
export function ServicesAccordion() {
  const [open, setOpen] = useState(0);
  const total = String(featured.length).padStart(2, "0");

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="grain overflow-hidden bg-mist py-[var(--section-space)]"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Headline
            as="h2"
            id="services-heading"
            className="heading max-w-[18ch] lg:col-span-8 [&_.split-line-mask]:-mb-[0.16em] [&_.split-line-mask]:pb-[0.16em]"
            text={headline}
          />
          <p className="body-large max-w-md text-muted lg:col-span-4 lg:justify-self-end">
            {intro}
          </p>
        </div>

        <ul
          role="list"
          data-stagger
          className="mt-12 flex flex-col gap-3 md:mt-16 md:h-[clamp(34rem,76vh,46rem)] md:flex-row md:gap-4"
        >
          {featured.map((service, index) => {
            const isOpen = open === index;
            const number = String(index + 1).padStart(2, "0");
            return (
              <li
                key={service.slug}
                data-open={isOpen}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setOpen(index);
                }}
                className="services-accordion__item relative isolate h-[5.5rem] overflow-hidden rounded-xl bg-night text-white data-[open=true]:h-[32rem] md:h-auto md:min-w-0 md:data-[open=true]:h-auto"
              >
                <Image
                  src={`/images/${service.image}.webp`}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="services-accordion__image -z-20 object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(16_29_47/0.92)_0%,rgb(16_29_47/0.45)_55%,rgb(16_29_47/0.2)_100%)]"
                />

                <button
                  type="button"
                  onClick={() => setOpen(index)}
                  onFocus={() => setOpen(index)}
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${service.slug}`}
                  className="absolute inset-0 z-10 flex items-start justify-between p-5 text-left focus-visible:-outline-offset-4 md:p-6"
                  tabIndex={isOpen ? -1 : 0}
                  style={{ pointerEvents: isOpen ? "none" : "auto" }}
                >
                  <span className="text-sm tabular-nums text-white/80">
                    {isOpen ? `${number} / ${total}` : number}
                  </span>
                  <span className="sr-only">Open {service.title}</span>
                  <span className="services-accordion__toggle grid size-10 place-items-center rounded-full bg-white/15 backdrop-blur">
                    <Plus size={18} aria-hidden />
                  </span>
                </button>

                {/* Closed: the title runs up the card on desktop, across it on phones. */}
                <div
                  aria-hidden="true"
                  className="services-accordion__closed pointer-events-none absolute inset-x-0 bottom-0 font-heading text-[1.35rem] leading-tight max-md:top-0 max-md:flex max-md:items-center max-md:pl-14 max-md:pr-16 max-md:text-[1.15rem] md:top-20 md:bottom-6 md:flex md:items-center md:justify-center md:px-3 md:text-[1.45rem]"
                >
                  <span className="md:[writing-mode:vertical-rl] md:rotate-180 md:text-center">
                    {service.title}
                  </span>
                </div>

                {/* Open: the full card. */}
                <div
                  id={`service-panel-${service.slug}`}
                  className="services-accordion__open absolute inset-x-0 bottom-0 p-6 md:p-9"
                >
                  <h3 className="font-heading text-[clamp(1.9rem,3vw,2.8rem)] leading-[1.05]">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-[38ch] text-base text-white/90 md:text-lg">
                    {service.short}
                  </p>
                  <p className="mt-2 max-w-[44ch] text-sm text-white/70">
                    {service.cardNote ?? `You get ${service.youGet}`}
                  </p>
                  <Link
                    prefetch={false}
                    href={`/services#${service.slug}`}
                    tabIndex={isOpen ? 0 : -1}
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-medium text-ink transition-[background-color,gap] duration-300 hover:gap-3 hover:bg-gold-light focus-visible:bg-gold-light"
                  >
                    {service.ctaLabel ?? `Explore ${service.title.toLowerCase()}`}{" "}
                    <ArrowUpRight size={16} aria-hidden />
                  </Link>
                </div>
              </li>
            );
          })}

          <li className="md:w-[clamp(11rem,15vw,15rem)] md:shrink-0">
            <Link
              prefetch={false}
              href="/services"
              className="group flex h-full min-h-[8rem] flex-col justify-end rounded-xl bg-ink p-6 text-white transition-colors duration-300 hover:bg-accent-deep focus-visible:-outline-offset-4"
            >
              <span className="font-heading text-[1.6rem] leading-tight">
                {endTitle}
              </span>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium transition-[gap] duration-300 group-hover:gap-3">
                {endLink} <ArrowRight size={16} aria-hidden />
              </span>
            </Link>
          </li>
        </ul>
        <p className="mt-5 text-center text-sm text-muted">{hint}</p>
      </Container>
    </section>
  );
}
