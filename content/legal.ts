import { IAPD_URL, LARA_URL } from "./site";

type LegalLink = { label: string; href: string };

type LegalSection = {
  id: string;
  heading: string;
  text: string;
  /** Title in the table of contents, when it differs from the heading. */
  toc?: string;
  eyebrow?: string;
  subtitle?: string;
  /** Further paragraphs after `text`. */
  more?: readonly string[];
  /** A highlighted registration card. */
  card?: { label: string; title: string; text: string; link: LegalLink; suffix: string };
  /** Cards pointing to the firm's filings. */
  filings?: readonly { title: string; description: string; action: string; arrow: string; href: string }[];
};

export type LegalDocument = {
  title: string;
  /** Hero text above the document. */
  hero?: { eyebrow: string; intro: string; tagline: string };
  sections: readonly LegalSection[];
};

export const legal = {
  privacy: {
    title: "Privacy policy",
    sections: [
      {
        id: "information-we-collect",
        heading: "Information we collect",
        text: "When you use this website we collect basic technical information such as your browser type and the pages you visit. When you contact us we collect the details you choose to share, such as your name, email address, phone number and the topics you would like to discuss.",
      },
      {
        id: "how-we-use-it",
        heading: "How we use it",
        text: "We use your information to reply to your enquiry, to provide the services you ask for, to keep our website secure and to improve how it works. We never sell your personal information and we do not share it with third parties for marketing.",
      },
      {
        id: "how-we-protect-it",
        heading: "How we protect it",
        text: "Information is stored with reputable providers that encrypt data in transit and at rest. Access is limited to the people who need it to serve you, and client documents are exchanged only through the secure client site.",
      },
      {
        id: "your-choices",
        heading: "Your choices",
        text: "You can ask us at any time to see, correct or delete the personal information we hold about you, and you can unsubscribe from any message we send. Write to us and we will respond within thirty days.",
      },
      {
        id: "contact",
        heading: "Contact",
        text: "For any question about this policy, write to hello@gh2investments.com.",
      },
    ],
  },
  // Disclosures as Jae wrote them in his Replit project (15 Dec 2026).
  disclosures: {
    title: "Disclosures",
    hero: {
      eyebrow: "Regulatory Disclosures & Transparency",
      intro:
        "GH² Investments LLC · Independent Registered Investment Adviser · Ann Arbor, Michigan · CRD No. 343265",
      tagline: "Independent Advice. Client Control. Research-Driven Decisions.",
    },
    sections: [
      {
        id: "identity",
        toc: "Firm Identity & Regulatory Status",
        eyebrow: "Regulatory status",
        heading: "GH² Investments LLC",
        subtitle:
          "Independent Registered Investment Adviser · Ann Arbor, Michigan · CRD No. 343265",
        card: {
          label: "State of Michigan Registration",
          title: "Registered Investment Adviser · State of Michigan",
          text: "Department of Licensing and Regulatory Affairs (",
          link: { label: "LARA", href: LARA_URL },
          suffix: ") · CRD No. 343265",
        },
        text: "GH² Investments LLC is an investment adviser registered with the State of Michigan through the Department of Licensing and Regulatory Affairs (LARA).",
        more: [
          "Registration as an investment adviser does not imply endorsement by any regulatory authority or a particular level of skill or training. Advisory services are offered only in jurisdictions where GH² Investments LLC is registered or otherwise permitted to conduct business.",
        ],
      },
      {
        id: "know-your-adviser",
        eyebrow: "Regulatory filings & transparency",
        heading: "Know Your Adviser",
        text: "We believe that transparency is fundamental to the investment advisory relationship. Investors are encouraged to review our regulatory disclosures, understand our services and compensation arrangements, and independently verify our registration and professional background.",
        filings: [
          {
            title: "Form ADV Part 1",
            description:
              "Firm registration, ownership, business activities and regulatory disclosures.",
            action: "View Filing",
            arrow: "↗",
            href: IAPD_URL,
          },
          {
            title: "Form ADV Part 2A — Firm Brochure",
            description:
              "Advisory services, fees, investment methodologies, material risks and potential conflicts of interest.",
            action: "Download Brochure",
            arrow: "↓",
            href: IAPD_URL,
          },
          {
            title: "Form ADV Part 2B — Brochure Supplement",
            description:
              "Professional background, qualifications and applicable disclosures concerning advisory personnel.",
            action: "Download Supplement",
            arrow: "↓",
            href: IAPD_URL,
          },
          {
            title: "Investment Adviser Public Disclosure (IAPD)",
            description:
              "Independently verify our firm's registration and regulatory filings.",
            action: "Verify Registration",
            arrow: "↗",
            href: IAPD_URL,
          },
        ],
      },
      {
        id: "fiduciary",
        heading: "Fiduciary Responsibility",
        text: "GH² Investments LLC provides investment advisory services consistent with its fiduciary obligations under applicable law, including its duties of care and loyalty to advisory clients.",
      },
      {
        id: "advisory-services",
        heading: "Advisory Services",
        text: "GH² Investments LLC provides non-discretionary investment advisory services. Clients retain ultimate authority over investment decisions and responsibility for authorizing and executing transactions in their accounts.",
      },
      {
        id: "custody",
        heading: "Custody and Client Assets",
        text: "GH² Investments LLC does not maintain custody of client assets. Client assets are held at independent financial institutions selected by the client.",
      },
      {
        id: "investment-risk",
        heading: "Investment Risk",
        text: "All investments involve risk, including the possible loss of principal. Investment values may fluctuate, and past performance does not guarantee future results. No investment strategy can guarantee a profit or protect against all losses.",
      },
      {
        id: "website-info",
        heading: "Website Information",
        text: "Information presented on this website is provided for general informational and educational purposes. It does not constitute individualized investment advice or a recommendation to purchase or sell any security or investment product. An investment advisory relationship is established only through an executed investment advisory agreement.",
      },
      {
        id: "research-analytics",
        heading: "Research and Analytics",
        text: "Research, analytical tools, hypothetical illustrations and projections, where presented, are subject to assumptions and limitations. Actual results may differ materially from illustrated or projected outcomes.",
      },
      {
        id: "separate-entities",
        heading: "Separate Business Activities",
        text: "GH² Investments LLC and GH² Benefits LLC are separate legal entities. Investment advisory services provided by GH² Investments LLC are distinct from the financial planning and insurance-related services offered by GH² Benefits LLC. Applicable compensation arrangements and material conflicts of interest are described in the relevant firm disclosures.",
      },
      {
        id: "tax-legal",
        heading: "Tax and Legal Matters",
        text: "Information presented on this website is not intended to constitute legal, tax or accounting advice. Individuals should consult appropriately qualified professionals regarding their specific circumstances.",
      },
      {
        id: "privacy",
        heading: "Privacy & Data Handling",
        text: "GH² Investments LLC respects client and visitor privacy. Please do not transmit confidential personal information, account credentials or sensitive financial information through unsecured communication channels.",
      },
      {
        id: "terms",
        heading: "Website Terms of Use & Contact",
        text: "Use of this website is subject to the disclosures above. For general inquiries, contact hello@gh2investments.com.",
      },
    ],
  },
  terms: {
    title: "Terms of use",
    sections: [
      {
        id: "using-this-website",
        heading: "Using this website",
        text: "By using this website you agree to these terms. The website is provided for general information about GH² Investments and its services, and you agree to use it lawfully and respectfully.",
      },
      {
        id: "no-individual-advice",
        heading: "No individual advice",
        text: "Articles and tools on this website are for general education only. They do not take your personal circumstances into account and are not a recommendation. Speak with us before acting on anything you read here.",
      },
      {
        id: "intellectual-property",
        heading: "Intellectual property",
        text: "The text, graphics and design of this website belong to GH² Investments. You may read and share links to our articles, but you may not copy or republish them without our written permission.",
      },
      {
        id: "limitation-of-liability",
        heading: "Limitation of liability",
        text: "We work to keep this website accurate and available, but we provide it as is. To the fullest extent permitted by law, GH² Investments is not liable for losses arising from your use of the website or from reliance on its content.",
      },
      {
        id: "changes",
        heading: "Changes",
        text: "We may update these terms from time to time. The date at the top of this page shows when they last changed, and continued use of the website means you accept the updated terms.",
      },
    ],
  },
} satisfies Record<string, LegalDocument>;

export const legalPlaceholder =
  "Questions about this document are welcome: write to hello@gh2investments.com and a person will reply.";
