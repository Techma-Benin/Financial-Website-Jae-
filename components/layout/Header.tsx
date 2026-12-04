"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { gsap, gsapEaseOut, useGSAP } from "@/lib/gsap";
import { ButtonLink } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  const moveTo = useCallback((link: HTMLElement | null) => {
    setPill(link ? { left: link.offsetLeft, width: link.offsetWidth } : null);
  }, []);
  const settle = useCallback(() => {
    moveTo(navRef.current?.querySelector<HTMLElement>('[aria-current="page"]') ?? null);
  }, [moveTo]);
  useLayoutEffect(() => {
    settle();
  }, [pathname, settle]);
  useEffect(() => {
    window.addEventListener("resize", settle);
    return () => window.removeEventListener("resize", settle);
  }, [settle]);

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
      <div data-site-navbar className="mx-auto flex min-h-14 max-w-[86rem] items-center justify-between gap-3 rounded-2xl border border-black/5 bg-white/80 py-1.5 pl-5 pr-2 text-ink shadow-[0_8px_30px_rgb(14_26_43/0.08)] backdrop-blur-xl">
        <Link
          prefetch={false}
          href="/"
          className="font-heading shrink-0 py-2 text-2xl font-semibold leading-none tracking-tight"
        >
          {site.name}
        </Link>
        <nav
          ref={navRef}
          aria-label="Main navigation"
          onMouseLeave={settle}
          className="relative hidden items-center gap-1 text-[0.95rem] font-medium lg:flex"
        >
          <span
            aria-hidden="true"
            className="nav-pill"
            style={{
              left: pill?.left ?? 0,
              width: pill?.width ?? 0,
              opacity: pill ? 1 : 0,
            }}
          />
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
              onMouseEnter={(event) => moveTo(event.currentTarget)}
              onFocus={(event) => moveTo(event.currentTarget)}
              onBlur={settle}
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
