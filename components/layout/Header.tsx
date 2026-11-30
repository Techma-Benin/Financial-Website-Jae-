"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, gsapEaseOut, useGSAP } from "@/lib/gsap";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "./Container";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const header = ref.current;
      if (!header) return;
      const media = gsap.matchMedia();
      media.add(
        {
          animate: "(prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const animate = Boolean(context.conditions?.animate);
          let previous = Math.max(0, window.scrollY);
          header.dataset.scrolled = String(previous > 40);
          header.dataset.hidden = "false";

          if (animate) {
            gsap.from(header, {
              translate: "0 -100%",
              duration: 0.6,
              ease: gsapEaseOut,
              clearProps: "translate",
            });
          }
          const update = () => {
            const y = Math.max(0, window.scrollY);
            header.dataset.scrolled = String(y > 40);
            if (y === previous) return;
            header.dataset.hidden = String(animate && y > 40 && y > previous);
            previous = y;
          };
          window.addEventListener("scroll", update, { passive: true });
          return () => window.removeEventListener("scroll", update);
        },
      );
      return () => media.revert();
    },
    { scope: ref },
  );

  return (
    <header
      ref={ref}
      data-contrast={pathname === "/gh2-edge" ? "light" : undefined}
      className="site-header fixed inset-x-0 top-0 z-40 border-b border-transparent"
    >
      <Container className="flex min-h-[var(--header-height)] items-center justify-between gap-3">
        <Link
          prefetch={false}
          href="/"
          className="shrink-0 py-2 text-xl font-semibold leading-none tracking-tight sm:text-2xl"
        >
          {site.name}
        </Link>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 text-sm font-semibold lg:flex xl:gap-8"
        >
          {site.nav.map(({ label, href }) => (
            <Link
              prefetch={false}
              href={href}
              key={href}
              aria-current={
                pathname === href || pathname.startsWith(href + "/")
                  ? "page"
                  : undefined
              }
              className="nav-link whitespace-nowrap"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden shrink-0 items-center gap-4 text-sm font-semibold lg:flex xl:gap-6">
          <Link
            prefetch={false}
            href={site.client.href}
            className="nav-link"
            aria-current={pathname.startsWith("/client") ? "page" : undefined}
          >
            {site.client.label}
          </Link>
          <ButtonLink
            href={site.hello.href}
            aria-current={pathname === site.hello.href ? "page" : undefined}
          >
            {site.hello.label}
          </ButtonLink>
        </div>
        <MobileMenu pathname={pathname} />
      </Container>
    </header>
  );
}
