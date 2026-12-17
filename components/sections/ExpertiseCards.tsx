import { BadgeCheck, ShieldCheck, UsersRound } from "lucide-react";
import Image from "next/image";
import { Parallax } from "@/components/motion/Parallax";
import type { CSSProperties, ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { InView } from "@/components/motion/InView";
import { Headline } from "@/components/ui/Headline";
import { home } from "@/content/home";

const { headline, intro, cards } = home.expertise;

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
    { label: "People you support", Icon: UsersRound },
    { label: "Beneficiary goals", Icon: ShieldCheck },
  ];
  return (
    <div className="w-full max-w-sm">
      <div className={`mx-auto w-fit px-5 py-2.5 text-sm font-medium ${glassSurface}`}>
        Your household
      </div>
      <div className="relative mx-auto h-8 w-1/2">
        <span className="reveal-col absolute left-1/2 top-0 h-4 w-px bg-white/65" />
        <span className="reveal-bar absolute inset-x-0 top-4 h-px bg-white/65" />
        {["left-0", "right-0"].map((position) => (
          <span
            key={position}
            className={`reveal-col absolute top-4 h-4 w-px bg-white/65 ${position}`}
          />
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-3">
        {nodes.map(({ label, Icon }, index) => (
          <li
            key={label}
            className={`reveal-fade px-3 py-3 text-center text-xs font-medium sm:text-sm ${glassSurface}`}
            style={d(0.25 + index * 0.12)}
          >
            <Icon className="mx-auto mb-1.5 text-neutral-900" size={20} aria-hidden />
            {label}
          </li>
        ))}
      </ul>
      <p className="reveal-fade mx-auto mt-4 w-fit rounded-md bg-white/65 px-3 py-1.5 text-center text-xs text-neutral-900 backdrop-blur-md" style={d(0.6)}>
        Questions for your attorney
      </p>
    </div>
  );
}

// Interconnected planning topics, as in Jae's Replit project: every node links to every other.
const diagramNodes = [
  { label: "FEDERAL & STATE TAX", x: 220, y: 32, w: 174 },
  { label: "§72(t) WINDOWS", x: 102, y: 88, w: 136 },
  { label: "SOCIAL SECURITY", x: 338, y: 88, w: 140 },
  { label: "ROTH CONVERSIONS", x: 88, y: 198, w: 158 },
  { label: "ACA CREDITS", x: 352, y: 198, w: 120 },
  { label: "RMDs", x: 156, y: 276, w: 72 },
  { label: "IRMAA", x: 284, y: 276, w: 78 },
] as const;

const diagramEdges = diagramNodes.flatMap((from, i) =>
  diagramNodes.slice(i + 1).map((to, j) => ({
    key: `${i}-${i + 1 + j}`,
    x1: from.x,
    y1: from.y,
    x2: to.x,
    y2: to.y,
  })),
);

function HouseholdDiagram() {
  return (
    <div className="mx-auto w-full max-w-[27rem]">
      <svg
        viewBox="0 0 440 310"
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Interconnected retirement planning diagram linking Federal and State Tax, Section 72(t) Windows, Social Security, Roth Conversions, ACA Credits, RMDs, and IRMAA."
      >
        <g stroke="rgb(226 232 240 / 0.55)" strokeWidth="1.25">
          {diagramEdges.map(({ key, x1, y1, x2, y2 }) => (
            <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} />
          ))}
        </g>
        {diagramNodes.map(({ label, x, y, w }, index) => (
          <g key={label} className="reveal-fade" style={d(index * 0.07)}>
            <rect
              x={x - w / 2}
              y={y - 15}
              width={w}
              height={30}
              rx={15}
              fill="#0e1c30"
              fillOpacity="0.94"
              stroke="rgb(255 255 255 / 0.24)"
              strokeWidth="1"
            />
            <text
              x={x}
              y={y + 0.5}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#ffffff"
              fontSize="10.5"
              fontWeight="600"
              letterSpacing="0.08em"
              className="font-sans"
            >
              {label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/** The visual of each expertise panel, by the `visual` key in content/home.ts. */
export const mocks = {
  together: <HouseholdDiagram />,
  foresight: <TaxMock />,
  clarity: <PlanMock />,
  legacy: <FamilyMock />,
} satisfies Record<(typeof cards)[number]["visual"], ReactNode>;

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
          {cards.map((card) => (
            <li key={card.number}>
              <InView className="relative isolate flex min-h-80 w-full flex-col justify-between gap-6 overflow-hidden rounded-xl bg-night p-5 text-white sm:min-h-96 sm:p-8">
                <Parallax className="absolute inset-0 -z-20" amount={7}>
                  <Image
                    src={`/images/${card.image}.webp`}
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
                  {mocks[card.visual]}
                </div>
              </InView>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
