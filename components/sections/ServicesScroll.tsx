"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { home } from "@/content/home";
import { services } from "@/content/services";
import { gsap, useGSAP } from "@/lib/gsap";

const { eyebrow, headline, intro, link } = home.services;
const featured = services.slice(0, 5);

export function ServicesScroll() {
  const section = useRef<HTMLElement>(null);
  const pinned = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const pin = pinned.current;
      const frame = wrap.current;
      const panels = track.current;
      if (!pin || !frame || !panels) return;

      const media = gsap.matchMedia();
      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          // The page scrolls exactly as far as the cards move, so it never
          // feels like a long locked section.
          const distance = () =>
            Math.max(0, panels.scrollWidth - window.innerWidth);
          gsap.set(frame, { overflowX: "hidden" });
          gsap.to(panels, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: pin,
              pin: true,
              start: "top top",
              end: () => `+=${distance()}`,
              scrub: 0.5,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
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
      id="services"
      aria-labelledby="services-heading"
      className="bg-mist"
    >
      <div
        ref={pinned}
        className="flex flex-col justify-center gap-10 py-20 lg:min-h-screen lg:py-24"
      >
        <Container className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow className="mb-4 text-cobalt">{eyebrow}</Eyebrow>
            <Headline
              as="h2"
              id="services-heading"
              className="heading max-w-[16ch]"
              text={headline}
            />
          </div>
          <div className="md:col-span-5">
            <p className="body-large text-muted">{intro}</p>
            <ButtonLink href="/services" variant="primary" className="mt-6">
              {link}
            </ButtonLink>
          </div>
        </Container>

        <div
          ref={wrap}
          data-lenis-prevent-wheel
          className="overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul
            ref={track}
            role="list"
            className="flex w-max gap-4 pl-[max(var(--gutter),calc((100vw-86rem)/2+var(--gutter)))] pr-[var(--gutter)]"
          >
            {featured.map((service, index) => (
              <li key={service.slug}>
                <Link
                  prefetch={false}
                  href={`/services#${service.slug}`}
                  className="group relative isolate flex h-[min(62vh,29rem)] min-h-[23rem] w-[min(25rem,82vw)] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-night p-7 text-white"
                >
                  <Image
                    src={`/images/${service.image}.webp`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 400px, 82vw"
                    className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(6_10_24/0.92)_0%,rgb(6_10_24/0.55)_45%,transparent_75%)]"
                  />
                  <span className="absolute left-7 top-7 text-sm text-white/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute right-6 top-6 grid size-10 place-items-center rounded-full bg-white/15 backdrop-blur transition-colors duration-300 group-hover:bg-white group-hover:text-ink">
                    <ArrowUpRight size={18} aria-hidden />
                  </span>
                  <span className="text-2xl font-medium leading-tight">
                    {service.title}
                  </span>
                  <span className="mt-2 text-white/75">{service.short}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                prefetch={false}
                href="/services"
                className="group flex h-[min(62vh,29rem)] min-h-[23rem] w-[min(20rem,82vw)] flex-col justify-between rounded-[1.75rem] border border-line bg-white p-7 transition-colors duration-300 hover:bg-ink hover:text-white"
              >
                <span className="text-sm text-muted transition-colors group-hover:text-white/70">
                  And more
                </span>
                <span>
                  <span className="block text-2xl font-medium leading-tight">
                    Insurance, equity pay, business owners
                  </span>
                  <span className="mt-6 inline-flex items-center gap-2 font-medium">
                    All services <ArrowRight size={18} aria-hidden />
                  </span>
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
