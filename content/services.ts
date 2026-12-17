export const servicesHero = {
  eyebrow: "Services",
  headline: "Services built around *one plan*: yours.",
  intro:
    "Most people don't need more products. They need someone to connect the pieces. These are the areas GH2 Investments plans to cover once it launches; no services are offered today.",
};

export type Service = {
  title: string;
  slug: string;
  image: string;
  short: string;
  covers: string[];
  forWho: string;
  youGet: string;
  /** Replaces "You get …" on the homepage card, as in Jae's Dec 2026 copy. */
  cardNote?: string;
  /** Replaces "Explore <title>" on the homepage card button. */
  ctaLabel?: string;
};

// Services as Jae set them in his Replit project (15 Dec 2026): investment advice
// from GH2 Investments LLC, planning and insurance through GH2 Benefits LLC.
export const services: Service[] = [
  {
    title: "Investment Advice",
    slug: "investment-management",
    image: "city",
    short:
      "We research investment options in light of your objectives, time horizon, income needs, and capacity for risk.",
    covers: [
      "asset allocation",
      "diversified, low-cost portfolios",
      "rebalancing",
      "risk management",
      "ongoing monitoring",
    ],
    forWho: "investors who want discipline and transparency.",
    youGet:
      "We explain our recommendations and their trade-offs. You decide whether to implement them.",
    cardNote:
      "We explain our recommendations and their trade-offs. You decide whether to implement them.",
    ctaLabel: "Explore investment advice",
  },
  {
    title: "Financial Planning",
    slug: "financial-planning",
    image: "planning",
    short:
      "GH2 Benefits LLC helps households organize their goals, cash flow, and financial priorities.",
    covers: [
      "goals and timelines",
      "budgeting and cash flow",
      "savings and debt strategy",
      "major purchases",
      "education funding",
    ],
    forWho: "anyone who wants a clear picture and a plan to follow.",
    youGet:
      "Ask GH2 Benefits LLC what the planning engagement includes and how follow-up works.",
    cardNote:
      "Ask GH2 Benefits LLC what the planning engagement includes and how follow-up works.",
    ctaLabel: "Explore planning at GH2 Benefits",
  },
  {
    title: "Retirement Planning",
    slug: "retirement-planning",
    image: "near-window",
    short: "When you can stop, how much you can spend, and what to draw first.",
    covers: [
      "retirement date scenarios",
      "income planning",
      "withdrawal order and required withdrawals (RMDs)",
      "early-withdrawal rules (72(t))",
    ],
    forWho: "people within 15 years of retirement, or already retired.",
    youGet: "a retirement income plan you can actually live on.",
  },
  {
    title: "Insurance Planning",
    slug: "insurance-planning",
    image: "work-table",
    short:
      "Evaluate coverage that protects your household income, health, and long-term plans.",
    covers: [
      "life insurance review",
      "disability and income protection",
      "long-term care considerations",
      "Medicare and ACA health coverage",
      "coordination through GH2 Benefits LLC",
    ],
    forWho:
      "households reviewing how coverage fits alongside retirement and investment goals.",
    youGet:
      "Ask GH2 Benefits LLC about insurance options, trade-offs, and coverage coordination.",
    cardNote:
      "Ask GH2 Benefits LLC about insurance options, trade-offs, and coverage coordination.",
    ctaLabel: "Explore insurance planning",
  },
  {
    title: "Estate & Legacy Planning",
    slug: "estate-planning",
    image: "architecture",
    short: "Make sure the right people receive what you intend.",
    covers: [
      "wills and trusts review",
      "beneficiary designations",
      "gifting strategies",
      "guardianship and powers of attorney",
      "working with your attorney",
    ],
    forWho: "families who want their wishes clear and documented.",
    youGet: "an estate map and a checklist your family can follow.",
  },
  {
    title: "Social Security & Medicare",
    slug: "social-security-medicare",
    image: "street-conversation",
    short: "When to claim, and how health coverage and premiums fit in.",
    covers: [
      "Social Security claiming timing",
      "ACA credits before Medicare",
      "Medicare premiums and IRMAA",
      "coordination with taxes",
    ],
    forWho: "people approaching or in retirement.",
    youGet: "a clear view of how these choices affect each other.",
  },
];

export const serviceFees = {
  eyebrow: "Fees",
  models: [
    {
      figure: "Written",
      label: "Before you commit",
      text: "Services, responsibilities and fees are reviewed with you in writing before any engagement.",
    },
    {
      figure: "Clear",
      label: "Conflicts disclosed",
      text: "Potential conflicts of interest, custody and affiliations are explained up front.",
    },
    {
      figure: "Draft",
      label: "Pending review",
      text: "Fee terms are not final. They will be set and reviewed by counsel and compliance before launch.",
    },
  ],
  heading: "How fees will work",
  text: "GH2 Investments is not yet active, so no fee schedule exists today. Before any engagement, fees, conflicts of interest and services will be disclosed in writing, including Form ADV and Form CRS where required.",
};
