"use client";

import type { ReactNode } from "react";

/**
 * The text block of a hero. Real HTML text (readable, selectable, indexed),
 * always above the 3D scene.
 */
export function HeroCopy({
  eyebrow = null,
  title,
  lead,
  primary = "Start a conversation",
  secondary,
  align = "left",
  className = "",
  children,
  light = false,
}: {
  light?: boolean;
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  primary?: string | null;
  secondary?: string;
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
}) {
  const centered = align === "center";
  return (
    <div
      className={`hero-copy relative z-10 flex flex-col ${centered ? "items-center text-center" : "items-start"} ${className}`}
    >
      {eyebrow ? (
        <p className={`mb-5 text-[12px] font-semibold tracking-[0.24em] uppercase ${light ? "text-[#6b5a3e]" : "text-gold"}`}>{eyebrow}</p>
      ) : null}
      <h1
        className={`font-heading text-[clamp(2.6rem,5.6vw,5.4rem)] leading-[0.98] tracking-[-0.02em] ${centered ? "max-w-[16ch]" : "max-w-[13ch]"}`}
      >
        {title}
      </h1>
      {lead ? (
        <p className={`mt-6 max-w-[34rem] text-[clamp(1.02rem,1.3vw,1.2rem)] leading-relaxed opacity-85`}>{lead}</p>
      ) : null}
      {children}
      {primary ? (
        <div className={`mt-9 flex flex-wrap gap-3 ${centered ? "justify-center" : ""}`}>
          <a
            href="/say-hello"
            className={`group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-colors ${light ? "bg-[#151515] text-[#f6f2ea] hover:bg-[#333]" : "bg-gold text-night hover:bg-gold-light"}`}
          >
            {primary}
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
          {secondary ? (
            <a
              href="/gh2-edge"
              className="inline-flex items-center rounded-full border border-current/30 px-6 py-3.5 text-[15px] font-semibold transition-colors hover:border-current/70"
            >
              {secondary}
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/** The regulatory line every hero keeps visible. Never animated. */
export function HeroLegal({ className = "" }: { className?: string }) {
  return (
    <p className={`relative z-10 max-w-[40rem] text-[12.5px] leading-relaxed opacity-70 ${className}`}>
      GH² Investments is a planned advisory brand and is not yet active. No advisory services are currently offered.
    </p>
  );
}

/** Standard layout: copy on the left, legal line at the bottom left. */
export function LeftLayout({ children, legal = true, light = false }: { children: ReactNode; legal?: boolean; light?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col justify-end px-[var(--gutter)] pt-28 pb-24 md:justify-center md:pb-10">
      <div className={`absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t to-transparent md:hidden ${light ? "from-[#efeae1] via-[#efeae1]/85" : "from-[#0b1524] via-[#0b1524]/80"}`} />
      <div className="pointer-events-auto relative">{children}</div>
      {legal ? <HeroLegal className="pointer-events-auto mt-8 md:absolute md:bottom-8 md:mt-0" /> : null}
    </div>
  );
}
