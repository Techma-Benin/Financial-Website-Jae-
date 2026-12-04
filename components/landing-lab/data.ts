/**
 * Everything the landing iterations say, taken from the site's content files.
 * Headlines lose their italic markers: the lab shows them in plain type.
 */

import { faq as faqItems } from "@/content/faq";
import { home } from "@/content/home";
import { services as serviceList } from "@/content/services";
import { site } from "@/content/site";

const plain = (s: string) => s.replace(/\*/g, "");

export const hero = {
  headline: plain(home.hero.headline),
  lines: plain(home.hero.headline).split(/(?<=\.)\s+/) as [string, string],
  intro: home.hero.intro,
  primary: home.hero.primary,
  secondary: home.hero.secondary,
  note: home.hero.note,
};

/** The four quick links of the homepage hero, with a free 3D icon for each. */
export const quickLinks = [
  { title: "Retirement income", line: "Know when you can stop", href: "/services#retirement-planning", icon: "sun" },
  { title: "Tax planning", line: "Fewer surprises each year", href: "/services#tax-planning", icon: "calculator" },
  { title: "Social Security & Medicare", line: "Timing that fits together", href: "/services#social-security-medicare", icon: "shield" },
  { title: "Estate & legacy", line: "Protect what you build", href: "/services#estate-planning", icon: "key" },
] as const;

const expertiseIcons = ["notebook", "calculator", "umbrella", "zoom"] as const;
export const expertise = {
  headline: plain(home.expertise.headline),
  intro: home.expertise.intro,
  cards: home.expertise.cards.map((c, i) => ({ ...c, icon: expertiseIcons[i] })),
};

const serviceIcons: Record<string, Icon> = {
  "financial-planning": "target",
  "investment-management": "wallet",
  "retirement-planning": "sun",
  "tax-planning": "calculator",
  "estate-planning": "key",
  "social-security-medicare": "shield",
};
export const services = {
  headline: plain(home.services.headline),
  intro: home.services.intro,
  link: home.services.link,
  items: serviceList.map((s) => ({
    title: s.title,
    slug: s.slug,
    short: s.short,
    image: `/images/${s.image}.webp`,
    icon: serviceIcons[s.slug] ?? "target",
  })),
};

const stepIcons = ["chat", "folder", "file", "lock", "calendar"] as const;
export const process = {
  headline: plain(home.process.headline),
  steps: home.process.steps.map((s, i) => ({ ...s, icon: stepIcons[i] })),
};

export const meet = {
  headline: plain(home.meet.headline),
  intro: home.meet.intro,
  quote: home.meet.quote,
  pillars: home.meet.pillars,
  link: home.meet.link,
  image: "/images/near-window.webp",
  imageAlt: home.meet.imagePlaceholder,
};

export const insightsCopy = {
  headline: plain(home.insights.headline),
  intro: home.insights.intro,
  link: home.insights.link,
};

export const faq = {
  headline: plain(home.faq.headline),
  items: faqItems,
};

export const band = {
  headline: plain(home.band.headline),
  text: home.band.text,
  button: home.band.button,
};

export const links = {
  hello: site.hello.href,
  services: "/services",
  about: "/who-we-are",
  insights: "/insights",
};

/** Required line: GH² is a planned brand, not yet active. */
export const legal = "GH² Investments is a planned advisory brand and is not yet active. No advisory services are currently offered.";

export type Insight = {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: number;
  image: string;
};

export type Icon =
  | "shield" | "calculator" | "umbrella" | "notebook" | "sun" | "chart" | "key" | "lock" | "calendar"
  | "chat" | "folder" | "file" | "target" | "zoom" | "wallet" | "heart" | "clock" | "tick" | "puzzle"
  | "travel" | "bulb" | "mail" | "money-bag" | "map-pin" | "leaf" | "chess";

/** Path of a free 3dicons.co icon (CC0), downloaded into public/landing-lab/icons. */
export function iconSrc(name: Icon, style: "premium" | "clay" | "color" = "premium", angle: "dynamic" | "front" = "dynamic") {
  return `/landing-lab/icons/${name}-${style}-${angle}.webp`;
}
