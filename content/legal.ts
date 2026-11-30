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
        text: "This section will describe the information collected when you use this website or contact the firm.",
      },
      {
        id: "how-we-use-it",
        heading: "How we use it",
        text: "This section will explain the purposes for which the firm uses information collected through this website.",
      },
      {
        id: "how-we-protect-it",
        heading: "How we protect it",
        text: "This section will describe how the firm handles and protects personal information.",
      },
      {
        id: "your-choices",
        heading: "Your choices",
        text: "This section will outline the choices available to you about your information and how to make a request.",
      },
      {
        id: "contact",
        heading: "Contact",
        text: "This section will provide contact details for questions about privacy.",
      },
    ],
  },
  disclosures: {
    title: "Disclosures",
    sections: [
      {
        id: "advisory-services",
        heading: "Advisory services",
        text: "This section will describe the scope of the firm's advisory services and where to find more information.",
      },
      {
        id: "regulatory-registration",
        heading: "Regulatory registration",
        text: "This section will provide the firm's applicable registration details and related documents.",
      },
      {
        id: "conflicts-of-interest",
        heading: "Conflicts of interest",
        text: "This section will describe relevant conflicts of interest and the firm's approach to addressing them.",
      },
      {
        id: "fees",
        heading: "Fees",
        text: "This section will describe how fees are determined and where to find the terms that apply.",
      },
      {
        id: "important-information",
        heading: "Important information",
        text: "This section will identify other disclosures and documents relevant to the firm's services.",
      },
    ],
  },
  terms: {
    title: "Terms of use",
    sections: [
      {
        id: "using-this-website",
        heading: "Using this website",
        text: "This section will describe the terms that apply to browsing and using this website.",
      },
      {
        id: "no-individual-advice",
        heading: "No individual advice",
        text: "This section will explain the purpose of the information on this website and how it relates to individual advice.",
      },
      {
        id: "intellectual-property",
        heading: "Intellectual property",
        text: "This section will describe ownership of website materials and how they may be used.",
      },
      {
        id: "limitation-of-liability",
        heading: "Limitation of liability",
        text: "This section will set out the applicable limitations related to use of the website.",
      },
      {
        id: "changes",
        heading: "Changes",
        text: "This section will explain how updates to these terms will appear on the website.",
      },
    ],
  },
} satisfies Record<string, LegalDocument>;

export const legalPlaceholder =
  "{{Final text to be provided by Jae O Financial.}}";
