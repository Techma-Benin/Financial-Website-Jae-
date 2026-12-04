"use client";

import dynamic from "next/dynamic";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useState } from "react";

const loading = () => <div className="h-svh w-full bg-[#0b1524]" />;

/** The hero concepts still under review. Each one is loaded only when it is shown. */
export const HEROES = [
  { id: "desk-top", name: "Le bureau, vu du dessus", C: dynamic(() => import("./heroes/DeskTop"), { ssr: false, loading }) },
  { id: "aperture", name: "L'ouverture", C: dynamic(() => import("./heroes/Aperture"), { ssr: false, loading }) },
  { id: "slats", name: "Deux photos, deux mots", C: dynamic(() => import("./heroes/Slats"), { ssr: false, loading }) },
  { id: "multiplane", name: "La photo en profondeur", C: dynamic(() => import("./heroes/Multiplane"), { ssr: false, loading }) },
  { id: "dither", name: "Du flou à la netteté", C: dynamic(() => import("./heroes/Dither"), { ssr: false, loading }) },
  { id: "video", name: "La vidéo qui grandit", C: dynamic(() => import("./heroes/GrowingVideo"), { ssr: false, loading }) },
  { id: "soft-grain", name: "Grain doux", C: dynamic(() => import("./heroes/SoftGrain"), { ssr: false, loading }) },
] as const;

export function HeroLab() {
  const [index, setIndex] = useState(0);
  const [menu, setMenu] = useState(false);

  // Read ?v= on load (1-based), keep it in the URL when switching.
  useEffect(() => {
    const v = Number(new URLSearchParams(window.location.search).get("v"));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL is only readable after hydration
    if (v >= 1 && v <= HEROES.length) setIndex(v - 1);
  }, []);

  // The site's own smooth scroll (Lenis) is reused; none is created here.
  const lenis = useLenis();

  const go = useCallback((next: number) => {
    const i = (next + HEROES.length) % HEROES.length;
    setIndex(i);
    setMenu(false);
    const url = new URL(window.location.href);
    url.searchParams.set("v", String(i + 1));
    window.history.replaceState(null, "", url);
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [lenis]);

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

  const Hero = HEROES[index].C;

  return (
    <>
      <Hero key={HEROES[index].id} />

      {/* A plain section after the hero, so scroll scenes end naturally. */}
      <section className="bg-paper px-[var(--gutter)] py-32 text-ink">
        <p className="text-[12px] font-semibold tracking-[0.24em] text-gold-ink uppercase">Section suivante</p>
        <p className="mt-4 max-w-2xl font-heading text-[clamp(1.8rem,3vw,2.6rem)] leading-tight">
          Le reste de la page reprend ici. Cette page sert seulement à comparer les heros.
        </p>
      </section>

      {/* Floating switcher */}
      <nav
        aria-label="Hero versions"
        className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 font-sans text-[14px] text-[#f4efe4] md:right-5 md:bottom-5 md:left-auto md:translate-x-0"
      >
        {menu ? (
          <ol className="absolute bottom-full left-1/2 mb-3 grid w-[min(92vw,560px)] -translate-x-1/2 md:right-0 md:left-auto md:translate-x-0 grid-cols-1 gap-1 rounded-2xl border border-white/10 bg-[#0b1524]/90 p-2 shadow-2xl backdrop-blur-xl sm:grid-cols-2">
            {HEROES.map((h, i) => (
              <li key={h.id}>
                <button
                  onClick={() => go(i)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/10 ${i === index ? "bg-white/10 text-gold" : ""}`}
                >
                  <span className="w-6 text-[12px] tabular-nums opacity-60">{String(i + 1).padStart(2, "0")}</span>
                  {h.name}
                </button>
              </li>
            ))}
          </ol>
        ) : null}
        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-[#0b1524]/85 p-1.5 shadow-2xl backdrop-blur-xl">
          <button
            onClick={() => go(index - 1)}
            aria-label="Previous hero"
            className="grid size-10 place-items-center rounded-full transition-colors hover:bg-white/10"
          >
            ←
          </button>
          <button
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            className="flex min-w-0 max-w-[62vw] md:min-w-[13rem] items-center justify-center gap-3 rounded-full px-4 py-2.5 transition-colors hover:bg-white/10"
          >
            <span className="whitespace-nowrap tabular-nums text-gold">
              {String(index + 1).padStart(2, "0")} / {HEROES.length}
            </span>
            <span className="truncate">{HEROES[index].name}</span>
          </button>
          <button
            onClick={() => go(index + 1)}
            aria-label="Next hero"
            className="grid size-10 place-items-center rounded-full transition-colors hover:bg-white/10"
          >
            →
          </button>
        </div>
      </nav>
    </>
  );
}
