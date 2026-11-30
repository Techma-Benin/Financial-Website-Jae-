import type { MetadataRoute } from "next";
import { articles } from "@/content/insights";
import { legal } from "@/content/legal";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...site.nav.map(({ href }) => href),
    site.hello.href,
    ...articles.map(({ slug }) => `/insights/${slug}`),
    ...Object.keys(legal).map((doc) => `/legal/${doc}`),
  ];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
