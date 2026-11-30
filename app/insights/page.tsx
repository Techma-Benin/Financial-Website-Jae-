import { InsightsExplorer } from "@/components/sections/InsightsExplorer";
import { PageHero } from "@/components/sections/PageHero";
import { insightsHero } from "@/content/insights";
import { getInsights } from "@/lib/insights";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...insightsHero, path: "/insights" });

export default async function InsightsPage() {
  const articles = await getInsights();

  return (
    <>
      <PageHero {...insightsHero} />
      <InsightsExplorer articles={articles.map(({ metadata }) => metadata)} />
    </>
  );
}
