"use client";

import * as RadixAccordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { services, servicesHero } from "@/content/services";
import styles from "./ServiceList.module.css";

export function ServiceList() {
  const [selection, setSelection] = useState({ slug: "", fromHash: false });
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

        // Wait for the linked panel to open before positioning its header.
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

  return (
    <section aria-label={servicesHero.eyebrow}>
      <Container>
        <RadixAccordion.Root
          type="single"
          collapsible
          value={selection.slug}
          onValueChange={(slug) => setSelection({ slug, fromHash: false })}
          className="border-b border-line"
        >
          {services.map((service) => (
            <RadixAccordion.Item
              key={service.slug}
              id={service.slug}
              value={service.slug}
              className={styles.item}
            >
              <RadixAccordion.Header asChild>
                <h2>
                  <RadixAccordion.Trigger
                    className={`accordion-trigger ${styles.trigger}`}
                    aria-labelledby={`${service.slug}-title`}
                    aria-describedby={`${service.slug}-summary`}
                  >
                    <span className={styles.copy}>
                      <span className="subheading" id={`${service.slug}-title`}>
                        {service.title}
                      </span>
                      <span
                        className="text-base font-normal text-muted"
                        id={`${service.slug}-summary`}
                      >
                        {service.short}
                      </span>
                    </span>
                    <span className={styles.preview}>
                      <Image
                        src={`/images/${service.image}.webp`}
                        alt=""
                        fill
                        sizes="(min-width: 1280px) 176px, 14vw"
                        className="object-cover"
                      />
                    </span>
                    <Plus
                      className="accordion-icon shrink-0 text-cobalt"
                      size={22}
                      aria-hidden
                    />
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
                      transition={{
                        duration: animate ? 0.4 : 0,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <dl className={styles.details}>
                        <div>
                          <dt>Covers</dt>
                          <dd>
                            <ul className="list-disc space-y-1 pl-5">
                              {service.covers.map((detail) => (
                                <li key={detail}>{detail}</li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                        <div>
                          <dt>For</dt>
                          <dd>{service.forWho}</dd>
                        </div>
                        <div>
                          <dt>You get</dt>
                          <dd>{service.youGet}</dd>
                        </div>
                      </dl>
                    </motion.div>
                  </RadixAccordion.Content>
                )}
              </AnimatePresence>
            </RadixAccordion.Item>
          ))}
        </RadixAccordion.Root>
      </Container>
    </section>
  );
}
