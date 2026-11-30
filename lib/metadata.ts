import type { Metadata } from "next";
import { site } from "@/content/site";

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
);

export const siteSharingImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: `${site.name} · ${site.tagline}`,
};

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
      images: [siteSharingImage],
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
