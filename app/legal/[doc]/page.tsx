import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { legal, legalPlaceholder, type LegalDocument } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

const linkClass =
  "font-medium text-accent underline underline-offset-4 hover:text-ink";

/** A paragraph in which an email address becomes a mail link. */
function Paragraph({ text }: { text: string }) {
  const parts = text.split(/([\w.+-]+@[\w-]+\.[\w.]+?)(?=[.,;]?(?:\s|$))/);
  return (
    <p>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <a key={part} href={`mailto:${part}`} className={linkClass}>
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </p>
  );
}

type PageProps = { params: Promise<{ doc: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(legal).map((doc) => ({ doc }));
}

async function findDocument(params: PageProps["params"]) {
  const { doc } = await params;
  if (!Object.hasOwn(legal, doc)) notFound();
  const document: LegalDocument = legal[doc as keyof typeof legal];
  return { doc, document };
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
      <PageHero
        headline={document.title}
        eyebrow={document.hero?.eyebrow}
        intro={document.hero?.intro}
        className="bg-mist"
      >
        {document.hero && (
          <p className="mt-3 font-heading text-base text-white/65 sm:text-lg">
            {document.hero.tagline}
          </p>
        )}
      </PageHero>
      <Container className="section-space grid gap-10 md:grid-cols-12 md:gap-12">
        <aside className="md:col-span-4">
          <nav
            className="border-t border-line pt-5 md:sticky md:top-24"
            aria-labelledby="legal-contents"
          >
            <h2 id="legal-contents" className="eyebrow text-gold-ink">
              Table of contents
            </h2>
            <ul className="mt-2">
              {document.sections.map(({ id, heading, toc }) => (
                <li key={id}>
                  <Link href={`#${id}`} className="nav-link text-sm text-muted">
                    {toc ?? heading}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <article className="min-w-0 border-t border-line md:col-span-7 md:col-start-6">
          {document.sections.map(
            ({ id, heading, text, eyebrow, subtitle, card, more, filings }) => (
              <section
                key={id}
                id={id}
                aria-labelledby={`${id}-heading`}
                className="border-b border-line py-7"
              >
                {eyebrow && <p className="eyebrow text-gold-ink">{eyebrow}</p>}
                <h2 id={`${id}-heading`} className={`subheading ${eyebrow ? "mt-2" : ""}`}>
                  {heading}
                </h2>
                {subtitle && <p className="mt-1 text-sm font-medium text-ink">{subtitle}</p>}
                {card && (
                  <div className="site-card mt-5 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-ink">
                      {card.label}
                    </p>
                    <p className="mt-1.5 font-medium text-ink">{card.title}</p>
                    <p className="mt-1 text-sm text-muted">
                      {card.text}
                      <a
                        href={card.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        {card.link.label}
                      </a>
                      {card.suffix}
                    </p>
                  </div>
                )}
                <div className={`grid max-w-prose gap-4 text-muted ${card ? "mt-5" : "mt-3"}`}>
                  <Paragraph text={text} />
                  {more?.map((paragraph) => (
                    <Paragraph key={paragraph} text={paragraph} />
                  ))}
                </div>
                {filings && (
                  <ul role="list" className="mt-6 grid gap-4 sm:grid-cols-2">
                    {filings.map(({ title, description, action, arrow, href }) => (
                      <li
                        key={title}
                        className="site-card flex flex-col justify-between gap-4 p-5"
                      >
                        <div>
                          <h3 className="font-heading text-lg leading-snug text-ink">{title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
                        </div>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex w-fit items-center gap-1.5 text-sm font-semibold ${linkClass}`}
                        >
                          <span>{action}</span>
                          <span aria-hidden="true">{arrow}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ),
          )}
          {!document.hero && (
            <p className="mt-7 max-w-prose text-muted">{legalPlaceholder}</p>
          )}
        </article>
      </Container>
    </>
  );
}
