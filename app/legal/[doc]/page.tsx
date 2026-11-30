import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { legal } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

type PageProps = { params: Promise<{ doc: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(legal).map((doc) => ({ doc }));
}

async function findDocument(params: PageProps["params"]) {
  const { doc } = await params;
  if (!Object.hasOwn(legal, doc)) notFound();
  return { doc, document: legal[doc as keyof typeof legal] };
}

export async function generateMetadata({ params }: PageProps) {
  const { doc, document } = await findDocument(params);
  return pageMetadata({ headline: document.title, path: `/legal/${doc}` });
}

export default async function LegalPage({ params }: PageProps) {
  const { document } = await findDocument(params);
  return <PageHero headline={document.title} />;
}
