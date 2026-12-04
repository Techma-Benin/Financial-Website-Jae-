"use client";

/**
 * D · Cinétique
 * Inspired by the kinetic portfolios Kinetix and Jake (jiro.build): very large
 * condensed capitals with a small video set inside the headline, a gold line
 * that draws itself down the page as you scroll, a tilted band of words, a
 * statement with sticker labels, services that slide in from alternating
 * sides, numbered steps, and a closing "split title" where a video grows
 * between two words until it fills the screen.
 * Font: Anton (Google Fonts, SIL OFL), loaded only for this version.
 */

import { Anton } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { band, expertise, faq, hero, legal, links, meet, process, quickLinks, services, type Insight } from "../data";
import { Accordion, Icon3D, Marquee } from "../ui";

const anton = Anton({ subsets: ["latin"], weight: "400", display: "swap" });
const D = `${anton.className} uppercase leading-[0.86] tracking-[-0.01em]`;
const VIDEO = "/hero-lab/couple-walk.mp4";
const POSTER = "/hero-lab/couple-walk-poster.webp";

/* ───────────────────────────── The drawn line ───────────────────────────── */

function DrawnLine() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const path = document.querySelector<SVGPathElement>(".ki-line path");
      if (!path) return;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".ki-page", start: "top top", end: "bottom bottom", scrub: 0.8 } });
    });
  });
  return (
    <svg className="ki-line pointer-events-none absolute inset-0 z-0 h-full w-full" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M 2 4 C 30 10, 70 2, 96 14 S 60 60, 12 90 S 10 170, 80 200 S 98 290, 40 330 S 4 420, 60 470 S 96 560, 30 620 S 6 720, 70 760 S 98 860, 50 900 S 20 960, 96 996"
        fill="none"
        stroke="#c9a24f"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/* ───────────────────────────── Hero ───────────────────────────── */

function Hero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".ki-word", { yPercent: 120, rotate: 4, duration: 1.1, ease: "site-ease-out", stagger: 0.08, delay: 0.1 });
        gsap.from(".ki-pill", { scaleX: 0, duration: 1.2, ease: "expo.out", delay: 0.6, transformOrigin: "left center" });
        gsap.from(".ki-hero-rise", { y: 20, opacity: 0, duration: 0.9, stagger: 0.08, ease: "site-ease-out", delay: 0.7 });
        gsap.to(".ki-hero-title", { yPercent: -18, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      });
    },
    { scope: root },
  );
  const [l1, l2] = hero.lines;
  const w = (s: string) => s.split(" ");
  return (
    <section ref={root} className="relative z-10 flex min-h-svh flex-col justify-between px-[var(--gutter)] pt-32 pb-10 text-ink md:pt-36">
      <div className="ki-hero-rise flex items-center justify-between text-[12px] font-semibold tracking-[0.18em] uppercase">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-[#c9a24f]" /> {hero.note}
        </span>
        <span className="hidden md:block">GH² Investments</span>
      </div>
      <h1 className={`ki-hero-title ${D} mt-10 text-[clamp(3.6rem,11.2vw,12rem)]`}>
        <span className="block overflow-hidden pb-[0.04em]">
          <span className="ki-word inline-block">{w(l1)[0]}</span>{" "}
          {/* the video pill, set in the line like a word */}
          <span className="ki-pill relative mx-[0.06em] inline-block h-[0.72em] w-[1.6em] overflow-hidden rounded-full align-[-0.02em]">
            <video src={VIDEO} poster={POSTER} autoPlay muted loop playsInline aria-hidden="true" className="h-full w-full object-cover" />
          </span>{" "}
          <span className="ki-word inline-block">{w(l1).slice(1).join(" ")}</span>
        </span>
        <span className="block overflow-hidden text-[#1d3a63]">
          {w(l2).map((x) => (
            <span key={x} className="ki-word mr-[0.18em] inline-block">
              {x}
            </span>
          ))}
        </span>
      </h1>
      <div className="mt-10 grid items-end gap-8 md:grid-cols-[1fr_auto]">
        <p className="ki-hero-rise max-w-md text-[16.5px] leading-relaxed text-ink/70">{hero.intro}</p>
        <div className="ki-hero-rise flex flex-wrap gap-3">
          <ButtonLink href={links.hello} variant="primary" arrow>
            {hero.primary}
          </ButtonLink>
          <ButtonLink href={links.services} variant="secondary">
            {hero.secondary}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Tilted band ─────────────────────────── */

function TiltBand() {
  return (
    <div className="relative z-10 -my-2 -rotate-2 bg-ink py-4 text-[#e9d9b4]">
      <Marquee speed={35}>
        {quickLinks.map((q) => (
          <span key={q.title} className={`${D} flex items-center gap-6 px-6 text-[clamp(1.6rem,3vw,2.6rem)]`}>
            {q.title} <span className="text-[#c9a24f]">✦</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}

/* ─────────────────────────── Statement with stickers ─────────────────────────── */

function Statement() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(".ki-st", { type: "words" });
        gsap.fromTo(split.words, { opacity: 0.15 }, { opacity: 1, stagger: 0.04, ease: "none", scrollTrigger: { trigger: ".ki-st", start: "top 80%", end: "bottom 50%", scrub: true } });
        gsap.from(".ki-sticker", { scale: 0, rotate: 0, duration: 0.8, ease: "back.out(2)", stagger: 0.15, scrollTrigger: { trigger: ".ki-st", start: "top 60%" } });
      });
    },
    { scope: root },
  );
  const tilt = ["-rotate-6", "rotate-3", "-rotate-2", "rotate-6"];
  const place = ["-top-14 left-[4%]", "top-[18%] -right-6", "bottom-[10%] -left-10", "-bottom-14 right-[10%]"];
  return (
    <section ref={root} className="relative z-10 px-[var(--gutter)] py-32 md:py-44">
      <div className="relative mx-auto max-w-[70rem] text-center">
        <p className={`ki-st ${D} mx-auto max-w-[58rem] text-[clamp(2.6rem,5.2vw,5rem)] leading-[0.98] text-ink`}>{expertise.intro}</p>
        {quickLinks.map((q, i) => (
          <span
            key={q.title}
            className={`ki-sticker absolute hidden rounded-full px-4 py-2 text-[14px] font-semibold shadow-lg md:inline-block ${tilt[i]} ${place[i]} ${i % 2 ? "bg-[#c9a24f] text-ink" : "bg-ink text-white"}`}
          >
            {q.line}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────── Services: zigzag ─────────────────────────── */

function Services() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".ki-svc").forEach((el, i) => {
          gsap.from(el, { xPercent: i % 2 ? 30 : -30, opacity: 0, ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 55%", scrub: 0.6 } });
        });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="relative z-10 px-[var(--gutter)] py-24 md:py-32">
      <div className="mx-auto max-w-[84rem]">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
          <h2 className={`${D} text-[clamp(3rem,7vw,7rem)] text-ink`}>{services.headline}</h2>
          <p className="self-end text-[17px] leading-relaxed text-ink/60 md:max-w-md md:justify-self-end">{services.intro}</p>
        </div>
        <ul className="mt-20 grid gap-14">
          {services.items.map((s, i) => (
            <li key={s.slug} className={`ki-svc flex ${i % 2 ? "md:justify-end" : ""}`}>
              <Link href={`/services#${s.slug}`} className={`group grid max-w-[42rem] items-center gap-5 sm:grid-cols-[auto_1fr] ${i % 2 ? "md:text-right" : ""}`}>
                <div className={`relative h-28 w-40 overflow-hidden rounded-2xl ${i % 2 ? "md:order-2" : ""}`}>
                  <Image src={s.image} alt="" fill sizes="10rem" className="object-cover grayscale transition duration-500 group-hover:scale-110 group-hover:grayscale-0" />
                </div>
                <div>
                  <h3 className={`${D} text-[clamp(2.4rem,4.6vw,4.4rem)] text-[#1d3a63] transition-colors group-hover:text-[#c9a24f]`}>{s.title}</h3>
                  <p className="mt-2 text-[15.5px] text-ink/60">{s.short}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─────────────────────────── Expertise on navy ─────────────────────────── */

function Expertise() {
  const [front, behind] = expertise.headline.split(/(?<=\.)\s+/);
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="relative z-10 bg-ink px-[var(--gutter)] py-28 text-white md:py-36">
      <h2 className={`${D} text-[clamp(3rem,7vw,7rem)]`}>
        {front}
        <br />
        <span className="text-[#c9a24f]">{behind}</span>
      </h2>
      <div className="mt-16 grid gap-4 md:grid-cols-4">
        {expertise.cards.map((c, i) => {
          const isOpen = open === i;
          return (
            <button
              key={c.number}
              type="button"
              aria-expanded={isOpen}
              onMouseEnter={() => setOpen(i)}
              onMouseLeave={() => setOpen(null)}
              onClick={() => setOpen(isOpen ? null : i)}
              className={`relative flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-[22px] border p-6 text-left transition-colors duration-500 ${isOpen ? "border-[#c9a24f] bg-[#c9a24f] text-ink" : "border-white/15 bg-white/[0.04]"}`}
            >
              <span className={`${D} text-[4.5rem] ${isOpen ? "text-ink/25" : "text-white/15"}`}>0{c.number}</span>
              <div>
                <h3 className="text-[1.35rem] leading-tight font-semibold">{c.frontTitle}</h3>
                <p className={`mt-2 text-[15px] leading-relaxed ${isOpen ? "text-ink/80" : "text-white/60"}`}>{isOpen ? c.backText : c.frontLine}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ─────────────────────────── Process: numbered tiles ─────────────────────────── */

function Process() {
  const [active, setActive] = useState(0);
  const s = process.steps[active];
  return (
    <section className="relative z-10 px-[var(--gutter)] py-28 md:py-36">
      <div className="mx-auto max-w-[84rem]">
        <h2 className={`${D} text-[clamp(3rem,7vw,7rem)] text-ink`}>{process.headline}</h2>
        <div className="mt-14 grid grid-cols-5 gap-2 md:gap-4">
          {process.steps.map((p, i) => (
            <button
              key={p.number}
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className={`${D} rounded-2xl py-5 text-[clamp(2rem,5vw,4.6rem)] transition-colors ${i === active ? "bg-ink text-[#c9a24f]" : "bg-[#f3efe6] text-ink/30 hover:text-ink"}`}
            >
              {p.number}
            </button>
          ))}
        </div>
        <div key={active} className="ki-step mt-8 grid gap-4 rounded-[22px] border border-ink/10 p-7 md:grid-cols-[auto_1fr] md:items-center md:p-9">
          <Icon3D name={s.icon} size={88} />
          <div>
            <h3 className="text-[1.6rem] font-semibold tracking-[-0.02em]">{s.title}</h3>
            <p className="mt-2 max-w-2xl text-[16px] text-ink/60">{s.text}</p>
          </div>
        </div>
        <style>{`.ki-step{animation:kiStep .5s cubic-bezier(.22,1,.36,1)}@keyframes kiStep{from{opacity:0;transform:translateY(10px)}}`}</style>
      </div>
    </section>
  );
}

/* ─────────────────────────── Split title + growing video ─────────────────────────── */

function SplitReel() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "+=140%", pin: ".ki-reel-pin", scrub: 0.6 } });
        tl.to(".ki-reel-l", { xPercent: -120, ease: "none" }, 0)
          .to(".ki-reel-r", { xPercent: 120, ease: "none" }, 0)
          .fromTo(".ki-reel-v", { width: "22vw", height: "26vh", borderRadius: 24 }, { width: "100vw", height: "100svh", borderRadius: 0, ease: "none" }, 0)
          .fromTo(".ki-reel-copy", { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: "none" }, 0.65);
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="relative z-10 bg-ink text-white">
      <div className="ki-reel-pin relative h-svh overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center gap-[24vw] max-md:gap-[42vw]">
          <span className={`ki-reel-l ${D} relative z-10 text-[clamp(3.4rem,11vw,11rem)]`}>{hero.lines[0].split(" ")[0]}</span>
          <span className={`ki-reel-r ${D} relative z-10 text-[clamp(3.4rem,11vw,11rem)] text-[#c9a24f]`}>{hero.lines[1].split(" ")[1]?.replace(".", "")}</span>
        </div>
        <div className="ki-reel-v absolute top-1/2 left-1/2 h-[26vh] w-[22vw] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[24px] max-md:w-[40vw]">
          <video src={VIDEO} poster={POSTER} autoPlay muted loop playsInline aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[rgb(10_18_30/0.45)]" />
        </div>
        <div className="ki-reel-copy absolute inset-x-0 bottom-0 z-20 p-[var(--gutter)] pb-16 opacity-0">
          <h2 className={`${D} max-w-[14ch] text-[clamp(2.6rem,6vw,6rem)]`}>{band.headline}</h2>
          <p className="mt-5 max-w-lg text-[16px] text-white/80">{band.text}</p>
          <ButtonLink href={links.hello} variant="gold" arrow className="mt-7">
            {band.button}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Meet + FAQ ─────────────────────────── */

function MeetFaq({ insights }: { insights: Insight[] }) {
  return (
    <section className="relative z-10 px-[var(--gutter)] py-28 md:py-36">
      <div className="mx-auto grid max-w-[84rem] items-center gap-12 md:grid-cols-2">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
            <Image src={meet.image} alt={meet.imageAlt} fill sizes="45vw" className="object-cover" />
          </div>
          <span className="absolute -top-4 -right-4 rotate-6 rounded-full bg-[#c9a24f] px-4 py-2 text-[14px] font-semibold text-ink shadow-lg">{meet.pillars.map((p) => p.title).join(" · ")}</span>
        </div>
        <div>
          <h2 className={`${D} text-[clamp(3rem,6vw,6rem)] text-ink`}>{meet.headline}</h2>
          <p className="mt-6 text-[17px] leading-relaxed text-ink/65">{meet.intro}</p>
          <p className="mt-6 text-[1.4rem] font-semibold text-[#1d3a63]">{meet.quote}</p>
          <ButtonLink href={links.about} variant="secondary" arrow className="mt-8">
            {meet.link}
          </ButtonLink>
        </div>
      </div>
      <div className="mx-auto mt-28 grid max-w-[84rem] gap-12 md:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className={`${D} text-[clamp(3rem,6vw,6rem)] text-ink`}>{faq.headline}</h2>
          <ul className="mt-10 grid gap-3">
            {insights.map((a) => (
              <li key={a.slug}>
                <Link href={`/insights/${a.slug}`} className="group flex items-center justify-between gap-4 border-b border-ink/12 pb-3 text-[15.5px] font-medium">
                  {a.title}
                  <ArrowUpRight size={18} className="shrink-0 text-ink/35 group-hover:text-ink" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Accordion items={faq.items} />
      </div>
      <p className="mx-auto mt-20 max-w-[84rem] text-[12.5px] text-ink/45">{legal}</p>
    </section>
  );
}

export default function Cinetique({ insights }: { insights: Insight[] }) {
  return (
    <div className="ki-page relative overflow-hidden bg-[#fbf9f4]">
      <DrawnLine />
      <Hero />
      <TiltBand />
      <Statement />
      <Services />
      <Expertise />
      <Process />
      <MeetFaq insights={insights} />
      <SplitReel />
    </div>
  );
}
