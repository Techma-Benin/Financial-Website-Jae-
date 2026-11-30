import type { MetadataRoute } from "next";
import { legal } from "@/content/legal";
import { site } from "@/content/site";
import { getInsights } from "@/lib/insights";
import { siteUrl } from "@/lib/metadata";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getInsights();
  const paths = [
    "/",
    ...site.nav.map(({ href }) => href),
    site.hello.href,
    ...articles.map(({ metadata }) => `/insights/${metadata.slug}`),
    ...Object.keys(legal).map((doc) => `/legal/${doc}`),
  ];

  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
