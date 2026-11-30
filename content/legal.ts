type LegalDocument = {
  title: string;
  sections: readonly { id: string; heading: string; text: string }[];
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
        text: "For any question about this policy, write to hello@jaeofinancial.com or call (617) 555-0148.",
      },
    ],
  },
  disclosures: {
    title: "Disclosures",
    sections: [
      {
        id: "advisory-services",
        heading: "Advisory services",
        text: "Jae O Financial provides financial planning and investment advisory services to individuals, families and business owners. A full description of our services, fees and practices is set out in our Form ADV Part 2A, available on request.",
      },
      {
        id: "regulatory-registration",
        heading: "Regulatory registration",
        text: "Jae O Financial is a registered investment adviser. Registration does not imply a certain level of skill or training. Our Form ADV Part 2A and Form CRS are available on request.",
      },
      {
        id: "conflicts-of-interest",
        heading: "Conflicts of interest",
        text: "We do not accept commissions, referral fees or other payments from product providers. Where a conflict could arise, we disclose it in writing before giving advice and put your interest first.",
      },
      {
        id: "fees",
        heading: "Fees",
        text: "Fees are agreed in writing before work begins. Planning clients pay a flat annual fee, and clients who use our investment management pay a declining percentage of assets. Full terms are in your advisory agreement.",
      },
      {
        id: "important-information",
        heading: "Important information",
        text: "The content of this website is general information and is not individual investment, tax or legal advice. Past performance does not guarantee future results, and all investing involves risk, including the possible loss of principal.",
      },
    ],
  },
  terms: {
    title: "Terms of use",
    sections: [
      {
        id: "using-this-website",
        heading: "Using this website",
        text: "By using this website you agree to these terms. The website is provided for general information about Jae O Financial and its services, and you agree to use it lawfully and respectfully.",
      },
      {
        id: "no-individual-advice",
        heading: "No individual advice",
        text: "Articles and tools on this website are for general education only. They do not take your personal circumstances into account and are not a recommendation. Speak with us before acting on anything you read here.",
      },
      {
        id: "intellectual-property",
        heading: "Intellectual property",
        text: "The text, graphics and design of this website belong to Jae O Financial. You may read and share links to our articles, but you may not copy or republish them without our written permission.",
      },
      {
        id: "limitation-of-liability",
        heading: "Limitation of liability",
        text: "We work to keep this website accurate and available, but we provide it as is. To the fullest extent permitted by law, Jae O Financial is not liable for losses arising from your use of the website or from reliance on its content.",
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
  "Questions about this document are welcome: write to hello@jaeofinancial.com and a person will reply.";
