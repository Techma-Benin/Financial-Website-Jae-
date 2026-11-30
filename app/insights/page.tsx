import { PageHero } from "@/components/sections/PageHero";
import { insightsHero } from "@/content/insights";
import { pageMetadata } from "@/lib/metadata";

const hero = insightsHero;

export const metadata = pageMetadata({ ...hero, path: "/insights" });

export default function InsightsPage() {
  return <PageHero {...hero} />;
}
