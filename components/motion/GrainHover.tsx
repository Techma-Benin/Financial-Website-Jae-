"use client";

import { useEffect, useRef } from "react";

/**
 * A very soft patch of grain that follows the pointer over the light parts of
 * the page. It fades in while the mouse moves and starts fading out the moment
 * the mouse stops. It sits behind all page content, and is clipped away from
 * the floating header and from the dark wordmark strip at the very bottom.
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

    const shell = document.querySelector("[data-page-shell]");
    const clip = () => {
      // No patch under the floating header, and none over the dark wordmark
      // strip that shows below the page shell at the very end of the page.
      const header = document.querySelector("header")?.getBoundingClientRect();
      const top = header ? Math.max(0, header.bottom) : 0;
      const bottom = shell ? Math.min(window.innerHeight, Math.max(top, shell.getBoundingClientRect().bottom)) : window.innerHeight;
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
      // As soon as the pointer rests (a beat of 140ms), start the slow fade.
      stop = window.setTimeout(fadeOut, 140);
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
