import type { Metadata } from "next";
import { LandingLab } from "@/components/landing-lab/LandingLab";
import { getInsights } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Landing lab",
  description: "Internal page to compare full landing page iterations.",
  robots: { index: false, follow: false },
};

export default async function LandingLabPage() {
  const articles = await getInsights();
  const insights = articles.map(({ metadata: m }) => ({
    title: m.title,
    slug: m.slug,
    excerpt: m.excerpt,
    category: m.category,
    date: m.date,
    readingTime: m.readingTime,
    image: `/images/${m.image}.webp`,
  }));
  return <LandingLab insights={insights} />;
}
