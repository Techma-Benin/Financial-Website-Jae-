import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "./Container";

const linkClass =
  "-mx-3 inline-flex min-h-10 items-center rounded-full px-3 text-[0.95rem] text-white/65 transition-colors duration-300 hover:bg-white/10 hover:text-white";

export function Footer() {
  return (
    <footer className="sticky bottom-0 z-0 overflow-hidden bg-night pt-20 text-white md:pt-28">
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
            <p className="mt-4 max-w-xs text-white/65">{site.footerLine}</p>
            <ul className="mt-7 grid gap-3 text-[0.95rem] text-white/65">
              <li className="flex items-center gap-3">
                <Mail size={17} aria-hidden className="text-white" />
                <a
                  href={`mailto:${site.contact.email}`}
                  className="transition-colors hover:text-white"
                >
                  {site.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={17} aria-hidden className="text-white" />
                <a
                  href={`tel:${site.contact.phone.replace(/[^\d]/g, "")}`}
                  className="transition-colors hover:text-white"
                >
                  {site.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={17} aria-hidden className="text-white" />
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

        <div className="mt-14 border-t border-white/15 pt-6 text-xs leading-relaxed text-white/50">
          <p className="max-w-4xl">{site.disclosure}</p>
          <p className="mt-4">{site.copyright}</p>
        </div>

        <p
          aria-hidden="true"
          className="mt-10 select-none whitespace-nowrap text-center text-[clamp(3rem,11.6vw,12rem)] font-heading font-medium leading-[0.8] tracking-[-0.04em] text-white [margin-bottom:-0.08em]"
        >
          {site.name}
        </p>
      </Container>
    </footer>
  );
}
