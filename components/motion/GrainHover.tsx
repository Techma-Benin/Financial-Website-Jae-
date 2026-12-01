"use client";

import { useEffect, useRef } from "react";

/**
 * A soft patch of grain that follows the pointer over the page. The page
 * itself stays pure white; the grain (and its slight grey) only shows where the
 * mouse is, and fades away shortly after the mouse stops or leaves.
 * Multiply blending means it can never lighten or tint the dark sections.
 */
export function GrainHover() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layer.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = -999;
    let y = -999;
    let tx = x;
    let ty = y;
    let raf = 0;
    let idle = 0;

    const frame = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.setProperty("--gx", `${x}px`);
      el.style.setProperty("--gy", `${y}px`);
      raf = Math.hypot(tx - x, ty - y) > 0.5 ? requestAnimationFrame(frame) : 0;
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (x === -999) {
        x = event.clientX;
        y = event.clientY;
      }
      tx = event.clientX;
      ty = event.clientY;
      el.style.opacity = "1";
      window.clearTimeout(idle);
      idle = window.setTimeout(() => (el.style.opacity = "0"), 1800);
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
    };
  }, []);

  return <div ref={layer} aria-hidden="true" className="grain-hover" />;
}
