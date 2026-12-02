"use client";

import { useEffect, useRef } from "react";
import styles from "./GrainHover.module.css";

function clipAroundNavbar(navbar: HTMLElement | null, radius: number) {
  const bounds = navbar?.getBoundingClientRect();
  const { innerWidth, innerHeight } = window;
  if (!bounds || bounds.bottom <= 0 || bounds.top >= innerHeight) return "none";

  const { left, top, right, bottom, width, height } = bounds;
  const r = Math.min(radius, width / 2, height / 2);
  const viewport = `M 0 0 H ${innerWidth} V ${innerHeight} H 0 Z`;
  const cutout = `M ${left + r} ${top} H ${right - r} A ${r} ${r} 0 0 1 ${right} ${top + r} V ${bottom - r} A ${r} ${r} 0 0 1 ${right - r} ${bottom} H ${left + r} A ${r} ${r} 0 0 1 ${left} ${bottom - r} V ${top + r} A ${r} ${r} 0 0 1 ${left + r} ${top} Z`;
  return `path(evenodd, "${viewport} ${cutout}")`;
}

/** Follows the pointer with decorative grain behind the page content. */
export function GrainHover() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layer.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const shell = el.parentElement;
    const navbar = document.querySelector<HTMLElement>("[data-site-navbar]");
    const navbarRadius = navbar ? Number.parseFloat(getComputedStyle(navbar).borderTopLeftRadius) || 0 : 0;
    let x = -999;
    let y = -999;
    let tx = x;
    let ty = y;
    let trailX = 0;
    let trailY = 0;
    let raf = 0;
    let stop = 0;
    let trackEdgesUntil = 0;

    const frame = (now: number) => {
      const dx = tx - x;
      const dy = ty - y;
      const distance = Math.hypot(dx, dy);
      x += dx * 0.14;
      y += dy * 0.14;
      const trailScale = Math.min(1, 115 / Math.max(distance, 1));
      trailX += (-dx * trailScale - trailX) * 0.22;
      trailY += (-dy * trailScale - trailY) * 0.22;
      const trailDistance = Math.hypot(trailX, trailY);
      const bottom = Math.min(window.innerHeight, Math.max(0, shell?.getBoundingClientRect().bottom ?? window.innerHeight));
      el.style.setProperty("--gx", `${x}px`);
      el.style.setProperty("--gy", `${y}px`);
      el.style.setProperty("--grain-shell-bottom", `${bottom}px`);
      el.style.setProperty("--grain-trail-x", `${trailX}px`);
      el.style.setProperty("--grain-trail-y", `${trailY}px`);
      el.style.setProperty("--grain-trail-strength", String(Math.min(trailDistance / 115, 1) * 0.28));
      el.style.clipPath = clipAroundNavbar(navbar, navbarRadius);
      raf = distance > 0.5 || trailDistance > 1 || now < trackEdgesUntil
        ? requestAnimationFrame(frame)
        : 0;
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
      // Keep the navbar cutout aligned during the full 1.6s fade.
      trackEdgesUntil = performance.now() + 1800;
      window.clearTimeout(stop);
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
      fadeOut();
      el.style.removeProperty("clip-path");
      el.style.removeProperty("--gx");
      el.style.removeProperty("--gy");
      el.style.removeProperty("--grain-shell-bottom");
      el.style.removeProperty("--grain-trail-x");
      el.style.removeProperty("--grain-trail-y");
      el.style.removeProperty("--grain-trail-strength");
    };
  }, []);

  return (
    <div ref={layer} className={styles.layer} aria-hidden="true" data-on="false" />
  );
}
