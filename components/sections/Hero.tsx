import { BadgeCheck, Landmark, PiggyBank, ScrollText } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Headline } from "@/components/ui/Headline";
import VelvetHaze from "@/components/ui/velvet-haze";
import { calmHaze } from "@/components/ui/HazeSurface";
import { home } from "@/content/home";
import { site } from "@/content/site";

const quickLinks = [
  {
    title: "Retirement income",
    line: "Know when you can stop",
    href: "/services#retirement-planning",
    Icon: BadgeCheck,
  },
  {
    title: "Tax planning",
    line: "Fewer surprises each year",
    href: "/services#tax-planning",
    Icon: ScrollText,
  },
  {
    title: "Social Security & Medicare",
    line: "Timing that fits together",
    href: "/services#social-security-medicare",
    Icon: PiggyBank,
  },
  {
    title: "Estate & legacy",
    line: "Protect what you build",
    href: "/services#estate-planning",
    Icon: Landmark,
  },
];

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

export function Hero() {
  const { hero } = home;

  return (
    <section
      aria-labelledby="home-heading"
      data-home-hero
      className="relative isolate overflow-hidden bg-night text-white"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <VelvetHaze height="100%" interactive params={calmHaze} />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(14_26_43/0.55)_0%,transparent_70%)]"
      />
      <Container className="flex min-h-[100svh] flex-col justify-between gap-14 pb-8 pt-28 sm:pt-32">
        <div className="max-w-[52rem]">
          <Headline
            as="h1"
            text={hero.headline}
            id="home-heading"
            className="display rise"
          />
          <p
            className="rise mt-7 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl"
            style={delay(0.12)}
          >
            {hero.intro}
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={delay(0.24)}>
            <ButtonLink href={site.hello.href} variant="gold">
              {hero.primary}
            </ButtonLink>
            <ButtonLink href="#services" variant="glass">
              {hero.secondary}
            </ButtonLink>
          </div>
        </div>

        <ul role="list" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map(({ title, line, href, Icon }, index) => (
            <li key={title} className="rise" style={delay(0.4 + index * 0.08)}>
              <Link
                prefetch={false}
                href={href}
                className="group flex h-full min-h-28 flex-col justify-between rounded-2xl bg-white/15 p-4 backdrop-blur-md transition-colors duration-300 hover:bg-paper/78 hover:text-ink focus-visible:bg-paper/78 focus-visible:text-ink"
              >
                <Icon size={22} strokeWidth={1.6} aria-hidden />
                <span>
                  <span className="block font-medium">{title}</span>
                  <span className="block text-sm text-white/80 transition-colors group-hover:text-ink/80 group-focus-visible:text-ink/80">
                    {line}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
