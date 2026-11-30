import type { Metadata } from "next";
import { site } from "@/content/site";

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
);

export function pageMetadata({
  headline,
  intro,
  noindex,
  path,
}: {
  headline: string;
  intro?: string;
  noindex?: boolean;
  path?: string;
}): Metadata {
  const title = headline.replaceAll("*", "");
  const description = intro ?? site.footerLine;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      siteName: site.name,
      url: path,
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
