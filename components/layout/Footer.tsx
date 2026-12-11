import { ArrowUp, Mail } from "lucide-react";
import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "./Container";

const linkClass =
  "footer-link -mx-3 inline-flex min-h-9 items-center rounded-full px-3 text-[0.95rem] text-paper/75 hover:text-paper focus-visible:text-paper";

const eyebrowClass = "text-xs font-medium uppercase tracking-[0.16em] text-paper/55";

/**
 * Global footer, laid out as Jae asked in his Replit chat (Dec 2026):
 * brand left and two link columns right, full-width disclosures, a draft
 * notice, three regulatory cards, then a slim bottom row. No wordmark row
 * and no cursor grain here.
 */
export function Footer() {
  const { footer, regulatory } = site;

  return (
    <footer className="relative -mt-8 overflow-hidden bg-night pt-24 text-paper md:pt-32 [&_a:focus-visible]:outline-gold-light">
      <Container>
        <div className="grid gap-12 md:grid-cols-12">
          <div data-reveal className="md:col-span-6">
            <Link prefetch={false} href="/" className="font-heading text-3xl tracking-tight">
              {site.name}
            </Link>
            <p className="mt-5 max-w-sm font-heading text-xl leading-snug text-paper/90">
              {footer.line}
            </p>
            <p className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-gold">
              {footer.status}
            </p>
            <a
              href={`mailto:${site.contact.email}`}
              className="mt-6 inline-flex items-center gap-2.5 text-[0.95rem] text-paper/75 transition-colors hover:text-paper"
            >
              <Mail size={16} aria-hidden />
              {site.contact.email}
            </a>
          </div>
          <div data-stagger className="grid grid-cols-2 gap-8 md:col-span-6 md:justify-items-end">
            {site.footerGroups.map((group) => (
              <nav aria-label={group.title} key={group.title}>
                <h2 className={`${eyebrowClass} mb-3`}>{group.title}</h2>
                <ul>
                  {group.links.map(({ href, label }) => (
                    <li key={href}>
                      <Link prefetch={false} href={href} className={linkClass}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <section
          aria-labelledby="footer-disclosures"
          className="mt-16 border-t border-paper/15 pt-10"
        >
          <div data-reveal className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 id="footer-disclosures" className={eyebrowClass}>
              {footer.disclosuresTitle}
            </h2>
            <p className="text-sm text-gold">{footer.disclosuresFlag}</p>
          </div>
          <div data-stagger className="mt-6 grid gap-4 text-[0.92rem] leading-relaxed text-paper/72">
            {site.disclosure.map(({ title, text }) => (
              <p key={title}>
                <span className="font-semibold text-paper">{title}.</span> {text}
              </p>
            ))}
          </div>
          <p
            data-reveal
            className="mt-8 rounded-xl border-l-4 border-gold bg-paper/[0.06] px-5 py-4 text-[0.92rem] text-paper/80"
          >
            <span className="font-semibold text-gold">Draft language.</span> {site.disclosureNote}
          </p>
        </section>

        <section
          aria-labelledby="footer-regulatory"
          className="mt-14 border-t border-paper/15 pt-10"
        >
          <p data-reveal className={eyebrowClass}>{regulatory.label}</p>
          <div data-reveal className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="footer-regulatory" className="font-heading text-3xl tracking-tight">
              {regulatory.title}
            </h2>
            <p className="text-sm text-paper/60">{regulatory.empty}</p>
          </div>
          <ul role="list" data-stagger className="mt-7 grid gap-4 md:grid-cols-[1fr_1fr_1.45fr]">
            {regulatory.items.map(({ label, text }, index) => {
              const last = index === regulatory.items.length - 1;
              return (
                <li
                  key={label}
                  className="footer-card flex gap-5 rounded-lg border border-paper/12 bg-paper/[0.05] p-5"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.7rem] font-medium uppercase tracking-[0.16em] text-gold-light">
                      {label}
                    </p>
                    <p className="mt-2 font-medium text-paper">{text}</p>
                    <p className="mt-1.5 text-sm text-paper/60">{regulatory.details[index]}</p>
                  </div>
                  {last && (
                    <div className="grid w-28 shrink-0 place-content-center rounded-lg border border-dashed border-paper/30 p-3 text-center">
                      <p className="text-[0.65rem] uppercase tracking-[0.14em] text-paper/55">
                        {regulatory.badge.label}
                      </p>
                      <p className="mt-1 text-sm text-paper/85">{regulatory.badge.text}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-sm text-paper/55">{regulatory.note}</p>
        </section>

        <div className="mt-12 flex flex-col gap-3 border-t border-paper/15 py-7 text-sm text-paper/60 md:flex-row md:items-center md:justify-between">
          <p>{site.copyright}</p>
          <p>{footer.bottomNote}</p>
          <a
            href="#main-content"
            className="group inline-flex items-center gap-1.5 text-paper/75 transition-colors hover:text-paper"
          >
            {footer.backToTop}
            <ArrowUp
              size={15}
              aria-hidden
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </Container>
    </footer>
  );
}
