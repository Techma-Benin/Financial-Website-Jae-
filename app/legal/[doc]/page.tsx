import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { legal, legalPlaceholder } from "@/content/legal";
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
  return pageMetadata({
    headline: document.title,
    intro: document.sections[0].text,
    path: `/legal/${doc}`,
  });
}

export default async function LegalPage({ params }: PageProps) {
  const { document } = await findDocument(params);
  return (
    <>
      <PageHero headline={document.title} className="bg-mist" />
      <Container className="section-space grid gap-10 md:grid-cols-12 md:gap-12">
        <aside className="md:col-span-4">
          <nav
            className="border-t border-line pt-5 md:sticky md:top-24"
            aria-labelledby="legal-contents"
          >
            <h2 id="legal-contents" className="eyebrow text-turquoise">
              Table of contents
            </h2>
            <ul className="mt-2">
              {document.sections.map(({ id, heading }) => (
                <li key={id}>
                  <Link href={`#${id}`} className="nav-link text-sm text-muted">
                    {heading}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <article className="min-w-0 border-t border-line md:col-span-7 md:col-start-6">
          {document.sections.map(({ id, heading, text }) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-heading`}
              className="border-b border-line py-7"
            >
              <h2 id={`${id}-heading`} className="subheading">
                {heading}
              </h2>
              <p className="mt-3 max-w-prose text-muted">{text}</p>
            </section>
          ))}
          <p className="mt-7 max-w-prose text-muted">{legalPlaceholder}</p>
        </article>
      </Container>
    </>
  );
}
