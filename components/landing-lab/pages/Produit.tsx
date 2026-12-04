"use client";

/**
 * C · Produit
 * Inspired by product landing pages such as SaaSHub and Nexora (jiro.build):
 * a bright sky-tinted hero where the four quick links hang from a line like
 * cards on a string and sway, then a statement whose words light up with the
 * scroll (with small 3D icons set in the sentence), a "front / behind" pair of
 * cards, a numbered process that plays itself, a bento grid of services with
 * colour 3D icons, and a dark closing band with a giant wordmark.
 * Type: the site's sans (Outfit) set large and tight, for a crisper feel.
 */

import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { band, expertise, faq, hero, legal, links, meet, process, quickLinks, services, type Insight } from "../data";
import { Accordion, Icon3D, shortDate } from "../ui";

const H = "font-sans font-semibold tracking-[-0.045em]";

/* ───────────────────────────── Hero: cards on a string ───────────────────────────── */

function Hero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(".pr-title", { type: "words", mask: "words" });
        gsap.from(split.words, { yPercent: 110, duration: 1, ease: "site-ease-out", stagger: 0.06, delay: 0.1 });
        gsap.from(".pr-hero-rise", { y: 20, opacity: 0, duration: 0.9, ease: "site-ease-out", stagger: 0.1, delay: 0.4 });
        // the cards drop onto the line one after another, then keep swaying
        gsap.from(".pr-hang", { y: -260, rotate: (i) => (i % 2 ? 18 : -18), opacity: 0, duration: 1.4, ease: "elastic.out(1, 0.45)", stagger: 0.12, delay: 0.6 });
        gsap.from(".pr-rope", { strokeDashoffset: 2000, duration: 1.4, ease: "site-ease-out", delay: 0.3 });
      });
    },
    { scope: root },
  );
  return (
    <section
      ref={root}
      className="relative overflow-hidden px-[var(--gutter)] pt-36 pb-10 text-center text-ink md:pt-44"
      style={{ background: "linear-gradient(180deg,#e9f1fb 0%,#f6f3ec 55%,#fbf9f4 100%)" }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(14,26,43,0.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(180deg,#000,transparent_75%)]" />
      <div className="relative mx-auto max-w-[64rem]">
        <h1 className={`pr-title ${H} text-[clamp(3rem,7.6vw,7.4rem)] leading-[0.95]`}>{hero.headline}</h1>
        <p className="pr-hero-rise mx-auto mt-7 max-w-[38rem] text-[17px] leading-relaxed text-ink/65 md:text-lg">{hero.intro}</p>
        <div className="pr-hero-rise mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={links.hello} variant="primary" arrow>
            {hero.primary}
          </ButtonLink>
          <ButtonLink href={links.services} variant="secondary">
            {hero.secondary}
          </ButtonLink>
        </div>
      </div>

      {/* the line and the hanging cards */}
      <div className="relative mx-auto mt-16 h-[24rem] max-w-[86rem] max-md:hidden">
        <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[120px] w-full overflow-visible" aria-hidden="true">
          <path className="pr-rope" d="M -20 20 Q 500 150 1020 20" fill="none" stroke="#0e1a2b" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="2000" vectorEffect="non-scaling-stroke" />
        </svg>
        {quickLinks.map((q, i) => {
          // positions along the curve (x %, y px of the line at that point)
          const xs = [16, 38.5, 61.5, 84];
          const x = xs[i];
          const t = x / 100;
          const y = 20 * (1 - t) * (1 - t) + 150 * 2 * t * (1 - t) + 20 * t * t;
          return (
            <div key={q.title} className="pr-hang absolute" style={{ left: `${x}%`, top: `${y * 1}px`, transform: "translateX(-50%)" }}>
              <div className="pr-sway origin-top" style={{ animationDuration: `${3.6 + i * 0.5}s`, animationDelay: `${-i * 0.7}s` }}>
                {/* the clip */}
                <div className="mx-auto h-6 w-3 rounded-sm bg-[#c9a24f] shadow-sm" />
                <Link
                  href={q.href}
                  className="group -mt-1 block w-[15rem] rounded-[22px] bg-white p-5 text-left shadow-[0_30px_50px_-30px_rgba(14,26,43,0.55),0_0_0_1px_rgba(14,26,43,0.06)] transition-transform duration-500 hover:-translate-y-1 hover:rotate-0"
                >
                  <div className="flex items-start justify-between">
                    <Icon3D name={q.icon} style="color" size={64} />
                    <ArrowUpRight size={18} className="text-ink/30 transition-colors group-hover:text-ink" aria-hidden />
                  </div>
                  <p className="mt-4 text-[18px] leading-snug font-semibold tracking-[-0.02em]">{q.line}</p>
                  <p className="mt-1 text-[13px] text-ink/50">{q.title}</p>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      {/* mobile: the same cards in a simple grid */}
      <div className="mt-12 grid grid-cols-2 gap-3 text-left md:hidden">
        {quickLinks.map((q) => (
          <Link key={q.title} href={q.href} className="rounded-[20px] bg-white p-4 shadow-[0_20px_40px_-30px_rgba(14,26,43,0.5)]">
            <Icon3D name={q.icon} style="color" size={48} />
            <p className="mt-3 text-[15px] leading-snug font-semibold">{q.line}</p>
            <p className="mt-1 text-[12px] text-ink/50">{q.title}</p>
          </Link>
        ))}
      </div>
      <p className="pr-hero-rise relative mt-6 text-[13px] text-ink/45">{hero.note}</p>
      <style>{`
        .pr-sway { animation: prSway ease-in-out infinite alternate; }
        @keyframes prSway { from { transform: rotate(-3.5deg); } to { transform: rotate(3.5deg); } }
        @media (prefers-reduced-motion: reduce) { .pr-sway { animation: none; } }
      `}</style>
    </section>
  );
}

/* ─────────────────────── Statement with lighting words ─────────────────────── */

function Statement() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(".pr-statement-text", { type: "words" });
        gsap.fromTo(split.words, { color: "rgba(14,26,43,0.16)" }, { color: "rgba(14,26,43,1)", stagger: 0.04, ease: "none", scrollTrigger: { trigger: ".pr-statement", start: "top 75%", end: "bottom 50%", scrub: true } });
        gsap.from(".pr-chip", { scale: 0.6, opacity: 0, duration: 0.7, ease: "back.out(1.8)", stagger: 0.08, scrollTrigger: { trigger: ".pr-chips", start: "top 85%" } });
      });
    },
    { scope: root },
  );
  const chipColors = ["bg-[#d8b66a] text-ink", "bg-[#1d3a63] text-white", "bg-[#e9d9b4] text-ink", "bg-ink text-white"];
  const chipIcons = ["notebook", "calculator", "umbrella", "zoom"] as const;
  return (
    <section ref={root} className="bg-[#fbf9f4] px-[var(--gutter)] py-28 text-center text-ink md:py-40">
      <div className="pr-statement mx-auto max-w-[60rem]">
        <p className={`${H} text-[clamp(2rem,4.2vw,4rem)] leading-[1.08]`}>
          <Icon3D name="heart" style="color" size={64} className="relative -top-1 mr-2 inline-block align-middle" css={{ width: "0.95em", height: "0.95em" }} />
          <span className="pr-statement-text">{expertise.intro}</span>
          <Icon3D name="tick" style="color" size={64} className="relative -top-1 ml-2 inline-block align-middle" css={{ width: "0.95em", height: "0.95em" }} />
        </p>
      </div>
      <div className="pr-chips mx-auto mt-14 flex max-w-[56rem] flex-wrap justify-center gap-3">
        {expertise.cards.map((c, i) => (
          <span key={c.number} className={`pr-chip inline-flex items-center gap-3 rounded-2xl py-2.5 pr-5 pl-3 text-[clamp(1rem,1.6vw,1.3rem)] font-semibold tracking-[-0.02em] ${chipColors[i]}`}>
            <span className="grid size-10 place-items-center rounded-xl bg-white/90">
              <Icon3D name={chipIcons[i]} style="color" size={30} />
            </span>
            {c.frontTitle}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────── Front / behind ─────────────────────────── */

function FrontBehind() {
  const [front, behind] = expertise.headline.split(/(?<=\.)\s+/);
  return (
    <section className="bg-white px-[var(--gutter)] py-28 text-ink md:py-36">
      <div className="mx-auto grid max-w-[76rem] gap-5 md:grid-cols-2">
        <div className="rounded-[28px] border border-ink/10 bg-[#fbf9f4] p-8 md:p-10">
          <Icon3D name="notebook" style="color" size={72} />
          <h2 className={`${H} mt-6 text-[clamp(1.8rem,3vw,2.6rem)] leading-tight`}>{front}</h2>
          <ul className="mt-8 grid gap-4">
            {expertise.cards.map((c) => (
              <li key={c.number} className="flex gap-3">
                <ArrowRight size={18} className="mt-1 shrink-0 text-ink/35" aria-hidden />
                <span>
                  <span className="font-semibold">{c.frontTitle}.</span> <span className="text-ink/60">{c.frontLine}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative overflow-hidden rounded-[28px] bg-ink p-8 text-white ring-2 ring-[#d8b66a] md:p-10">
          <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#d8b66a]/25 blur-3xl" />
          <Icon3D name="puzzle" style="premium" size={72} />
          <h2 className={`${H} mt-6 text-[clamp(1.8rem,3vw,2.6rem)] leading-tight`}>{behind}</h2>
          <ul className="mt-8 grid gap-4">
            {expertise.cards.map((c) => (
              <li key={c.number} className="flex gap-3">
                <Check size={18} className="mt-1 shrink-0 text-gold" aria-hidden />
                <span className="text-white/85">{c.backText}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Process that plays itself ─────────────────────────── */

function Process() {
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % process.steps.length), 3200);
    return () => window.clearInterval(id);
  }, [running]);
  return (
    <section ref={root} className="bg-[#fbf9f4] px-[var(--gutter)] py-28 text-ink md:py-36">
      <div className="mx-auto max-w-[80rem]">
        <div className="grid gap-6 md:grid-cols-[1fr_2.2fr]">
          <h2 className={`${H} text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1]`}>{process.headline}</h2>
          <ol className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-5">
            {process.steps.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.number}>
                  <button type="button" onClick={() => setActive(i)} className="w-full text-left">
                    <span className={`block text-[clamp(2.4rem,4vw,3.6rem)] leading-none font-semibold tracking-[-0.05em] tabular-nums transition-colors duration-500 ${on ? "text-[#c9a24f]" : "text-ink/20"}`}>
                      {s.number}
                    </span>
                    <span className="mt-4 block h-0.5 overflow-hidden rounded bg-ink/10">
                      <span className="block h-full bg-ink" style={{ width: on ? "100%" : "0%", transition: on && running ? "width 3.2s linear" : "width .3s" }} />
                    </span>
                    <span className="mt-4 block font-semibold tracking-[-0.01em]">{s.title}</span>
                    <span className={`mt-1.5 block text-[14px] leading-relaxed transition-colors ${on ? "text-ink/70" : "text-ink/40"}`}>{s.text}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Bento of services ─────────────────────────── */

function Bento() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".pr-tile", { y: 60, opacity: 0, scale: 0.96, duration: 1, ease: "site-ease-out", stagger: 0.08, scrollTrigger: { trigger: ".pr-bento", start: "top 80%" } });
      });
    },
    { scope: root },
  );
  const spans = ["md:col-span-2 md:row-span-2", "", "", "md:col-span-2", "", ""];
  return (
    <section ref={root} className="bg-white px-[var(--gutter)] py-28 text-ink md:py-36">
      <div className="mx-auto max-w-[80rem]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className={`${H} max-w-[18ch] text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1]`}>{services.headline}</h2>
          <p className="max-w-md text-[17px] text-ink/60">{services.intro}</p>
        </div>
        <div className="pr-bento mt-14 grid auto-rows-[15rem] gap-4 md:grid-cols-4">
          {services.items.map((s, i) => (
            <Link
              key={s.slug}
              href={`/services#${s.slug}`}
              className={`pr-tile group relative flex flex-col justify-between overflow-hidden rounded-[26px] p-6 transition-colors ${spans[i]} ${i === 0 ? "bg-ink text-white" : "bg-[#f3f1ec] hover:bg-[#ece7dc]"}`}
            >
              <div className="flex items-start justify-between">
                <Icon3D
                  name={s.icon}
                  style={i === 0 ? "premium" : "color"}
                  size={i === 0 ? 150 : 76}
                  className="transition-transform duration-700 group-hover:-translate-y-1 group-hover:rotate-6"
                />
                <ArrowUpRight size={20} className={i === 0 ? "text-white/50" : "text-ink/30"} aria-hidden />
              </div>
              <div>
                <h3 className={`font-semibold tracking-[-0.03em] ${i === 0 ? "text-[2rem] leading-tight" : "text-[1.3rem] leading-snug"}`}>{s.title}</h3>
                <p className={`mt-1.5 text-[14.5px] leading-relaxed ${i === 0 ? "max-w-sm text-white/70" : "text-ink/55"}`}>{s.short}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Meet + insights + FAQ ─────────────────────────── */

function Meet() {
  return (
    <section className="bg-[#fbf9f4] px-[var(--gutter)] py-28 text-ink md:py-36">
      <div className="mx-auto grid max-w-[76rem] items-center gap-12 md:grid-cols-[1fr_1.3fr]">
        <div className="relative aspect-square overflow-hidden rounded-[28px]">
          <Image src={meet.image} alt={meet.imageAlt} fill sizes="40vw" className="object-cover object-[55%_50%]" />
        </div>
        <div>
          <p className={`${H} text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.05]`}>{meet.quote}</p>
          <h2 className="mt-8 text-[18px] font-semibold">{meet.headline}</h2>
          <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-ink/60">{meet.intro}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {meet.pillars.map((p) => (
              <span key={p.title} className="rounded-full border border-ink/12 bg-white px-4 py-2 text-[14px]">
                <strong className="font-semibold">{p.title}</strong> <span className="text-ink/55">· {p.text}</span>
              </span>
            ))}
          </div>
          <ButtonLink href={links.about} variant="secondary" arrow className="mt-8">
            {meet.link}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function InsightsFaq({ insights }: { insights: Insight[] }) {
  return (
    <section className="bg-white px-[var(--gutter)] py-28 text-ink md:py-36">
      <div className="mx-auto max-w-[80rem]">
        <div className="grid gap-4 md:grid-cols-3">
          {insights.map((a) => (
            <Link key={a.slug} href={`/insights/${a.slug}`} className="group flex gap-4 rounded-[22px] border border-ink/10 p-3 transition-colors hover:bg-[#fbf9f4]">
              <div className="relative size-24 shrink-0 overflow-hidden rounded-[16px]">
                <Image src={a.image} alt="" fill sizes="6rem" className="object-cover" />
              </div>
              <div className="py-1">
                <p className="text-[12px] text-ink/45">
                  {a.category} · {shortDate(a.date)}
                </p>
                <h3 className="mt-1.5 text-[15.5px] leading-snug font-semibold tracking-[-0.01em] group-hover:underline">{a.title}</h3>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-28 grid gap-12 md:grid-cols-[1fr_1.4fr]">
          <h2 className={`${H} text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1]`}>{faq.headline}</h2>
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
        gsap.fromTo(".pr-word", { yPercent: 40 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true } });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="relative overflow-hidden bg-ink px-[var(--gutter)] pt-28 text-white md:pt-36">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-[#d8b66a]/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-[80rem] items-end gap-10 md:grid-cols-[1.4fr_1fr]">
        <h2 className={`${H} text-[clamp(2.4rem,5vw,4.8rem)] leading-[1]`}>{band.headline}</h2>
        <div>
          <p className="text-[16.5px] leading-relaxed text-white/70">{band.text}</p>
          <ButtonLink href={links.hello} variant="gold" arrow className="mt-7">
            {band.button}
          </ButtonLink>
        </div>
      </div>
      <p className="relative mx-auto mt-12 max-w-[80rem] text-[12.5px] text-white/45">{legal}</p>
      <p aria-hidden="true" className="pr-word relative mt-10 text-center text-[clamp(6rem,28vw,26rem)] leading-[0.75] font-semibold tracking-[-0.07em] text-white/[0.07]">
        GH²
      </p>
    </section>
  );
}

export default function Produit({ insights }: { insights: Insight[] }) {
  return (
    <div className="bg-white">
      <Hero />
      <Statement />
      <FrontBehind />
      <Process />
      <Bento />
      <Meet />
      <InsightsFaq insights={insights} />
      <Band />
    </div>
  );
}
