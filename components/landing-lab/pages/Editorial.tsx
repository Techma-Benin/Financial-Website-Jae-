"use client";

/**
 * B · Éditorial
 * Inspired by the calm, photo-led structure of Mossvine (jiro.build): a warm
 * cream page, a full-height rounded photo hero with the title set low on the
 * left and the call to action on the right, frosted cards laid over a second
 * photo, a horizontal rail of photo cards driven by the scroll, a large photo
 * with a navy card of values, and a closing photo band. Large, quiet type;
 * motion stays slow (clip reveals, scale, scroll-linked rails).
 * Photos are placeholders the client can replace.
 */

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { band, expertise, faq, hero, insightsCopy, legal, links, meet, process, quickLinks, services, type Insight } from "../data";
import { Accordion, Icon3D, shortDate } from "../ui";

const CREAM = "#f5efe4";

function Reveal() {
  // shared fade-up for any [data-up] element in the page
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".ed-page [data-up]").forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "site-ease-out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.utils.toArray<HTMLElement>(".ed-page [data-lines]").forEach((el) => {
        const split = SplitText.create(el, { type: "lines", mask: "lines" });
        gsap.from(split.lines, { yPercent: 105, duration: 1.1, ease: "site-ease-out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 85%" } });
      });
    });
  });
  return null;
}

/* ───────────────────────────── Hero ───────────────────────────── */

function Hero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".ed-hero-frame", { clipPath: "inset(6% 6% 6% 6% round 40px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.6, ease: "site-ease-out" });
        gsap.fromTo(".ed-hero-img", { scale: 1.18 }, { scale: 1, duration: 2.2, ease: "site-ease-out" });
        const split = SplitText.create(".ed-hero-title", { type: "lines", mask: "lines" });
        gsap.from(split.lines, { yPercent: 110, duration: 1.2, ease: "site-ease-out", stagger: 0.1, delay: 0.5 });
        gsap.from(".ed-hero-side > *", { y: 24, opacity: 0, duration: 1, stagger: 0.1, ease: "site-ease-out", delay: 0.8 });
        // on scroll the photo settles and the frame closes in a little
        gsap.to(".ed-hero-img", { yPercent: 12, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".ed-hero-frame", { scale: 0.94, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="px-3 pt-3 sm:px-4 sm:pt-4" style={{ background: CREAM }}>
      <div className="ed-hero-frame relative h-[calc(100svh-1.5rem)] min-h-[40rem] overflow-hidden rounded-[28px]">
        <Image src="/hero-lab/couple-balcony.webp" alt="An older couple standing close on a balcony in early morning light." fill priority sizes="100vw" className="ed-hero-img object-cover object-[62%_40%]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(10_18_30/0.72)_0%,rgb(10_18_30/0.15)_50%,rgb(10_18_30/0.25)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 grid items-end gap-8 p-6 text-white sm:p-10 md:grid-cols-[1.7fr_1fr] md:p-14">
          <h1 className="ed-hero-title font-heading text-[clamp(2.8rem,6.2vw,6.6rem)] leading-[0.96] tracking-[-0.035em]">
            {hero.lines[0]}
            <br />
            {hero.lines[1]}
          </h1>
          <div className="ed-hero-side md:pb-3">
            <ButtonLink href={links.hello} variant="gold" arrow>
              {hero.primary}
            </ButtonLink>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-white/85">{hero.intro}</p>
            <p className="mt-4 text-[13px] text-white/60">{hero.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── Intro statement + quick links on photo ─────────────────────── */

function Statement() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // the words of the statement darken one by one as it scrolls past
        const split = SplitText.create(".ed-statement", { type: "words" });
        gsap.fromTo(split.words, { opacity: 0.18 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: ".ed-statement", start: "top 80%", end: "bottom 45%", scrub: true } });
        gsap.from(".ed-ql", { y: 50, opacity: 0, duration: 1, stagger: 0.1, ease: "site-ease-out", scrollTrigger: { trigger: ".ed-ql-grid", start: "top 85%" } });
        gsap.fromTo(".ed-ql-img", { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".ed-ql-frame", start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="px-[var(--gutter)] py-28 text-ink md:py-36" style={{ background: CREAM }}>
      <p className="ed-statement mx-auto max-w-[62rem] font-heading text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1.15] tracking-[-0.02em]">{expertise.intro}</p>
      <div className="ed-ql-frame relative mx-auto mt-20 max-w-[90rem] overflow-hidden rounded-[28px]">
        <div className="relative aspect-[16/9] min-h-[34rem] w-full max-md:aspect-auto max-md:min-h-[46rem]">
          <Image src="/hero-lab/horizon.webp" alt="A calm sea under a golden sky at first light." fill sizes="100vw" className="ed-ql-img object-cover" />
          <div className="absolute inset-0 bg-[rgb(10_18_30/0.25)]" />
        </div>
        <div className="ed-ql-grid absolute inset-0 grid content-center gap-4 p-5 sm:p-10 md:grid-cols-2 md:px-[12%] lg:grid-cols-4 lg:px-[8%]">
          {quickLinks.map((q) => (
            <Link key={q.title} href={q.href} className="ed-ql group flex min-h-40 flex-col justify-between rounded-[22px] border border-white/40 bg-white/80 p-5 text-ink backdrop-blur-md transition-colors hover:bg-white">
              <div className="flex items-center justify-between">
                <Icon3D name={q.icon} size={44} angle="front" />
                <ArrowUpRight size={18} className="opacity-40 transition-opacity group-hover:opacity-100" aria-hidden />
              </div>
              <div>
                <p className="font-heading text-[1.35rem] leading-tight">{q.line}</p>
                <p className="mt-1.5 text-[13px] font-medium text-ink/55">{q.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Services rail ─────────────────────────── */

function ServicesRail() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const track = root.current?.querySelector<HTMLElement>(".ed-track");
        if (!track) return;
        const distance = () => track.scrollWidth - window.innerWidth + 80;
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: { trigger: ".ed-rail-pin", start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
        });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="bg-white text-ink">
      <div className="ed-rail-pin flex min-h-svh flex-col justify-center overflow-hidden py-24">
        <div className="grid gap-6 px-[var(--gutter)] md:grid-cols-[1.3fr_1fr] md:items-end">
          <h2 data-lines className="font-heading text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.04] tracking-[-0.03em]">
            {services.headline}
          </h2>
          <p data-up className="max-w-md text-[17px] leading-relaxed text-ink/65">
            {services.intro}
          </p>
        </div>
        <div className="ed-track mt-14 flex gap-5 px-[var(--gutter)] max-md:overflow-x-auto max-md:pb-4">
          {services.items.map((s, i) => (
            <Link key={s.slug} href={`/services#${s.slug}`} className="group relative h-[28rem] w-[19rem] shrink-0 overflow-hidden rounded-[24px] md:w-[23rem]">
              <Image src={s.image} alt="" fill sizes="25rem" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(10_18_30/0.85)_0%,rgb(10_18_30/0.1)_55%)]" />
              <span className="absolute top-5 left-5 rounded-full bg-white/85 px-3 py-1 text-[12px] font-medium tabular-nums backdrop-blur">0{i + 1}</span>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="font-heading text-[1.65rem] leading-tight">{s.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-white/80">{s.short}</p>
              </div>
            </Link>
          ))}
          <Link href={links.services} className="grid h-[28rem] w-[16rem] shrink-0 place-items-center rounded-[24px] border border-ink/15 text-center transition-colors hover:bg-[#f5efe4]">
            <span className="flex items-center gap-2 font-medium">
              {services.link} <ArrowRight size={18} aria-hidden />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Expertise ─────────────────────────── */

function Expertise() {
  const [open, setOpen] = useState(0);
  return (
    <section className="px-[var(--gutter)] py-28 text-ink md:py-36" style={{ background: CREAM }}>
      <div className="mx-auto grid max-w-[80rem] gap-14 md:grid-cols-[1fr_1.25fr]">
        <div className="md:sticky md:top-28 md:self-start">
          <h2 data-lines className="font-heading text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.04] tracking-[-0.03em]">
            {expertise.headline}
          </h2>
          <ButtonLink href={links.services} variant="secondary" arrow className="mt-8">
            {hero.secondary}
          </ButtonLink>
        </div>
        <div className="grid gap-4">
          {expertise.cards.map((c, i) => {
            const isOpen = open === i;
            return (
              <button
                key={c.number}
                data-up
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(i)}
                className={`rounded-[24px] p-7 text-left transition-colors duration-500 ${isOpen ? "bg-ink text-white" : "bg-white text-ink hover:bg-white/70"}`}
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="font-heading text-[1.7rem] leading-tight">{c.frontTitle}</h3>
                    <p className={`mt-2 text-[15.5px] leading-relaxed ${isOpen ? "text-white/75" : "text-ink/60"}`}>{c.frontLine}</p>
                  </div>
                  <span className={`text-[13px] font-semibold tabular-nums ${isOpen ? "text-gold" : "text-ink/35"}`}>0{c.number}</span>
                </div>
                <div className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)]" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden">
                    <div className="mt-6 border-t border-white/15 pt-5">
                      <p className="text-[13px] font-semibold text-gold">{c.backTitle}</p>
                      <p className="mt-2 text-[15.5px] leading-relaxed text-white/85">{c.backText}</p>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Values on a photo ─────────────────────────── */

function Values() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".ed-v-img", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.from(".ed-v-card", { y: 120, opacity: 0, duration: 1.2, ease: "site-ease-out", scrollTrigger: { trigger: root.current, start: "top 65%" } });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="bg-white px-3 py-3 sm:px-4">
      <div className="relative overflow-hidden rounded-[28px]">
        <div className="relative min-h-[46rem] w-full overflow-hidden md:min-h-[52rem]">
          <Image src={meet.image} alt={meet.imageAlt} fill sizes="100vw" className="ed-v-img scale-[1.18] object-cover object-[30%_50%]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_30%,rgb(10_18_30/0.35)_100%)]" />
        </div>
        <div className="ed-v-card absolute inset-x-4 bottom-4 rounded-[24px] bg-ink p-7 text-white sm:inset-x-auto sm:right-8 sm:bottom-8 sm:w-[30rem] md:right-12 md:bottom-12 md:p-10">
          <h2 className="font-heading text-[clamp(1.9rem,2.8vw,2.6rem)] leading-[1.08]">{meet.headline}</h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-white/75">{meet.intro}</p>
          <ul className="mt-6 divide-y divide-white/15 border-y border-white/15">
            {meet.pillars.map((p) => (
              <li key={p.title} className="flex items-baseline justify-between gap-4 py-3.5">
                <span className="font-heading text-[1.3rem]">{p.title}</span>
                <span className="text-[14px] text-white/60">{p.text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-heading text-[1.3rem] text-gold-light">{meet.quote}</p>
          <Link href={links.about} className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-white hover:underline">
            {meet.link} <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Process ─────────────────────────── */

function Process() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".ed-line", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".ed-steps", start: "top 75%", end: "bottom 55%", scrub: true } });
        gsap.from(".ed-step", { y: 40, opacity: 0, stagger: 0.12, duration: 0.9, ease: "site-ease-out", scrollTrigger: { trigger: ".ed-steps", start: "top 75%" } });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="bg-white px-[var(--gutter)] py-28 text-ink md:py-36">
      <div className="mx-auto max-w-[80rem]">
        <h2 data-lines className="max-w-[16ch] font-heading text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.04] tracking-[-0.03em]">
          {process.headline}
        </h2>
        <div className="ed-steps relative mt-16">
          <div className="absolute top-[15px] right-0 left-0 hidden h-px bg-ink/12 md:block" />
          <div className="ed-line absolute top-[15px] right-0 left-0 hidden h-px origin-left bg-ink md:block" />
          <ol className="grid gap-10 md:grid-cols-5 md:gap-6">
            {process.steps.map((s) => (
              <li key={s.number} className="ed-step relative">
                <span className="relative grid size-[31px] place-items-center rounded-full bg-ink text-[12px] font-semibold text-white tabular-nums">{s.number}</span>
                <h3 className="mt-6 font-heading text-[1.35rem] leading-tight">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/60">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Insights + FAQ ─────────────────────────── */

function Insights({ insights }: { insights: Insight[] }) {
  return (
    <section className="px-[var(--gutter)] py-28 text-ink md:py-36" style={{ background: CREAM }}>
      <div className="mx-auto max-w-[80rem]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 data-lines className="font-heading text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.04] tracking-[-0.03em]">
            {insightsCopy.headline}
          </h2>
          <ButtonLink href={links.insights} variant="secondary" arrow>
            {insightsCopy.link}
          </ButtonLink>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {insights.map((a) => (
            <Link key={a.slug} data-up href={`/insights/${a.slug}`} className="group block rounded-[24px] bg-white p-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px]">
                <Image src={a.image} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-3 pt-5">
                <p className="text-[12px] font-semibold tracking-wide text-ink/45 uppercase">{a.category}</p>
                <h3 className="mt-2 font-heading text-[1.35rem] leading-snug">{a.title}</h3>
                <p className="mt-3 text-[13px] text-ink/45">{shortDate(a.date)}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-28 grid gap-12 md:grid-cols-[1fr_1.4fr]">
          <h2 data-lines className="font-heading text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.04] tracking-[-0.03em]">
            {faq.headline}
          </h2>
          <Accordion items={faq.items} />
        </div>
      </div>
    </section>
  );
}

function Band() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".ed-band-img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true } });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="px-3 pt-3 pb-16 sm:px-4" style={{ background: CREAM }}>
      <div className="relative overflow-hidden rounded-[28px]">
        <div className="relative min-h-[36rem] w-full">
          <Image src="/hero-lab/family-deck.webp" alt="Grandparents laughing with their granddaughter on a wooden deck." fill sizes="100vw" className="ed-band-img object-cover" />
          <div className="absolute inset-0 bg-[rgb(10_18_30/0.55)]" />
        </div>
        <div className="absolute inset-0 grid place-items-center px-6 text-center text-white">
          <div>
            <h2 data-lines className="mx-auto max-w-[18ch] font-heading text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[1.04] tracking-[-0.03em]">
              {band.headline}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[16.5px] leading-relaxed text-white/80">{band.text}</p>
            <ButtonLink href={links.hello} variant="gold" arrow className="mt-8">
              {band.button}
            </ButtonLink>
            <p className="mx-auto mt-8 max-w-md text-[12.5px] text-white/55">{legal}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Editorial({ insights }: { insights: Insight[] }) {
  return (
    <div className="ed-page" style={{ background: CREAM }}>
      <Reveal />
      <Hero />
      <Statement />
      <ServicesRail />
      <Expertise />
      <Values />
      <Process />
      <Insights insights={insights} />
      <Band />
    </div>
  );
}
