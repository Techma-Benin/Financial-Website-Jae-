"use client";

import * as RadixAccordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { easeOut } from "@/lib/easing";
import { services, servicesHero } from "@/content/services";

export function ServiceList() {
  const [selection, setSelection] = useState({ slug: "", fromHash: false });
  const [hovered, setHovered] = useState("");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let frame = 0;
    const syncHash = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const slug = location.hash.slice(1);
        const service = services.find((item) => item.slug === slug);
        setSelection({ slug: service?.slug ?? "", fromHash: true });
        if (!service) return;
        frame = requestAnimationFrame(() => {
          document.getElementById(service.slug)?.scrollIntoView({
            block: "start",
            behavior: "instant",
          });
        });
      });
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      cancelAnimationFrame(frame);
    };
  }, []);

  const animate = !reducedMotion && !selection.fromHash;
  const activeSlug = hovered || selection.slug || services[0].slug;
  const active = services.find((item) => item.slug === activeSlug) ?? services[0];
  const activeIndex = services.indexOf(active);

  return (
    <section aria-label={servicesHero.eyebrow} className="bg-paper py-16 md:py-24">
      <Container className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <RadixAccordion.Root
          type="single"
          collapsible
          value={selection.slug}
          onValueChange={(slug) => setSelection({ slug, fromHash: false })}
          className="border-t border-line lg:col-span-7"
        >
          {services.map((service, index) => (
            <RadixAccordion.Item
              key={service.slug}
              id={service.slug}
              value={service.slug}
              className="scroll-mt-28 border-b border-line"
              onMouseEnter={() => setHovered(service.slug)}
              onMouseLeave={() => setHovered("")}
              onFocus={() => setHovered(service.slug)}
              onBlur={() => setHovered("")}
            >
              <RadixAccordion.Header asChild>
                <h2>
                  <RadixAccordion.Trigger className="accordion-trigger group flex w-full items-center gap-5 py-6 text-left transition-colors duration-300">
                    <span className="w-8 text-sm text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="grid min-w-0 flex-1 gap-1">
                      <span className="subheading transition-colors group-hover:text-turquoise">
                        {service.title}
                      </span>
                      <span className="text-base font-normal text-muted">
                        {service.short}
                      </span>
                    </span>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink/[0.06] transition-colors duration-300 group-hover:bg-gold group-focus-visible:bg-gold group-data-[state=open]:bg-gold">
                      <Plus className="accordion-icon" size={20} aria-hidden />
                    </span>
                  </RadixAccordion.Trigger>
                </h2>
              </RadixAccordion.Header>
              <AnimatePresence initial={false}>
                {selection.slug === service.slug && (
                  <RadixAccordion.Content forceMount asChild>
                    <motion.div
                      className="overflow-hidden"
                      initial={animate ? { height: 0, opacity: 0 } : false}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={animate ? { height: 0, opacity: 0 } : undefined}
                      transition={{ duration: animate ? 0.4 : 0, ease: easeOut }}
                    >
                      <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-2xl lg:hidden">
                        <Image
                          src={`/images/${service.image}.webp`}
                          alt=""
                          fill
                          sizes="100vw"
                          className="object-cover"
                        />
                      </div>
                      <dl className="grid gap-6 pb-8 pl-0 sm:grid-cols-3 sm:pl-[3.25rem]">
                        <div className="sm:col-span-3">
                          <dt className="eyebrow mb-3 text-turquoise">Covers</dt>
                          <dd>
                            <ul className="flex flex-wrap gap-2">
                              {service.covers.map((detail) => (
                                <li
                                  key={detail}
                                  className="rounded-full bg-mist px-3.5 py-1.5 text-sm"
                                >
                                  {detail}
                                </li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                        <div className="sm:col-span-1">
                          <dt className="eyebrow mb-2 text-turquoise">For</dt>
                          <dd className="text-muted">{service.forWho}</dd>
                        </div>
                        <div className="sm:col-span-2">
                          <dt className="eyebrow mb-2 text-turquoise">You get</dt>
                          <dd className="text-muted">{service.youGet}</dd>
                        </div>
                      </dl>
                    </motion.div>
                  </RadixAccordion.Content>
                )}
              </AnimatePresence>
            </RadixAccordion.Item>
          ))}
        </RadixAccordion.Root>

        <aside
          aria-hidden="true"
          className="sticky top-28 hidden lg:col-span-5 lg:block"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-night">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={active.slug}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.6, ease: easeOut }}
              >
                <Image
                  src={`/images/${active.image}.webp`}
                  alt=""
                  fill
                  sizes="40vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(4_20_19/0.9)_0%,transparent_55%)]" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white">
              <p className="text-sm text-white/70">
                {String(activeIndex + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
              </p>
              <p className="mt-2 text-3xl font-medium leading-tight">{active.title}</p>
              <p className="mt-2 max-w-xs text-white/75">{active.short}</p>
            </div>
          </div>
        </aside>
      </Container>
    </section>
  );
}
