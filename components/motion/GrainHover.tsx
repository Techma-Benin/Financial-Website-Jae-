"use client";

import { useEffect, useRef } from "react";

/**
 * A very soft patch of grain that follows the pointer over the light parts of
 * the page. It fades in while the mouse moves and starts fading out the moment
 * the mouse stops. It is clipped away from the header and from anything marked
 * data-grain-exclude (the footer), and multiply blending keeps it invisible
 * on dark sections.
 */
export function GrainHover() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layer.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = -999;
    let y = -999;
    let tx = x;
    let ty = y;
    let raf = 0;
    let stop = 0;

    const clip = () => {
      const header = document.querySelector("header")?.getBoundingClientRect();
      let top = header ? Math.max(0, header.bottom) : 0;
      let bottom = window.innerHeight;
      document.querySelectorAll("[data-grain-exclude]").forEach((node) => {
        const r = node.getBoundingClientRect();
        if (r.top < bottom && r.bottom > 0) bottom = Math.max(top, r.top);
      });
      top = Math.min(top, bottom);
      el.style.clipPath = `inset(${top}px 0 ${window.innerHeight - bottom}px 0)`;
    };
    const frame = () => {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      el.style.setProperty("--gx", `${x}px`);
      el.style.setProperty("--gy", `${y}px`);
      clip();
      raf = Math.hypot(tx - x, ty - y) > 0.5 ? requestAnimationFrame(frame) : 0;
    };
    const fadeOut = () => {
      el.dataset.on = "false";
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (x === -999) {
        x = event.clientX;
        y = event.clientY;
      }
      tx = event.clientX;
      ty = event.clientY;
      el.dataset.on = "true";
      window.clearTimeout(stop);
      // As soon as the pointer rests (a beat of 90ms), start the slow fade.
      stop = window.setTimeout(fadeOut, 90);
      if (!raf) raf = requestAnimationFrame(frame);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", fadeOut);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", fadeOut);
      cancelAnimationFrame(raf);
      window.clearTimeout(stop);
    };
  }, []);

  return <div ref={layer} aria-hidden="true" className="grain-hover" data-on="false" />;
}
