import {
  BadgeCheck,
  FileCheck2,
  Network,
  ScrollText,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { Parallax } from "@/components/motion/Parallax";
import type { CSSProperties, ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { InView } from "@/components/motion/InView";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { home } from "@/content/home";

const { eyebrow, headline, intro, cards } = home.expertise;

const d = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

function PlanMock() {
  const goals = [
    ["Retire at 62", 78],
    ["Buy the family home", 54],
    ["Education fund", 91],
  ] as const;
  return (
    <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-white/[0.05] p-5">
      <p className="text-sm text-white/60">Your plan · 2026</p>
      <ul className="mt-4 grid gap-4">
        {goals.map(([label, value], index) => (
          <li key={label}>
            <div className="flex items-center justify-between text-sm">
              <span>{label}</span>
              <span className="text-white/60">{value}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="reveal-bar h-full rounded-full bg-[#4fd1c0]"
                style={{ width: `${value}%`, ...d(0.15 * index) }}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="reveal-fade mt-5 inline-flex items-center gap-2 rounded-full bg-[#4fd1c0]/15 px-3 py-1 text-xs text-[#7fe6d8]" style={d(0.6)}>
        <BadgeCheck size={14} aria-hidden /> On track
      </p>
    </div>
  );
}

function TaxMock() {
  const years = [
    ["2026", 78],
    ["2027", 62],
    ["2028", 48],
    ["2029", 52],
    ["2030", 40],
  ] as const;
  return (
    <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-white/[0.05] p-5">
      <div className="flex items-baseline justify-between text-sm">
        <p className="text-white/60">Projected tax by year</p>
        <p className="text-[#7fe6d8]">−$18,400 with a plan</p>
      </div>
      <div className="mt-5 flex h-32 items-end gap-3">
        {years.map(([year, height], index) => (
          <div key={year} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex w-full flex-1 items-end">
              <div
                className={`reveal-col w-full rounded-t-md ${index === 4 ? "bg-accent" : "bg-white/25"}`}
                style={{ height: `${Math.round(height * 1.2)}px`, ...d(0.1 * index) }}
              />
            </div>
            <span className="text-xs text-white/50">{year}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FamilyMock() {
  const nodes = ["Will", "Trust", "Beneficiaries"];
  return (
    <div className="w-full max-w-sm">
      <div className="mx-auto w-fit rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-ink">
        You
      </div>
      <div className="relative mx-auto h-8 w-[78%]">
        <span className="reveal-col absolute left-1/2 top-0 h-4 w-px bg-white/30" />
        <span className="reveal-bar absolute inset-x-[16.5%] top-4 h-px bg-white/30" />
        {[16.5, 50, 83.5].map((left) => (
          <span
            key={left}
            className="reveal-col absolute top-4 h-4 w-px bg-white/30"
            style={{ left: `${left}%` }}
          />
        ))}
      </div>
      <ul className="grid grid-cols-3 gap-3">
        {nodes.map((node, index) => (
          <li
            key={node}
            className="reveal-fade rounded-xl border border-white/15 bg-white/[0.06] px-2 py-3 text-center text-sm"
            style={d(0.25 + index * 0.12)}
          >
            <FileCheck2 className="mx-auto mb-1.5 text-[#7fe6d8]" size={18} aria-hidden />
            {node}
          </li>
        ))}
      </ul>
      <p className="reveal-fade mt-5 text-center text-xs text-white/55" style={d(0.8)}>
        Reviewed with your attorney
      </p>
    </div>
  );
}

function TeamMock() {
  const people = [
    ["Accountant", "left-[4%] top-[8%]"],
    ["Attorney", "right-[4%] top-[8%]"],
    ["Insurance", "left-[4%] bottom-[8%]"],
    ["Research", "right-[4%] bottom-[8%]"],
  ] as const;
  return (
    <div className="relative h-full min-h-60 w-full max-w-sm">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        {[
          [18, 18],
          [82, 18],
          [18, 82],
          [82, 82],
        ].map(([x, y]) => (
          <line
            key={`${x}-${y}`}
            x1="50"
            y1="50"
            x2={x}
            y2={y}
            stroke="rgb(255 255 255 / .28)"
            strokeWidth="1"
            strokeDasharray="3 3"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <div className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-sm font-semibold text-ink shadow-[0_0_0_10px_rgb(255_255_255/0.08)]">
        Jae
      </div>
      {people.map(([label, position], index) => (
        <span
          key={label}
          className={`reveal-fade absolute rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-1.5 text-sm ${position}`}
          style={d(0.15 * index)}
        >
          {label}
        </span>
      ))}
    </div>
  );
}

const mocks: { label: string; Icon: LucideIcon; mock: ReactNode }[] = [
  { label: "The plan", Icon: BadgeCheck, mock: <PlanMock /> },
  { label: "Taxes", Icon: ScrollText, mock: <TaxMock /> },
  { label: "Family & estate", Icon: FileCheck2, mock: <FamilyMock /> },
  { label: "Coordination", Icon: Network, mock: <TeamMock /> },
];

const images = ["planning", "city", "consultation", "work-table"];

export function ExpertiseCards() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="section-space bg-paper"
    >
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow className="mb-5 text-cobalt">{eyebrow}</Eyebrow>
            <Headline
              as="h2"
              id="expertise-heading"
              className="heading max-w-[14ch]"
              text={headline}
            />
            <p className="body-large mt-6 max-w-md text-muted">{intro}</p>
          </div>
        </div>

        <ul role="list" className="grid gap-16 lg:col-span-7 lg:gap-24">
          {cards.map((card, index) => (
            <li key={card.number}>
              <InView className="relative isolate flex aspect-[16/11] items-center justify-center overflow-hidden rounded-[2rem] bg-night p-6 text-white">
                <Parallax className="absolute inset-0 -z-20" amount={7}>
                  <Image
                    src={`/images/${images[index]}.webp`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover"
                  />
                </Parallax>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(6_32_30/0.78),rgb(6_32_30/0.9))]"
                />
                <div className="flex w-full justify-center">{mocks[index].mock}</div>
              </InView>
              <div className="mt-7 grid gap-3 sm:grid-cols-[3.5rem_1fr]">
                <span className="font-heading text-2xl text-cobalt">
                  {card.number.padStart(2, "0")}
                </span>
                <div>
                  <h3 className="subheading">{card.frontTitle}</h3>
                  <p className="mt-2 max-w-md text-muted">{card.frontLine}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
