"use client";

import dynamic from "next/dynamic";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import type { Insight } from "./data";

const loading = () => <div className="h-svh w-full bg-paper" />;

type PageProps = { insights: Insight[] };

/** The full landing page iterations under review. Each one loads only when shown. */
const PAGES = [
  { id: "clarte", name: "A · Clarté", C: dynamic<PageProps>(() => import("./pages/Clarte"), { ssr: false, loading }) },
  { id: "editorial", name: "B · Éditorial", C: dynamic<PageProps>(() => import("./pages/Editorial"), { ssr: false, loading }) },
  { id: "produit", name: "C · Produit", C: dynamic<PageProps>(() => import("./pages/Produit"), { ssr: false, loading }) },
  { id: "cinetique", name: "D · Cinétique", C: dynamic<PageProps>(() => import("./pages/Cinetique"), { ssr: false, loading }) },
  { id: "bureau", name: "E · Bureau", C: dynamic<PageProps>(() => import("./pages/Bureau"), { ssr: false, loading }) },
] as const;

export function LandingLab({ insights }: PageProps) {
  const [index, setIndex] = useState(0);
  const [menu, setMenu] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const v = Number(new URLSearchParams(window.location.search).get("v"));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL is only readable after hydration
    if (v >= 1 && v <= PAGES.length) setIndex(v - 1);
  }, []);

  const go = useCallback(
    (next: number) => {
      const i = (next + PAGES.length) % PAGES.length;
      setIndex(i);
      setMenu(false);
      const url = new URL(window.location.href);
      url.searchParams.set("v", String(i + 1));
      window.history.replaceState(null, "", url);
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    [lenis],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, [contenteditable]")) return;
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  const Page = PAGES[index].C;

  return (
    <>
      <Page key={PAGES[index].id} insights={insights} />

      <nav
        aria-label="Landing page versions"
        className="fixed bottom-4 left-1/2 z-[60] -translate-x-1/2 font-sans text-[14px] text-[#f4efe4] md:right-5 md:bottom-5 md:left-auto md:translate-x-0"
      >
        {menu ? (
          <ol className="absolute bottom-full left-1/2 mb-3 grid w-[min(92vw,320px)] -translate-x-1/2 gap-1 rounded-2xl border border-white/10 bg-[#0b1524]/92 p-2 shadow-2xl backdrop-blur-xl md:right-0 md:left-auto md:translate-x-0">
            {PAGES.map((p, i) => (
              <li key={p.id}>
                <button
                  onClick={() => go(i)}
                  className={`w-full rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/10 ${i === index ? "bg-white/10 text-gold" : ""}`}
                >
                  {p.name}
                </button>
              </li>
            ))}
          </ol>
        ) : null}
        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-[#0b1524]/88 p-1.5 shadow-2xl backdrop-blur-xl">
          <button onClick={() => go(index - 1)} aria-label="Previous version" className="grid size-10 place-items-center rounded-full hover:bg-white/10">
            ←
          </button>
          <button
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            className="flex min-w-[11rem] items-center justify-center gap-3 rounded-full px-4 py-2.5 hover:bg-white/10"
          >
            <span className="tabular-nums text-gold">
              {index + 1} / {PAGES.length}
            </span>
            <span className="truncate">{PAGES[index].name}</span>
          </button>
          <button onClick={() => go(index + 1)} aria-label="Next version" className="grid size-10 place-items-center rounded-full hover:bg-white/10">
            →
          </button>
        </div>
      </nav>
    </>
  );
}
