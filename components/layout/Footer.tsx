import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="bg-night pb-7 pt-16 text-paper md:pt-20">
      <Container>
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-12 md:gap-8">
          <div className="col-span-2 md:col-span-5">
            <Link
              prefetch={false}
              href="/"
              className="text-2xl font-semibold tracking-tight"
            >
              {site.name}
            </Link>
            <p className="mt-3 max-w-xs text-line">{site.footerLine}</p>
            <address className="mt-5 grid gap-1 break-all text-sm not-italic text-line">
              <span>{site.contact.email}</span>
              <span>{site.contact.phone}</span>
              <span>{site.contact.location}</span>
            </address>
          </div>
          {site.footerGroups.map((group, index) => (
            <nav
              aria-label={group.title}
              key={group.title}
              className={index === 0 ? "md:col-span-3" : "md:col-span-2"}
            >
              <h2 className="eyebrow mb-2">{group.title}</h2>
              <ul>
                {group.links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      prefetch={false}
                      href={href}
                      className="nav-link text-sm text-line"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 border-t border-line/25 pt-7 text-xs leading-relaxed text-line">
          <p className="max-w-4xl">{site.disclosure}</p>
          <p className="mt-5">{site.copyright}</p>
        </div>
      </Container>
    </footer>
  );
}
