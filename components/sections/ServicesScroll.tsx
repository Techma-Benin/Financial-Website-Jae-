"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { home } from "@/content/home";
import { services } from "@/content/services";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const { eyebrow, headline, intro } = home.services;
const featured = services.slice(0, 5);

/**
 * A plain horizontal scroller. The page never locks: scrolling down only nudges
 * the row sideways, and the arrows or a swipe move it by hand.
 */
export function ServicesScroll() {
  const section = useRef<HTMLElement>(null);
  const scroller = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const row = scroller.current;
      if (!row) return;
      const media = gsap.matchMedia();
      media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        let lastProgress = 0;
        let pendingTravel = 0;
        ScrollTrigger.create({
          trigger: row,
          start: "top bottom",
          end: "bottom top",
          onRefresh: ({ progress }) => {
            lastProgress = progress;
            pendingTravel = 0;
          },
          onUpdate: ({ progress }) => {
            const overflow = row.scrollWidth - row.clientWidth;
            const travel = Math.min(overflow * 0.15, 120);
            pendingTravel += (progress - lastProgress) * travel;
            lastProgress = progress;

            // Keep subpixel travel for later and preserve the user's scroll position.
            const step = Math.trunc(pendingTravel);
            if (step) {
              row.scrollLeft += step;
              pendingTravel -= step;
            }
          },
        });
      });
      return () => media.revert();
    },
    { scope: section },
  );

  const nudge = (direction: 1 | -1) => {
    const row = scroller.current;
    if (!row) return;
    row.scrollBy({ left: direction * Math.min(row.clientWidth * 0.8, 440), behavior: "smooth" });
  };

  return (
    <section
      ref={section}
      id="services"
      aria-labelledby="services-heading"
      className="grain overflow-hidden bg-mist py-[var(--section-space)]"
    >
      <Container className="flex flex-wrap items-end justify-between gap-8">
        <div className="max-w-2xl md:max-w-4xl">
          <Eyebrow className="mb-5 text-gold-ink">{eyebrow}</Eyebrow>
          <Headline
            as="h2"
            id="services-heading"
            className="heading max-w-[16ch] md:max-w-[28ch] [&_.split-line-mask]:-mb-[0.16em] [&_.split-line-mask]:pb-[0.16em]"
            text={headline}
          />
          <p className="body-large mt-5 max-w-lg text-muted">{intro}</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Previous services"
            className="grid size-12 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-gold hover:text-ink focus-visible:bg-gold focus-visible:text-ink"
          >
            <ArrowLeft size={20} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Next services"
            className="grid size-12 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-gold hover:text-ink focus-visible:bg-gold focus-visible:text-ink"
          >
            <ArrowRight size={20} aria-hidden />
          </button>
        </div>
      </Container>

      <ul
        ref={scroller}
        role="list"
        className="mt-12 flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {featured.map((service, index) => (
          <li key={service.slug} className="shrink-0">
            <Link
              prefetch={false}
              href={`/services#${service.slug}`}
              className="group relative isolate flex h-[min(60vh,28rem)] min-h-[22rem] w-[min(24rem,80vw)] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-night p-7 text-white focus-visible:-outline-offset-4"
            >
              <Image
                src={`/images/${service.image}.webp`}
                alt=""
                fill
                sizes="(min-width: 1024px) 384px, 80vw"
                className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(4_20_19/0.88)_0%,rgb(4_20_19/0.35)_50%,transparent_75%)]"
              />
              <span className="absolute left-7 top-7 text-sm text-white/80">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="absolute right-6 top-6 grid size-10 place-items-center rounded-full bg-white/15 backdrop-blur transition-colors duration-300 group-hover:bg-gold group-hover:text-ink group-focus-visible:bg-gold group-focus-visible:text-ink">
                <ArrowUpRight size={18} aria-hidden />
              </span>
              <span className="font-heading text-[1.75rem] leading-tight">
                {service.title}
              </span>
            </Link>
          </li>
        ))}
        <li className="shrink-0">
          <Link
            prefetch={false}
            href="/services"
            className="group flex h-[min(60vh,28rem)] min-h-[22rem] w-[min(18rem,80vw)] flex-col justify-end rounded-[1.75rem] bg-ink p-7 text-white transition-colors duration-300 hover:bg-turquoise focus-visible:-outline-offset-4"
          >
            <span className="font-heading text-[1.75rem] leading-tight">
              See every service
            </span>
            <span className="mt-5 inline-flex items-center gap-2 font-medium">
              All services <ArrowRight size={18} aria-hidden />
            </span>
          </Link>
        </li>
      </ul>
    </section>
  );
}
