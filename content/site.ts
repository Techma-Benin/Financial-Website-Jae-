/** The firm's public adviser record (Jae's Replit project, Dec 2026). */
export const IAPD_URL = "https://adviserinfo.sec.gov/firm/summary/343265";
export const LARA_URL = "https://www.michigan.gov/lara";

export const site = {
  name: "GH² Investments",
  tagline: "Great Hope · Great Humanity",
  nav: [
    {
      label: "Services",
      href: "/services",
    },
    {
      label: "GH² EDGE",
      href: "/gh2-edge",
    },
    {
      label: "Insights",
      href: "/insights",
    },
    {
      label: "Who we are",
      href: "/who-we-are",
    },
  ],
  contact: {
    email: "hello@gh2investments.com",
  },
  footerLine: "Great Hope · Great Humanity. Thoughtful retirement planning, seen as a whole.",
  // Footer as Jae built it in his Replit project (15 Dec 2026): a positioning
  // line, an Explore column, a short regulatory summary and a strip of filings.
  footer: {
    positioning: "Independent Advice. Client Control. Research-Driven Decisions.",
    exploreTitle: "Explore",
    explore: [
      { label: "Services", href: "/services" },
      { label: "GH² EDGE", href: "/gh2-edge" },
      { label: "Insights", href: "/insights" },
      { label: "Who we are", href: "/who-we-are" },
      { label: "Say hello", href: "/say-hello" },
    ],
    lead: "All investing involves risk.",
    // Paragraphs may start with a bold firm name, given as `strong`.
    summary: [
      {
        strong: "GH² Investments LLC",
        text: " is an independent investment adviser registered with the State of Michigan through the Department of Licensing and Regulatory Affairs (LARA), CRD No. 343265. Registration as an investment adviser does not imply endorsement by any regulatory authority or a particular level of skill or training. Advisory services are offered only where registered or otherwise permitted.",
      },
      {
        text: "GH² Investments LLC provides non-discretionary investment advisory services. Clients retain ultimate authority over investment decisions and transactions. GH² Investments LLC does not maintain custody of client assets; assets are held at independent financial institutions selected by the client.",
      },
      {
        text: "GH² Investments LLC and GH² Benefits LLC are separate legal entities. Website content is for general informational and educational purposes only and does not constitute individualized investment, legal, tax, or accounting advice. An advisory relationship is established only through an executed advisory agreement.",
      },
      {
        text: "Please do not transmit confidential personal information, account credentials, or sensitive financial information through unsecured communication channels.",
      },
    ],
    fullLink: { label: "View Full Regulatory Disclosures & Filings →", href: "/legal/disclosures" },
    copyright:
      "GH² Investments LLC · Ann Arbor, Michigan · CRD No. 343265 · © 2026 GH² Investments LLC. All rights reserved.",
    filings: [
      { label: "Form ADV Part 1 ↗", href: IAPD_URL },
      { label: "Form ADV Part 2A (Brochure)", href: IAPD_URL },
      { label: "Form ADV Part 2B (Supplement)", href: IAPD_URL },
      { label: "Verify Registration on IAPD ↗", href: IAPD_URL },
    ],
    registration: { text: "CRD No. 343265 · State of Michigan", linkLabel: "LARA", href: LARA_URL },
  },
  hello: {
    label: "Say hello",
    href: "/say-hello",
  },
  client: {
    label: "Client login",
    href: "/client",
  },
};
