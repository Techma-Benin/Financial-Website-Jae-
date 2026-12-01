"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";

export function MobileMenu({ pathname }: { pathname: string }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label="Open menu"
        className="grid size-11 place-items-center rounded-full border border-current lg:hidden"
      >
        <Menu size={21} aria-hidden />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-night/40" />
        <Dialog.Content
          className="mobile-menu fixed inset-0 z-[60] overflow-y-auto bg-paper px-[var(--gutter)] pb-10 pt-4 text-ink"
          data-lenis-prevent
          aria-describedby={undefined}
        >
          <div className="flex items-center justify-between gap-4">
            <Dialog.Title className="text-xl font-semibold tracking-tight">
              {site.name}
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close menu"
              className="grid size-11 place-items-center rounded-full border border-line"
            >
              <X size={22} aria-hidden />
            </Dialog.Close>
          </div>
          <nav aria-label="Mobile navigation" className="mt-12 grid gap-1">
            {[...site.nav, site.client].map(({ label, href }, index) => (
              <Dialog.Close asChild key={href}>
                <Link
                  prefetch={false}
                  href={href}
                  aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined}
                  className="mobile-nav-link nav-link border-b border-line py-3 text-2xl font-semibold transition-colors hover:bg-gold-soft focus-visible:bg-gold-soft aria-[current=page]:bg-gold-soft"
                  style={{ animationDelay: `${index * 45}ms` }}
                >
                  {label}
                </Link>
              </Dialog.Close>
            ))}
            <Dialog.Close asChild>
              <ButtonLink href={site.hello.href} className="mt-6 w-fit">
                {site.hello.label}
              </ButtonLink>
            </Dialog.Close>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
