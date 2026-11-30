"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, gsapEaseOut, useGSAP } from "@/lib/gsap";
import { ButtonLink } from "@/components/ui/Button";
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
          header.dataset.hidden = "false";

          if (animate) {
            gsap.from(header, {
              translate: "0 -120%",
              duration: 0.7,
              ease: gsapEaseOut,
              clearProps: "translate",
            });
          }
          const update = () => {
            const y = Math.max(0, window.scrollY);
            if (y === previous) return;
            header.dataset.hidden = String(animate && y > 120 && y > previous);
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
      className="site-header fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5"
    >
      <div className="mx-auto flex min-h-14 max-w-[86rem] items-center justify-between gap-3 rounded-2xl border border-black/5 bg-white/80 py-1.5 pl-5 pr-2 text-ink shadow-[0_8px_30px_rgb(10_16_40/0.08)] backdrop-blur-xl">
        <Link
          prefetch={false}
          href="/"
          className="shrink-0 py-2 text-xl font-semibold leading-none tracking-tight"
        >
          {site.name}
        </Link>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 text-[0.95rem] font-medium lg:flex"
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
        <div className="hidden shrink-0 items-center gap-2 text-[0.95rem] font-medium lg:flex">
          <Link
            prefetch={false}
            href={site.client.href}
            className="site-button site-button--secondary"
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
      </div>
    </header>
  );
}
