import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { SayHelloBand } from "@/components/sections/SayHelloBand";
import { InsightCard } from "@/components/ui/InsightCard";
import { insightImageDescriptions } from "@/content/insights";
import { getInsights } from "@/lib/insights";
import { pageMetadata } from "@/lib/metadata";
import styles from "./Article.module.css";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

const formatDate = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "UTC",
});

export async function generateStaticParams() {
  const articles = await getInsights();
  return articles.map(({ metadata }) => ({ slug: metadata.slug }));
}

async function findArticle(params: PageProps["params"]) {
  const { slug } = await params;
  const articles = await getInsights();
  return articles.find(({ metadata }) => metadata.slug === slug) ?? notFound();
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { metadata } = await findArticle(params);
  const { title, excerpt, slug, date } = metadata;
  const base = pageMetadata({
    headline: title,
    intro: excerpt,
    path: `/insights/${slug}`,
  });

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: date,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { content, metadata } = await findArticle(params);
  const { title, excerpt, category, date, readingTime, image, slug } = metadata;
  const related = (await getInsights())
    .map(({ metadata }) => metadata)
    .filter((article) => article.slug !== slug)
    .sort(
      (a, b) =>
        Number(b.category === category) - Number(a.category === category),
    )
    .slice(0, 3);

  return (
    <>
      <article>
        <PageHero headline={title} intro={excerpt}>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 text-sm text-white/75">
            <span>{category}</span>
            <span aria-hidden>·</span>
            <time dateTime={date}>{formatDate.format(new Date(date))}</time>
            <span aria-hidden>·</span>
            <span>{readingTime} min read</span>
          </p>
        </PageHero>
        <Container>
          <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-mist md:aspect-[21/9]">
            <Image
              src={`/images/${image}.webp`}
              alt={insightImageDescriptions[image]}
              fill
              sizes="(min-width: 1376px) 1248px, 92vw"
              className="object-cover"
            />
          </div>
          <div className={styles.prose}>{content}</div>
        </Container>
      </article>
      {related.length > 0 && (
        <section
          aria-labelledby="related-insights-heading"
          className="section-space bg-mist"
        >
          <Container>
            <h2 id="related-insights-heading" className="heading">
              Related insights
            </h2>
            <ul role="list" className="mt-8 grid gap-5 md:grid-cols-3 lg:gap-6">
              {related.map((article) => (
                <li key={article.slug}>
                  <InsightCard article={article} heading="h3" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
      <SayHelloBand />
    </>
  );
}
