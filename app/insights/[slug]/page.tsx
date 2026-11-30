import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { articles } from "@/content/insights";
import { pageMetadata } from "@/lib/metadata";

type PageProps = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

async function findArticle(params: PageProps["params"]) {
  const { slug } = await params;
  return articles.find((article) => article.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps) {
  const { title, excerpt, slug } = await findArticle(params);
  return pageMetadata({
    headline: title,
    intro: excerpt,
    path: `/insights/${slug}`,
  });
}

export default async function ArticlePage({ params }: PageProps) {
  const { title, excerpt, category } = await findArticle(params);
  return <PageHero headline={title} intro={excerpt} eyebrow={category} />;
}
