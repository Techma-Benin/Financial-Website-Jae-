import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { InsightCard } from "@/components/ui/InsightCard";
import { home } from "@/content/home";
import { getInsights } from "@/lib/insights";
import { InsightsRowMotion } from "./InsightsRowMotion";

export async function InsightsRow() {
  const { insights } = home;
  const articles = (await getInsights()).slice(0, 3);

  return (
    <InsightsRowMotion>
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
          <div>
            <Eyebrow className="mb-5 text-cobalt">{insights.eyebrow}</Eyebrow>
            <Headline
              id="insights-heading"
              text={insights.headline}
              className="heading"
            />
            <p className="body-large mt-4 text-muted">{insights.intro}</p>
          </div>
          <ButtonLink href="/insights" variant="secondary">
            {insights.link}
          </ButtonLink>
        </div>

        <ul
          role="list"
          className="mt-12 grid gap-5 md:grid-cols-3 lg:gap-6"
          data-insights-cards
        >
          {articles.map(({ metadata }) => (
            <li key={metadata.slug}>
              <InsightCard article={metadata} heading="h3" />
            </li>
          ))}
        </ul>
      </Container>
    </InsightsRowMotion>
  );
}
