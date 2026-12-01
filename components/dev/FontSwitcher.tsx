"use client";

import { ChevronLeft, ChevronRight, Shuffle, Type, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

/**
 * TEMPORARY design tool: lets you try font combinations live.
 * To remove it, delete this file and its two lines in app/layout.tsx.
 * Fonts load from Google Fonts only when picked, so the page stays light.
 */

type Font = {
  name: string;
  /** Google Fonts "family" query value. Empty for fonts bundled with the site. */
  query: string;
  /** CSS fallback stack. */
  stack: string;
};

const serif = "Georgia, serif";
const sans = "ui-sans-serif, system-ui, sans-serif";
const hand = "'Segoe Script', cursive";

const headings: Font[] = [
  { name: "Source Serif 4 (current)", query: "", stack: `"Source Serif 4 Variable", ${serif}` },
  { name: "Fraunces", query: "Fraunces:wght@400;500;600", stack: `"Fraunces", ${serif}` },
  { name: "Instrument Serif", query: "Instrument+Serif", stack: `"Instrument Serif", ${serif}` },
  { name: "DM Serif Display", query: "DM+Serif+Display", stack: `"DM Serif Display", ${serif}` },
  { name: "Gloock", query: "Gloock", stack: `"Gloock", ${serif}` },
  { name: "Young Serif", query: "Young+Serif", stack: `"Young Serif", ${serif}` },
  { name: "Playfair Display", query: "Playfair+Display:wght@400;500;600", stack: `"Playfair Display", ${serif}` },
  { name: "Cormorant Garamond", query: "Cormorant+Garamond:wght@400;500;600", stack: `"Cormorant Garamond", ${serif}` },
  { name: "Bricolage Grotesque", query: "Bricolage+Grotesque:wght@400;500;600", stack: `"Bricolage Grotesque", ${sans}` },
  { name: "Space Grotesk", query: "Space+Grotesk:wght@400;500;600", stack: `"Space Grotesk", ${sans}` },
  { name: "Syne", query: "Syne:wght@400;500;600", stack: `"Syne", ${sans}` },
  { name: "Sora", query: "Sora:wght@400;500;600", stack: `"Sora", ${sans}` },
];

const bodies: Font[] = [
  { name: "Inter (current)", query: "", stack: `"Inter Variable", ${sans}` },
  { name: "DM Sans", query: "DM+Sans:wght@400;500;600", stack: `"DM Sans", ${sans}` },
  { name: "Manrope", query: "Manrope:wght@400;500;600", stack: `"Manrope", ${sans}` },
  { name: "Plus Jakarta Sans", query: "Plus+Jakarta+Sans:wght@400;500;600", stack: `"Plus Jakarta Sans", ${sans}` },
  { name: "Outfit", query: "Outfit:wght@400;500;600", stack: `"Outfit", ${sans}` },
  { name: "Figtree", query: "Figtree:wght@400;500;600", stack: `"Figtree", ${sans}` },
  { name: "Onest", query: "Onest:wght@400;500;600", stack: `"Onest", ${sans}` },
  { name: "Albert Sans", query: "Albert+Sans:wght@400;500;600", stack: `"Albert Sans", ${sans}` },
  { name: "Public Sans", query: "Public+Sans:wght@400;500;600", stack: `"Public Sans", ${sans}` },
  { name: "Work Sans", query: "Work+Sans:wght@400;500;600", stack: `"Work Sans", ${sans}` },
  { name: "IBM Plex Sans", query: "IBM+Plex+Sans:wght@400;500;600", stack: `"IBM Plex Sans", ${sans}` },
  { name: "Hanken Grotesk", query: "Hanken+Grotesk:wght@400;500;600", stack: `"Hanken Grotesk", ${sans}` },
];

const tags: Font[] = [
  { name: "Caveat (default)", query: "Caveat:wght@400;500;600", stack: `"Caveat", ${hand}` },
  { name: "Kalam", query: "Kalam:wght@400;700", stack: `"Kalam", ${hand}` },
  { name: "Gochi Hand", query: "Gochi+Hand", stack: `"Gochi Hand", ${hand}` },
  { name: "Shadows Into Light", query: "Shadows+Into+Light", stack: `"Shadows Into Light", ${hand}` },
  { name: "Reenie Beanie", query: "Reenie+Beanie", stack: `"Reenie Beanie", ${hand}` },
  { name: "Nanum Pen Script", query: "Nanum+Pen+Script", stack: `"Nanum Pen Script", ${hand}` },
  { name: "Homemade Apple", query: "Homemade+Apple", stack: `"Homemade Apple", ${hand}` },
  { name: "Covered By Your Grace", query: "Covered+By+Your+Grace", stack: `"Covered By Your Grace", ${hand}` },
  { name: "Nothing You Could Do", query: "Nothing+You+Could+Do", stack: `"Nothing You Could Do", ${hand}` },
  { name: "Over the Rainbow", query: "Over+the+Rainbow", stack: `"Over the Rainbow", ${hand}` },
  { name: "Waiting for the Sunrise", query: "Waiting+for+the+Sunrise", stack: `"Waiting for the Sunrise", ${hand}` },
  { name: "Just Another Hand", query: "Just+Another+Hand", stack: `"Just Another Hand", ${hand}` },
];

const groups = [
  { key: "heading", label: "Titles", variable: "--f-heading", theme: "--font-heading", list: headings },
  { key: "body", label: "Body text", variable: "--f-body", theme: "--font-sans", list: bodies },
  { key: "tag", label: "Tags (handwriting)", variable: "--f-tag", theme: "--font-tag", list: tags },
] as const;

type Key = (typeof groups)[number]["key"];
type Choice = Record<Key, number>;

const STORAGE = "jae-fonts";
const initial: Choice = { heading: 0, body: 0, tag: 0 };

function load(font: Font) {
  if (!font.query) return;
  const id = `font-${font.query}`;
  if (document.getElementById(id)) return;
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?family=${font.query}&display=swap`;
  document.head.appendChild(link);
}

function apply(choice: Choice) {
  const root = document.documentElement;
  for (const group of groups) {
    const font = group.list[choice[group.key]];
    load(font);
    root.style.setProperty(group.variable, font.stack);
    // Tailwind copies the value into its own variable, so set that one too.
    root.style.setProperty(group.theme, font.stack);
  }
  // Fonts arrive a moment later; let canvas text redraw once they are ready.
  const settle = () => window.dispatchEvent(new Event("site-fonts-changed"));
  void document.fonts.ready.then(settle);
  window.setTimeout(settle, 900);
}

export function FontSwitcher() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<Choice>(initial);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE) ?? "null") as Choice | null;
      if (saved) {
        const next = { ...initial };
        for (const g of groups) {
          const value = saved[g.key];
          if (Number.isInteger(value) && value >= 0 && value < g.list.length) next[g.key] = value;
        }
        queueMicrotask(() => setChoice(next));
        apply(next);
      } else {
        apply(initial);
      }
    } catch {
      apply(initial);
    }
  }, []);

  const update = useCallback((next: Choice) => {
    setChoice(next);
    apply(next);
    // Show a loading note until the new fonts have arrived (or 3 seconds pass).
    setLoading(true);
    const wanted = groups.map((g) => document.fonts.load(`16px ${g.list[next[g.key]].stack}`));
    void Promise.race([Promise.all(wanted), new Promise((resolve) => setTimeout(resolve, 3000))]).then(() =>
      setLoading(false),
    );
    try {
      localStorage.setItem(STORAGE, JSON.stringify(next));
    } catch {
      /* storage can be unavailable; the choice just will not persist */
    }
  }, []);

  const step = (key: Key, size: number, delta: number) =>
    update({ ...choice, [key]: (choice[key] + delta + size) % size });

  const shuffle = () =>
    update({
      heading: Math.floor(Math.random() * headings.length),
      body: Math.floor(Math.random() * bodies.length),
      tag: Math.floor(Math.random() * tags.length),
    });

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open font switcher"
        className="fixed bottom-4 left-4 z-[90] grid size-12 place-items-center rounded-full bg-ink text-white shadow-xl ring-1 ring-white/20 transition-transform hover:scale-105"
      >
        <Type size={20} aria-hidden />
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Font switcher"
      className="fixed bottom-4 left-4 z-[90] w-[min(21rem,calc(100vw-2rem))] rounded-2xl bg-ink p-4 text-sm text-white shadow-2xl ring-1 ring-white/15"
    >
      <div className="mb-3 flex items-center justify-between">
        <p className="font-medium">
          Font switcher{" "}
          {loading && <span className="ml-1 text-xs font-normal text-white/60">loading…</span>}
        </p>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="grid size-8 place-items-center rounded-full hover:bg-white/10">
          <X size={16} aria-hidden />
        </button>
      </div>
      <div className="grid gap-3">
        {groups.map((group) => (
          <div key={group.key}>
            <label htmlFor={`fs-${group.key}`} className="mb-1 block text-xs text-white/60">
              {group.label}
            </label>
            <div className="flex items-center gap-1.5">
              <button type="button" aria-label={`Previous ${group.label}`} onClick={() => step(group.key, group.list.length, -1)} className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 hover:bg-white/20">
                <ChevronLeft size={16} aria-hidden />
              </button>
              <select
                id={`fs-${group.key}`}
                value={choice[group.key]}
                onChange={(event) => update({ ...choice, [group.key]: Number(event.target.value) })}
                className="h-9 min-w-0 flex-1 rounded-lg bg-white/10 px-2 text-white"
              >
                {group.list.map((font, index) => (
                  <option key={font.name} value={index} className="text-ink">
                    {font.name}
                  </option>
                ))}
              </select>
              <button type="button" aria-label={`Next ${group.label}`} onClick={() => step(group.key, group.list.length, 1)} className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 hover:bg-white/20">
                <ChevronRight size={16} aria-hidden />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={shuffle} className="inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-lg bg-white text-ink">
          <Shuffle size={15} aria-hidden /> Shuffle
        </button>
        <button type="button" onClick={() => update(initial)} className="h-9 rounded-lg bg-white/10 px-3 hover:bg-white/20">
          Reset
        </button>
      </div>
    </div>
  );
}
