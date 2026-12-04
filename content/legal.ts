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
        text: "For any question about this policy, write to hello@gh2investments.com.",
      },
    ],
  },
  disclosures: {
    title: "Disclosures",
    sections: [
      {
        id: "advisory-services",
        heading: "Advisory services",
        text: "GH² Investments is a planned advisory brand and is not yet active. No advisory services are currently offered, and nothing on this website is an offer of services. All regulatory and disclosure language is draft copy pending review by qualified counsel and compliance professionals.",
      },
      {
        id: "regulatory-registration",
        heading: "Regulatory registration",
        text: "GH² Investments is not currently registered or active, and this website does not assert any registration. Form ADV, Form CRS and any regulator or BrokerCheck links will be added only after review by counsel and compliance.",
      },
      {
        id: "conflicts-of-interest",
        heading: "Conflicts of interest",
        text: "Potential conflicts of interest, custody arrangements and affiliations will be disclosed in writing before any engagement.",
      },
      {
        id: "fees",
        heading: "Fees",
        text: "No fee schedule exists yet. Fees will be disclosed in writing before any engagement.",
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
