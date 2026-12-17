"use client";

import { BadgeCheck, Landmark, PiggyBank, ScrollText } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { useHero } from "./frame";

/**
 * The real homepage hero copy, shared by every hero of the lab.
 * Same words as components/sections/Hero.tsx, without the italic markers.
 */
export const HEADLINE = home.hero.headline.replace(/\*/g, "");
/** "Great Hope." and "Great Humanity." */
export const [LINE_1, LINE_2] = HEADLINE.split(/(?<=\.)\s+/) as [string, string];
export const INTRO = home.hero.intro;

/** The four quick links of the homepage hero (same as components/sections/Hero.tsx). */
export const QUICK_LINKS = [
  { title: "Retirement income", line: "Know when you can stop", href: "/services#retirement-planning", Icon: BadgeCheck },
  { title: "Insurance planning", line: "Coverage that fits your plan", href: "/services#insurance-planning", Icon: ScrollText },
  { title: "Social Security & Medicare", line: "Timing that fits together", href: "/services#social-security-medicare", Icon: PiggyBank },
  { title: "Estate & legacy", line: "Protect what you build", href: "/services#estate-planning", Icon: Landmark },
] as const;

export function HeroButtons({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <ButtonLink href={site.hello.href} variant={tone === "dark" ? "gold" : "primary"}>
        {home.hero.primary}
      </ButtonLink>
      <ButtonLink href="/services" variant={tone === "dark" ? "glass" : "secondary"}>
        {home.hero.secondary}
      </ButtonLink>
    </div>
  );
}

/** The four quick links as cards. `glass` = frosted cards for photo or shader backgrounds. */
export function QuickLinks({
  tone = "dark",
  className = "",
  cardClassName = "",
  narrow = false,
}: {
  tone?: "dark" | "light";
  className?: string;
  cardClassName?: string;
  /** Two columns at most, for a narrow panel. */
  narrow?: boolean;
}) {
  const card =
    tone === "dark"
      ? "border border-white/15 bg-white/10 text-white backdrop-blur-xl hover:bg-paper/85 hover:text-ink"
      : "border border-ink/10 bg-white/55 text-ink backdrop-blur-xl hover:bg-white/90";
  return (
    <ul role="list" className={`grid grid-cols-2 gap-2 sm:gap-3 ${narrow ? "" : "lg:grid-cols-4"} ${className}`}>
      {QUICK_LINKS.map(({ title, line, href, Icon }) => (
        <li key={title}>
          <Link
            prefetch={false}
            href={href}
            className={`group flex h-full flex-col justify-between gap-2 rounded-2xl p-3 text-[14px] transition-colors duration-300 sm:min-h-24 sm:gap-3 sm:p-4 sm:text-base ${card} ${cardClassName}`}
          >
            <Icon size={20} strokeWidth={1.6} aria-hidden className="max-sm:hidden" />
            <span>
              <span className="block font-medium">{title}</span>
              <span className="hidden text-sm opacity-75 sm:block">{line}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * Runs `fn(p)` every frame with the hero's scroll progress (0 → 1), smoothed.
 * With reduced motion, `p` is 1: the hero shows its final, readable state.
 */
export function useScrollFrame(fn: (p: number, raw: number) => void, smooth = 9) {
  const { progress, reduced } = useHero();
  const cb = useRef(fn);
  useEffect(() => {
    cb.current = fn;
  });
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let s = reduced ? 1 : progress.current ?? 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const raw = reduced ? 1 : progress.current ?? 0;
      s += (raw - s) * (1 - Math.exp(-smooth * dt));
      cb.current(s, raw);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progress, reduced, smooth]);
}

/** 0 → 1 inside [a, b], eased. */
export function seg(p: number, a: number, b: number) {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
