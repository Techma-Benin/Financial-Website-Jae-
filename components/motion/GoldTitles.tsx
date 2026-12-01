"use client";

import { useEffect } from "react";

/**
 * Titles (h1-h3 and the heading font classes) on light backgrounds pick up the
 * site gold around the mouse, with a soft falloff, and fade back to their own
 * colour when the mouse moves away. White titles on dark sections are skipped.
 */
export function GoldTitles() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const SELECTOR = "h1, h2, h3, .heading, .subheading, .display";
    const REACH = 70;
    const active = new Map<HTMLElement, number>();
    let px = 0;
    let py = 0;
    let raf = 0;

    const isDark = (el: HTMLElement) => {
      const m = getComputedStyle(el).color.match(/[\d.]+/g);
      if (!m) return false;
      const [r, g, b] = m.map(Number);
      return (r * 299 + g * 587 + b * 114) / 1000 > 140;
    };
    const release = (el: HTMLElement) => {
      el.style.setProperty("--ga", "0");
      const t = window.setTimeout(() => {
        el.removeAttribute("data-gold");
        el.style.removeProperty("--ga");
        active.delete(el);
      }, 700);
      active.set(el, t);
    };
    const update = () => {
      raf = 0;
      const near = new Set<HTMLElement>();
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -REACH || r.top > window.innerHeight + REACH) return;
        if (px < r.left - REACH || px > r.right + REACH || py < r.top - REACH || py > r.bottom + REACH) return;
        if (el.closest("header, footer, [data-grain-exclude]")) return;
        if (isDark(el)) return;
        // Split headings keep each word in its own transformed box; colour the words.
        const words = el.querySelectorAll<HTMLElement>(".split-line > div");
        const targets = words.length ? Array.from(words) : [el];
        targets.forEach((target) => {
          const tr = target.getBoundingClientRect();
          near.add(target);
          const pending = active.get(target);
          if (pending) window.clearTimeout(pending);
          active.set(target, 0);
          target.setAttribute("data-gold", "");
          target.style.setProperty("--mx", `${px - tr.left}px`);
          target.style.setProperty("--my", `${py - tr.top}px`);
          target.style.setProperty("--ga", "1");
        });
      });
      active.forEach((timer, el) => {
        if (!near.has(el) && !timer) release(el);
      });
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      px = event.clientX;
      py = event.clientY;
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onLeave = () => {
      px = -9999;
      py = -9999;
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      active.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return null;
}
