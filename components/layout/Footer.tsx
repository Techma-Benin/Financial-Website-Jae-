import { Mail, MapPin, Phone } from "lucide-react";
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
              <li className="flex items-center gap-3">
                <Phone size={17} aria-hidden className="text-paper" />
                <a
                  href={`tel:${site.contact.phone.replace(/[^\d]/g, "")}`}
                  className="transition-colors hover:text-white"
                >
                  {site.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={17} aria-hidden className="text-paper" />
                {site.contact.location}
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

        <div className="mt-14 border-t border-paper/20 pt-6 text-xs leading-relaxed text-paper/65">
          <p className="max-w-4xl">{site.disclosure}</p>
          <p className="mt-4">{site.copyright}</p>
        </div>
      </Container>
      <FooterWordmarkMotion />
    </footer>
  );
}
