"use client";

/**
 * A · Clarté
 * Inspired by the structure of PayUp (jiro.build): a white page, one large
 * headline with 3D objects floating around it and set inside the words, one
 * interactive card in the hero, then scroll effects section by section:
 * a two-way rail of services, cards that reveal what happens behind them,
 * a pinned five-step timeline beside a sticky photo, and a navy closing band.
 * Built from scratch: our code, our content, free CC0 3D icons (3dicons.co).
 */

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { band, expertise, faq, hero, insightsCopy, legal, links, meet, process, quickLinks, services, type Insight } from "../data";
import { Accordion, Icon3D, Marquee, shortDate } from "../ui";

/* ───────────────────────────── Hero ───────────────────────────── */

const FLOAT = [
  { name: "shield", x: "3.5%", y: "46%", size: 136, r: -14, depth: 1.2 },
  { name: "calculator", x: "86%", y: "40%", size: 120, r: 12, depth: 0.9 },
  { name: "umbrella", x: "9%", y: "72%", size: 150, r: -8, depth: 1.5 },
  { name: "target", x: "81%", y: "72%", size: 124, r: 10, depth: 1.1 },
  { name: "notebook", x: "17%", y: "56%", size: 78, r: 10, depth: 0.6 },
  { name: "calendar", x: "75%", y: "57%", size: 76, r: -12, depth: 0.7 },
] as const;

function HeroCard() {
  const [active, setActive] = useState(0);
  const q = quickLinks[active];
  return (
    <div className="lab-hero-card relative mx-auto mt-14 w-full max-w-[52rem] overflow-hidden rounded-[28px] bg-white text-left shadow-[0_50px_90px_-40px_rgba(14,26,43,0.45),0_0_0_1px_rgba(14,26,43,0.06)]">
      <div className="flex items-center justify-between gap-4 bg-ink px-6 py-3.5 text-[13px] text-white/80">
        <span>{hero.note}</span>
        <span className="hidden items-center gap-1.5 sm:flex">
          <span className="size-1.5 rounded-full bg-gold" /> GH² Investments
        </span>
      </div>
      <div role="tablist" aria-label="Where to start" className="grid grid-cols-2 gap-2 p-3 md:grid-cols-4">
        {quickLinks.map((l, i) => (
          <button
            key={l.title}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`flex items-center gap-2.5 rounded-2xl px-3 py-3 text-left text-[14px] font-medium transition-colors ${
              i === active ? "bg-[#f3ead2] text-ink" : "text-ink/60 hover:bg-ink/[0.04] hover:text-ink"
            }`}
          >
            <Icon3D name={l.icon} size={34} angle="front" />
            <span className="leading-tight">{l.title}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="grid items-center gap-6 border-t border-ink/8 px-6 py-6 md:grid-cols-[1fr_auto] md:px-8 md:py-7">
        <div key={active} className="lab-fade">
          <p className="font-heading text-[clamp(1.6rem,2.6vw,2.4rem)] leading-tight text-ink">{q.line}</p>
          <Link href={q.href} className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-medium text-ink/70 hover:text-ink">
            {q.title} <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
        <ButtonLink href={links.hello} variant="primary" arrow>
          {hero.primary}
        </ButtonLink>
      </div>
      <style>{`.lab-fade{animation:labFade .5s cubic-bezier(.22,1,.36,1)}@keyframes labFade{from{opacity:0;transform:translateY(8px)}}`}</style>
    </div>
  );
}

function Hero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const title = root.current?.querySelector(".lab-title");
        if (title) {
          const split = SplitText.create(title, { type: "lines", mask: "lines" });
          gsap.from(split.lines, { yPercent: 110, duration: 1.1, ease: "site-ease-out", stagger: 0.12, delay: 0.1 });
        }
        gsap.from(".lab-hero-rise", { y: 24, opacity: 0, duration: 0.9, ease: "site-ease-out", stagger: 0.1, delay: 0.45 });
        gsap.from(".lab-hero-card", { y: 80, opacity: 0, duration: 1.2, ease: "site-ease-out", delay: 0.6 });
        // the objects pop in, then drift apart and turn as the page scrolls
        gsap.from(".lab-float", { scale: 0.4, opacity: 0, duration: 1.2, ease: "back.out(1.6)", stagger: 0.07, delay: 0.3 });
        gsap.utils.toArray<HTMLElement>(".lab-float").forEach((el) => {
          const depth = Number(el.dataset.depth ?? 1);
          const side = el.offsetLeft < window.innerWidth / 2 ? -1 : 1;
          gsap.to(el, {
            x: side * 120 * depth,
            y: -160 * depth,
            rotate: side * 25,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
          });
        });
        // the inline objects in the title keep turning gently
        gsap.to(".lab-inline", { rotate: 12, y: -4, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.6 });
        // pointer parallax
        const movers = gsap.utils.toArray<HTMLElement>(".lab-float-inner").map((el) => ({
          x: gsap.quickTo(el, "x", { duration: 0.8, ease: "power3" }),
          y: gsap.quickTo(el, "y", { duration: 0.8, ease: "power3" }),
          d: Number(el.parentElement?.dataset.depth ?? 1),
        }));
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => {
            m.x(nx * 40 * m.d);
            m.y(ny * 30 * m.d);
          });
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope: root },
  );

  const [l1, l2] = hero.lines;
  const [great1, ...rest1] = l1.split(" ");
  const [great2, ...rest2] = l2.split(" ");

  return (
    <section ref={root} className="relative overflow-hidden bg-white px-[var(--gutter)] pt-32 pb-24 text-center text-ink md:pt-40">
      {/* soft light behind the title */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[80%] bg-[radial-gradient(60%_60%_at_50%_30%,#f6efdf_0%,rgba(255,255,255,0)_70%)]" />
      {FLOAT.map((f) => (
        <div
          key={f.name}
          className="lab-float absolute hidden md:block"
          data-depth={f.depth}
          style={{ left: f.x, top: f.y, transform: `rotate(${f.r}deg)` }}
        >
          <div className="lab-float-inner">
            <Icon3D name={f.name} size={f.size} css={{ filter: "drop-shadow(0 30px 30px rgba(14,26,43,0.18))" }} />
          </div>
        </div>
      ))}

      <div className="relative mx-auto max-w-[72rem]">
        <h1 className="lab-title font-heading text-[clamp(3.1rem,9.4vw,9.6rem)] leading-[0.94] tracking-[-0.035em]">
          <span className="block">
            {great1}{" "}
            <span className="lab-inline relative -top-[0.06em] inline-block h-[0.78em] w-[0.78em] align-middle">
              <Icon3D name="sun" size={160} css={{ width: "100%", height: "100%" }} />
            </span>{" "}
            {rest1.join(" ")}
          </span>
          <span className="block">
            {great2} {rest2.join(" ")}
          </span>
        </h1>
        <p className="lab-hero-rise mx-auto mt-8 max-w-[40rem] text-[17px] leading-relaxed text-ink/70 md:text-[19px]">{hero.intro}</p>
        <div className="lab-hero-rise mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href={links.hello} variant="gold" arrow>
            {hero.primary}
          </ButtonLink>
          <ButtonLink href={links.services} variant="secondary">
            {hero.secondary}
          </ButtonLink>
        </div>
        <HeroCard />
      </div>
    </section>
  );
}

/* ─────────────────────────── Services rail ─────────────────────────── */

export function ServicesRail() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".lab-rail-title", {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "site-ease-out",
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
        // the two rails slide against each other with the scroll
        gsap.fromTo(".lab-rail-a", { xPercent: 4 }, { xPercent: -10, ease: "none", scrollTrigger: { trigger: root.current, scrub: 0.5 } });
        gsap.fromTo(".lab-rail-b", { xPercent: -10 }, { xPercent: 4, ease: "none", scrollTrigger: { trigger: root.current, scrub: 0.5 } });
      });
    },
    { scope: root },
  );
  const pill = (s: (typeof services.items)[number]) => (
    <Link
      key={s.slug}
      href={`/services#${s.slug}`}
      className="mx-2 flex items-center gap-4 rounded-full border border-ink/10 bg-white py-2.5 pr-8 pl-3 text-[clamp(1.1rem,1.6vw,1.5rem)] font-medium whitespace-nowrap text-ink shadow-[0_10px_30px_-20px_rgba(14,26,43,0.5)] transition-colors hover:bg-[#f3ead2]"
    >
      <Icon3D name={s.icon} size={58} />
      {s.title}
    </Link>
  );
  return (
    <section ref={root} className="overflow-hidden bg-[#f7f4ee] py-28 text-ink md:py-36">
      <div className="lab-rail-title mx-auto max-w-[56rem] px-[var(--gutter)] text-center">
        <h2 className="font-heading text-[clamp(2.4rem,5.4vw,5.2rem)] leading-[1] tracking-[-0.03em]">{services.headline}</h2>
        <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-ink/65">{services.intro}</p>
      </div>
      <div className="mt-16 grid gap-4">
        <div className="lab-rail-a">
          <Marquee speed={60}>{services.items.map(pill)}</Marquee>
        </div>
        <div className="lab-rail-b">
          <Marquee speed={70} reverse>
            {[...services.items].reverse().map(pill)}
          </Marquee>
        </div>
      </div>
      <div className="mt-14 text-center">
        <ButtonLink href={links.services} variant="secondary" arrow>
          {services.link}
        </ButtonLink>
      </div>
    </section>
  );
}

/* ─────────────────────────── Expertise ─────────────────────────── */

export function ExpertiseCards() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".lab-x-card", {
          y: 90,
          opacity: 0,
          rotate: (i) => (i % 2 ? 3 : -3),
          duration: 1.1,
          ease: "site-ease-out",
          stagger: 0.12,
          scrollTrigger: { trigger: ".lab-x-grid", start: "top 80%" },
        });
        gsap.utils.toArray<HTMLElement>(".lab-x-icon").forEach((el, i) => {
          gsap.fromTo(el, { rotate: i % 2 ? -14 : 14, y: 20 }, { rotate: 0, y: -10, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } });
        });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="bg-white px-[var(--gutter)] py-28 text-ink md:py-36">
      <div className="mx-auto grid max-w-[80rem] items-end gap-8 md:grid-cols-[1.2fr_1fr]">
        <h2 className="font-heading text-[clamp(2.4rem,5vw,4.8rem)] leading-[1] tracking-[-0.03em]">{expertise.headline}</h2>
        <p className="max-w-lg text-[17px] leading-relaxed text-ink/65">{expertise.intro}</p>
      </div>
      <div className="lab-x-grid mx-auto mt-16 grid max-w-[80rem] gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {expertise.cards.map((c, i) => {
          const isOpen = open === i;
          return (
            <button
              key={c.number}
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              onMouseEnter={() => setOpen(i)}
              onMouseLeave={() => setOpen(null)}
              aria-expanded={isOpen}
              className="lab-x-card group relative flex min-h-[25rem] flex-col overflow-hidden rounded-[28px] bg-[#f7f4ee] p-7 text-left"
            >
              <div className="flex items-start justify-between">
                <span className="text-[13px] font-semibold text-ink/40 tabular-nums">0{c.number}</span>
                <Icon3D name={c.icon} size={120} className="lab-x-icon -mt-2 -mr-3" css={{ filter: "drop-shadow(0 24px 22px rgba(14,26,43,0.18))" }} />
              </div>
              <div className="mt-auto">
                <h3 className="font-heading text-[1.65rem] leading-[1.1]">{c.frontTitle}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/65">{c.frontLine}</p>
              </div>
              {/* what happens behind it */}
              <div
                className={`absolute inset-x-3 bottom-3 rounded-[22px] bg-ink p-6 text-white transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                  isOpen ? "translate-y-0 opacity-100" : "translate-y-[110%] opacity-0"
                }`}
              >
                <p className="text-[13px] font-semibold text-gold">{c.backTitle}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/85">{c.backText}</p>
              </div>
              <span className={`absolute top-7 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-[12px] font-medium text-ink/60 shadow-sm transition-opacity lg:hidden ${isOpen ? "opacity-0" : ""}`}>
                {c.backTitle} +
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ─────────────────────────── How we work (pinned) ─────────────────────────── */

export function HowWeWork() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const n = process.steps.length;
        ScrollTrigger.create({
          trigger: ".lab-how-pin",
          start: "top top",
          end: `+=${n * 70}%`,
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            const i = Math.min(n - 1, Math.floor(self.progress * n));
            setStep(i);
            gsap.set(".lab-how-bar", { scaleY: self.progress });
          },
        });
      });
    },
    { scope: root },
  );
  const s = process.steps[step];
  return (
    <section ref={root} className="bg-[#f7f4ee] text-ink">
      <div className="lab-how-pin flex min-h-svh items-center px-[var(--gutter)] py-24">
        <div className="mx-auto grid w-full max-w-[80rem] items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-[clamp(2.4rem,5vw,4.8rem)] leading-[1] tracking-[-0.03em]">{process.headline}</h2>
            <ol className="relative mt-12 grid gap-6 pl-10">
              <span className="absolute top-2 bottom-2 left-[9px] w-px bg-ink/15" />
              <span className="lab-how-bar absolute top-2 bottom-2 left-[9px] w-px origin-top bg-ink max-lg:hidden" style={{ transform: "scaleY(0)" }} />
              {process.steps.map((p, i) => {
                const on = i <= step;
                return (
                  <li key={p.number} className="relative">
                    <span className={`absolute top-1.5 -left-10 size-[19px] rounded-full border-2 transition-colors duration-500 ${on ? "border-ink bg-ink" : "border-ink/25 bg-[#f7f4ee]"} max-lg:border-ink max-lg:bg-ink`} />
                    <div className={`transition-opacity duration-500 ${i === step ? "opacity-100" : "lg:opacity-35"}`}>
                      <p className="text-[13px] font-semibold text-ink/45 tabular-nums">{p.number}</p>
                      <h3 className="mt-1 font-heading text-[1.55rem] leading-tight">{p.title}</h3>
                      <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-ink/65">{p.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="relative max-lg:hidden">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]">
              <Image src="/images/consultation.webp" alt="Two people talking across a table." fill sizes="40vw" className="object-cover" />
            </div>
            {/* the floating card follows the active step */}
            <div className="absolute -bottom-8 -left-10 w-[19rem] rounded-[24px] bg-white p-5 shadow-[0_40px_70px_-30px_rgba(14,26,43,0.5)]">
              <div key={step} className="lab-fade flex items-start gap-4">
                <Icon3D name={s.icon} size={64} />
                <div>
                  <p className="text-[12px] font-semibold text-ink/45">Step {s.number}</p>
                  <p className="mt-0.5 font-heading text-[1.2rem] leading-tight">{s.title}</p>
                </div>
              </div>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ink/8">
                <div className="h-full rounded-full bg-gold transition-[width] duration-500" style={{ width: `${((step + 1) / process.steps.length) * 100}%` }} />
              </div>
            </div>
            <Icon3D name="tick" size={96} className="absolute -top-8 -right-6" css={{ filter: "drop-shadow(0 20px 20px rgba(14,26,43,0.2))" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Meet ─────────────────────────── */

export function Meet() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".lab-meet-img", { clipPath: "inset(18% 12% 18% 12% round 32px)" }, { clipPath: "inset(0% 0% 0% 0% round 32px)", ease: "none", scrollTrigger: { trigger: root.current, start: "top 85%", end: "center center", scrub: 0.6 } });
        gsap.from(".lab-meet-text > *", { y: 30, opacity: 0, duration: 0.9, stagger: 0.08, ease: "site-ease-out", scrollTrigger: { trigger: ".lab-meet-text", start: "top 80%" } });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="bg-white px-[var(--gutter)] py-28 text-ink md:py-36">
      <div className="mx-auto grid max-w-[80rem] items-center gap-12 md:grid-cols-2">
        <div className="lab-meet-img relative aspect-[4/5] overflow-hidden rounded-[32px]">
          <Image src={meet.image} alt={meet.imageAlt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover object-[55%_50%]" />
        </div>
        <div className="lab-meet-text">
          <h2 className="font-heading text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[1] tracking-[-0.03em]">{meet.headline}</h2>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink/65">{meet.intro}</p>
          <blockquote className="mt-8 font-heading text-[clamp(1.5rem,2.4vw,2.1rem)] leading-snug">{meet.quote}</blockquote>
          <div className="mt-9 grid grid-cols-3 gap-3">
            {meet.pillars.map((p) => (
              <div key={p.title} className="rounded-2xl bg-[#f7f4ee] p-4">
                <p className="font-semibold">{p.title}</p>
                <p className="mt-1 text-[14px] text-ink/60">{p.text}</p>
              </div>
            ))}
          </div>
          <ButtonLink href={links.about} variant="secondary" arrow className="mt-9">
            {meet.link}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Insights ─────────────────────────── */

export function Insights({ insights }: { insights: Insight[] }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".lab-post", { y: 60, opacity: 0, duration: 1, stagger: 0.12, ease: "site-ease-out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="bg-[#f7f4ee] px-[var(--gutter)] py-28 text-ink md:py-36">
      <div className="mx-auto max-w-[80rem]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-heading text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[1] tracking-[-0.03em]">{insightsCopy.headline}</h2>
            <p className="mt-4 max-w-lg text-[17px] text-ink/65">{insightsCopy.intro}</p>
          </div>
          <ButtonLink href={links.insights} variant="secondary" arrow>
            {insightsCopy.link}
          </ButtonLink>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {insights.map((a) => (
            <Link key={a.slug} href={`/insights/${a.slug}`} className="lab-post group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
                <Image src={a.image} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-5 text-[13px] font-medium text-ink/45">
                {a.category} · {shortDate(a.date)}
              </p>
              <h3 className="mt-2 font-heading text-[1.45rem] leading-snug group-hover:underline">{a.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── FAQ + band ─────────────────────────── */

export function Faq() {
  return (
    <section className="bg-white px-[var(--gutter)] py-28 text-ink md:py-36">
      <div className="mx-auto grid max-w-[80rem] gap-12 md:grid-cols-[1fr_1.4fr]">
        <div>
          <Icon3D name="chat" size={120} css={{ filter: "drop-shadow(0 24px 22px rgba(14,26,43,0.18))" }} />
          <h2 className="mt-6 font-heading text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[1] tracking-[-0.03em]">{faq.headline}</h2>
        </div>
        <Accordion items={faq.items} />
      </div>
    </section>
  );
}

export function Band() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".lab-band", { scale: 0.92, borderRadius: 64 }, { scale: 1, borderRadius: 36, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 30%", scrub: 0.6 } });
        gsap.utils.toArray<HTMLElement>(".lab-band-icon").forEach((el, i) => {
          gsap.fromTo(el, { y: 80, rotate: i % 2 ? 20 : -20 }, { y: -40, rotate: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 } });
        });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="bg-white px-3 pb-16 sm:px-5">
      <div className="lab-band relative overflow-hidden rounded-[36px] bg-ink px-[var(--gutter)] py-24 text-center text-white md:py-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_50%_0%,rgba(216,182,106,0.22),transparent_70%)]" />
        <Icon3D name="mail" size={130} className="lab-band-icon absolute top-10 left-[8%] max-md:hidden" />
        <Icon3D name="calendar" size={110} className="lab-band-icon absolute right-[9%] bottom-12 max-md:hidden" />
        <h2 className="relative mx-auto max-w-[18ch] font-heading text-[clamp(2.4rem,5vw,4.8rem)] leading-[1.02] tracking-[-0.03em]">{band.headline}</h2>
        <p className="relative mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-white/75">{band.text}</p>
        <div className="relative mt-9 flex justify-center">
          <ButtonLink href={links.hello} variant="gold" arrow>
            {band.button}
          </ButtonLink>
        </div>
        <p className="relative mx-auto mt-10 max-w-lg text-[13px] text-white/50">{legal}</p>
      </div>
    </section>
  );
}

export default function Clarte({ insights }: { insights: Insight[] }) {
  return (
    <div className="bg-white">
      <Hero />
      <ServicesRail />
      <ExpertiseCards />
      <HowWeWork />
      <Meet />
      <Insights insights={insights} />
      <Faq />
      <Band />
    </div>
  );
}
