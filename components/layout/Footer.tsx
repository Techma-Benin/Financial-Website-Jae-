import { Mail } from "lucide-react";
import Link from "next/link";
import { FooterWordmarkMotion } from "@/components/motion/FooterWordmarkMotion";
import { site } from "@/content/site";
import { Container } from "./Container";

const linkClass =
  "-mx-3 inline-flex min-h-10 items-center rounded-full px-3 text-[0.95rem] text-paper/75 hover:bg-mist hover:text-ink focus-visible:bg-mist focus-visible:text-ink";

export function Footer() {
  return (
    <footer className="relative -mt-8 overflow-hidden bg-night pt-24 text-paper md:pt-32 [&_a:focus-visible]:outline-gold-light">
      <Container>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              prefetch={false}
              href="/"
              className="font-heading text-3xl font-semibold tracking-tight"
            >
              {site.name}
            </Link>
            <p className="mt-4 max-w-xs text-paper/75">{site.footerLine}</p>
            <ul className="mt-7 grid gap-3 text-[0.95rem] text-paper/75">
              <li className="flex items-center gap-3">
                <Mail size={17} aria-hidden className="text-paper" />
                <a
                  href={`mailto:${site.contact.email}`}
                  className="transition-colors hover:text-white"
                >
                  {site.contact.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7 md:pl-10">
            {site.footerGroups.map((group) => (
              <nav aria-label={group.title} key={group.title}>
                <h2 className="mb-3 font-medium">{group.title}</h2>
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

        <div className="mt-14 grid gap-10 border-t border-paper/20 pt-10 md:grid-cols-12 md:gap-12">
          <section
            data-reveal
            aria-labelledby="footer-regulatory"
            className="md:col-span-5"
          >
            <h2 id="footer-regulatory" className="font-medium text-paper">
              Regulatory resources
            </h2>
            <p className="mt-1 text-sm text-paper/60">
              Reserved placeholders, not yet active
            </p>
            <ul
              role="list"
              data-stagger
              className="mt-4 grid list-disc gap-2.5 pl-5 text-[0.95rem] text-paper/85 marker:text-gold"
            >
              {site.regulatory.items.map(({ label, text }) => (
                <li key={label} className="pl-1">
                  <span className="font-medium text-paper">{label}</span>
                  <span className="block text-paper/65">{text}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            data-reveal
            aria-labelledby="footer-disclosures"
            className="md:col-span-7"
          >
            <h2 id="footer-disclosures" className="font-medium text-paper">
              Important disclosures
            </h2>
            <p className="mt-1 text-sm text-paper/60">Draft, pending legal review</p>
            <ul
              role="list"
              data-stagger
              className="mt-4 grid list-disc gap-2.5 pl-5 text-[0.95rem] leading-relaxed text-paper/80 marker:text-gold"
            >
              {site.disclosure.map(({ title, text }) => (
                <li key={title} className="pl-1">
                  <span className="font-medium text-paper">{title}.</span> {text}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-paper/20 pt-6 text-sm text-paper/65 md:flex-row md:justify-between">
          <p>{site.copyright}</p>
          <p className="max-w-xl md:text-right">{site.regulatory.note}</p>
        </div>
      </Container>
      <FooterWordmarkMotion />
    </footer>
  );
}
