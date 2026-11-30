import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { home } from "@/content/home";
import { articles } from "@/content/insights";
import { InsightsRowMotion } from "./InsightsRowMotion";

export function InsightsRow() {
  const { insights } = home;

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
          className="mt-12 grid gap-5 md:grid-cols-3 lg:gap-6"
          data-insights-cards
        >
          {articles
            .slice(0, 3)
            .map(({ slug, title, category, excerpt, image }) => (
              <li key={slug}>
                <Link
                  href={`/insights/${slug}`}
                  className="group site-card site-card-link h-full overflow-hidden"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-mist">
                    <Image
                      src={`/images/${image}.webp`}
                      alt=""
                      fill
                      sizes="(min-width: 1376px) 408px, (min-width: 768px) 33vw, 92vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 group-focus-visible:scale-105"
                    />
                  </div>
                  <div className="p-5 md:p-6">
                    <Eyebrow className="mb-3 text-cobalt">{category}</Eyebrow>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="subheading">{title}</h3>
                      <ArrowUpRight
                        aria-hidden
                        size={21}
                        className="mt-0.5 shrink-0 text-cobalt"
                      />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {excerpt}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
        </ul>
      </Container>
    </InsightsRowMotion>
  );
}
