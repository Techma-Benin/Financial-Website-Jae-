export const home = {
  hero: {
    eyebrow: "GH2 Investments",
    // Homepage hero as in Jae's Replit project (Dec 2026): a looping video, a small
    // eyebrow, two statements that fade into each other, and one button. No paragraph.
    title: "GH2 Investments",
    slides: [
      { headline: "Great Hope.", subcaption: "to pursue your dreams" },
      {
        headline: "Great Humanity.",
        subcaption: "to be treated with dignity and respect",
      },
    ],
    lines: [
      "Great Hope: To pursue your dreams",
      "Great Humanity: To be treated with dignity and respect",
    ],
    headline: "Great Hope. *Great Humanity.*",
    intro: "To pursue your dreams, and to be treated with dignity and respect.",
    primary: "Start a conversation",
    secondary: "Explore our approach",
    note: "A planned advisory brand · Not yet active",
    image: "consultation",
    video: "/hero-lab/hero-households.mp4",
    poster: "/hero-lab/hero-households-poster.jpg",
    posterAlt: "An older couple laughing together beside a sunlit window.",
  },
  expertise: {
    eyebrow: "Our expertise",
    // Words and panels as in Jae's Replit project (15 Dec 2026), now about how
    // GH2 Investments researches investment decisions.
    headline: "How we research investment decisions",
    intro:
      "Two households with the same portfolio balance can have different income needs, healthcare costs, and capacity for risk. We start with those differences and research how investment options fit each household.",
    panelLabel: "What you see",
    behindLabel: "Behind it",
    words: [
      "Start with the household",
      "Consider the timing of income",
      "Understand the recommendation",
      "Legacy",
    ],
    cards: [
      {
        number: "1",
        visual: "together" as const,
        image: "work-table",
        frontTitle: "Start with the household",
        frontLine: "Begin with the facts that shape your investment decisions.",
        backTitle: "Behind it",
        backText:
          "We consider income needs, healthcare costs, and tax circumstances when they affect an investment recommendation.",
      },
      {
        number: "2",
        visual: "foresight" as const,
        image: "city",
        frontTitle: "Consider the timing of income",
        frontLine:
          "The timing of income and withdrawals can affect investment choices.",
        backTitle: "Behind it",
        backText:
          "When evaluating investment options, we consider relevant tax assumptions. Review tax decisions with your tax professional.",
      },
      {
        number: "3",
        visual: "clarity" as const,
        image: "planning",
        frontTitle: "Understand the recommendation",
        frontLine:
          "See how the recommendation relates to your goals, what assumptions it depends on, and what you would need to decide.",
        backTitle: "Behind it",
        backText:
          "We compare investment options and explain the assumptions and trade-offs that matter to your decision.",
      },
      {
        number: "4",
        visual: "legacy" as const,
        image: "consultation",
        frontTitle: "Your family, protected",
        frontLine: "Who receives what, and who decides when you can't.",
        backTitle: "Behind it",
        backText:
          "We consider relevant family and beneficiary goals when discussing investments. Review legal documents and estate decisions with your attorney.",
      },
    ],
  },
  services: {
    eyebrow: "What we do",
    // Wording from docs/04-content.md, as used in Jae's clone.
    headline: "Everything your money touches, *in one place*.",
    intro:
      "GH2 Investments LLC provides exclusively non-discretionary investment advice. You retain control of your accounts and decide whether to act on our recommendations. GH2 Benefits LLC separately provides financial planning and insurance services.",
    link: "See all services",
    endTitle: "See every service",
    endLink: "All services",
    hint: "Hover or tap a card to open it",
  },
  process: {
    eyebrow: "How we work",
    headline: "Five steps. *No jargon.*",
    steps: [
      {
        number: "01",
        title: "Introductory conversation",
        text: "A first conversation with no pressure, to hear what is on your mind.",
      },
      {
        number: "02",
        title: "Discovery & intake",
        text: "Your priorities, decision-makers, timing and financial situation.",
      },
      {
        number: "03",
        title: "Scope, disclosures & agreement",
        text: "Services, responsibilities, fees and disclosures reviewed before any commitment.",
      },
      {
        number: "04",
        title: "Onboarding & documents",
        text: "Documents and account information gathered securely, only after you agree.",
      },
      {
        number: "05",
        title: "Ongoing relationship & review",
        text: "A review rhythm we set together, and a call whenever life changes.",
      },
    ],
  },
  meet: {
    eyebrow: "Who you'll work with",
    headline: "A real person, *not a call centre*.",
    intro:
      "Jae W. Oh is the Founder & Managing Principal of GH2 Benefits and the author of Maximize Your Medicare. The aim of GH2 Investments is to give individuals and families careful, joined-up retirement planning, explained in plain language.",
    quote:
      '"Before the numbers, there\'s your story."',
    pillars: [
      {
        title: "Listen",
        text: "Make room for context.",
      },
      {
        title: "Connect",
        text: "See the whole picture.",
      },
      {
        title: "Explain",
        text: "Keep it understandable.",
      },
    ],
    link: "More about us",
    image: "near-window",
    imagePlaceholder: "Jae W. Oh, founder",
  },
  insights: {
    eyebrow: "Insights",
    headline: "Notes from the desk.",
    intro: "Short reads on planning, taxes and the decisions that matter.",
    link: "All insights",
  },
  faq: {
    eyebrow: "Questions",
    headline: "Questions about working with GH2",
  },
  band: {
    headline: "Have a question about your investments?",
    text: "Ask about the scope and availability of investment advice from GH2 Investments LLC. For financial planning or insurance, contact GH2 Benefits LLC.",
    button: "Contact GH2 Investments",
  },
};
