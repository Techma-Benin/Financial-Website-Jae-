import {
  BadgeCheck,
  FileCheck2,
  FileSignature,
  Network,
  ScrollText,
  ShieldCheck,
  UsersRound,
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

const glassSurface =
  "rounded-lg bg-white/60 text-neutral-900 shadow-lg shadow-black/20 backdrop-blur-md";

function PlanMock() {
  const goals = [
    ["Retire at 62", 78],
    ["Buy the family home", 54],
    ["Education fund", 91],
  ] as const;
  return (
    <div className={`w-full max-w-[20rem] p-4 ${glassSurface}`}>
      <p className="text-sm font-medium text-neutral-900">Your plan · 2026</p>
      <ul className="mt-3 grid gap-2.5">
        {goals.map(([label, value], index) => (
          <li key={label}>
            <div className="flex items-center justify-between text-sm">
              <span>{label}</span>
              <span className="text-neutral-900">{value}%</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-neutral-900/15">
              <div
                className="reveal-bar h-full rounded-full bg-gold"
                style={{ width: `${value}%`, ...d(0.15 * index) }}
              />
            </div>
          </li>
        ))}
      </ul>
      <p
        className="reveal-fade mt-3 inline-flex items-center gap-2 rounded-full bg-neutral-900/15 px-3 py-1 text-xs text-neutral-900"
        style={d(0.6)}
      >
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
    <div className={`w-full max-w-sm p-5 ${glassSurface}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
        <p className="font-medium text-neutral-900">Projected tax by year</p>
        <p className="font-semibold">−$18,400 with a plan</p>
      </div>
      <div className="mt-5 flex h-32 items-end gap-3">
        {years.map(([year, height], index) => (
          <div key={year} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex w-full flex-1 items-end">
              <div
                className={`reveal-col w-full rounded-t-sm ${index === years.length - 1 ? "bg-gold" : "bg-neutral-900/25"}`}
                style={{ height: `${Math.round(height * 1.2)}px`, ...d(0.1 * index) }}
              />
            </div>
            <span className="text-xs text-neutral-900">{year}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FamilyMock() {
  const nodes = [
    { label: "Will", Icon: FileSignature },
    { label: "Trust", Icon: ShieldCheck },
    { label: "Beneficiaries", Icon: UsersRound },
  ];
  return (
    <div className="w-full max-w-sm">
      <div className={`mx-auto w-fit px-5 py-2.5 text-sm font-medium ${glassSurface}`}>
        You
      </div>
      <div className="relative mx-auto h-8 w-2/3">
        <span className="reveal-col absolute left-1/2 top-0 h-4 w-px bg-white/65" />
        <span className="reveal-bar absolute inset-x-0 top-4 h-px bg-white/65" />
        {["left-0", "left-1/2", "right-0"].map((position) => (
          <span
            key={position}
            className={`reveal-col absolute top-4 h-4 w-px bg-white/65 ${position}`}
          />
        ))}
      </div>
      <ul className="grid grid-cols-3 gap-2 sm:gap-3">
        {nodes.map(({ label, Icon }, index) => (
          <li
            key={label}
            className={`reveal-fade px-0.5 py-3 text-center text-[clamp(0.625rem,3vw,0.75rem)] font-medium sm:px-2 sm:text-sm ${glassSurface}`}
            style={d(0.25 + index * 0.12)}
          >
            <Icon className="mx-auto mb-1.5 text-neutral-900" size={20} aria-hidden />
            {label}
          </li>
        ))}
      </ul>
      <p className="reveal-fade mx-auto mt-4 w-fit rounded-md bg-white/65 px-3 py-1.5 text-center text-xs text-neutral-900 backdrop-blur-md" style={d(0.8)}>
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
            stroke="rgb(255 255 255 / .65)"
            strokeWidth="1"
            strokeDasharray="3 3"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <div className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/60 text-sm font-semibold text-neutral-900 shadow-[0_0_0_8px_rgb(255_255_255/0.2)] backdrop-blur-md">
        Jae
      </div>
      {people.map(([label, position], index) => (
        <span
          key={label}
          className={`reveal-fade absolute px-3.5 py-1.5 text-sm font-medium ${glassSurface} ${position}`}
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
      <Container className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow className="mb-5 text-gold-ink">{eyebrow}</Eyebrow>
            <Headline
              as="h2"
              id="expertise-heading"
              className="heading max-w-[14ch]"
              text={headline}
            />
            <p className="body-large mt-6 max-w-md text-muted">{intro}</p>
          </div>
        </div>

        <ul role="list" className="grid grid-cols-1 gap-8 lg:col-span-7 lg:gap-12">
          {cards.map((card, index) => (
            <li key={card.number}>
              <InView className="relative isolate flex min-h-80 w-full flex-col justify-between gap-6 overflow-hidden rounded-[2rem] bg-night p-5 text-white sm:min-h-96 sm:p-8">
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
                  className="absolute inset-0 -z-10 bg-linear-to-b from-black/80 via-black/55 to-black/70"
                />
                <div className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-3 sm:gap-4">
                  <span
                    aria-hidden="true"
                    className="text-sm font-medium tabular-nums text-gold-light"
                  >
                    {card.number.padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="subheading">{card.frontTitle}</h3>
                    <p className="mt-2 max-w-[40ch] text-sm text-white/85">
                      {card.frontLine}
                    </p>
                  </div>
                </div>
                <div className="flex w-full justify-center sm:justify-end">
                  {mocks[index].mock}
                </div>
              </InView>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
