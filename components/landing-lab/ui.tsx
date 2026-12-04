"use client";

import { Plus } from "lucide-react";
import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { iconSrc, type Icon } from "./data";

/** A free 3D icon (3dicons.co, CC0). Decorative: the text next to it carries the meaning. */
export function Icon3D({
  name,
  style = "premium",
  angle = "dynamic",
  size = 96,
  className = "",
  css,
}: {
  name: Icon;
  style?: "premium" | "clay" | "color";
  angle?: "dynamic" | "front";
  size?: number;
  className?: string;
  css?: CSSProperties;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small decorative webp, sized by CSS
    <img
      src={iconSrc(name, style, angle)}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      loading="lazy"
      draggable={false}
      className={`pointer-events-none select-none ${className}`}
      style={{ width: size, height: size, ...css }}
    />
  );
}

/** An accordion item list: one open at a time. */
export function Accordion({
  items,
  tone = "light",
  itemClassName = "",
}: {
  items: readonly { id: string; title: string; text: string }[];
  tone?: "light" | "dark";
  itemClassName?: string;
}) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  const base = useId();
  return (
    <div className="grid gap-3">
      {items.map((it) => {
        const isOpen = open === it.id;
        const panel = `${base}-${it.id}`;
        return (
          <div
            key={it.id}
            className={`rounded-2xl border transition-colors ${
              tone === "light" ? (isOpen ? "border-ink/20 bg-white" : "border-ink/10 bg-white/60") : isOpen ? "border-white/25 bg-white/10" : "border-white/10 bg-white/5"
            } ${itemClassName}`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panel}
              onClick={() => setOpen(isOpen ? null : it.id)}
              className="flex w-full items-center justify-between gap-6 px-5 py-4 text-left text-[17px] font-medium md:px-6 md:py-5"
            >
              {it.title}
              <span
                className={`grid size-8 shrink-0 place-items-center rounded-full transition-transform duration-300 ${
                  tone === "light" ? "bg-ink text-white" : "bg-white text-ink"
                } ${isOpen ? "rotate-45" : ""}`}
              >
                <Plus size={16} aria-hidden />
              </span>
            </button>
            <div id={panel} role="region" className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)]" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
              <div className="overflow-hidden">
                <p className={`px-5 pb-5 leading-relaxed md:px-6 ${tone === "light" ? "text-ink/70" : "text-white/70"}`}>{it.text}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** An endless horizontal rail. Pauses for reduced motion (CSS). */
export function Marquee({
  children,
  speed = 40,
  reverse = false,
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div className={`lab-marquee overflow-hidden ${className}`}>
      <div className="lab-marquee-track flex w-max" style={{ animationDuration: `${speed}s`, animationDirection: reverse ? "reverse" : "normal" }}>
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
      <style>{`
        .lab-marquee-track { animation: lab-marquee linear infinite; }
        @keyframes lab-marquee { to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) { .lab-marquee-track { animation: none; } }
      `}</style>
    </div>
  );
}

/** "Mar 14, 2026" from an ISO date, without locale surprises. */
export function shortDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[m - 1]} ${d}, ${y}`;
}
