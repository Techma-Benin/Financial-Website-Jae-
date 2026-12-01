"use client";

import { useEffect, useRef } from "react";

/**
 * Wordmark drawn as a field of white dots. The pointer pushes the dots right
 * under it aside in a very small area (about the size of the cursor) and they
 * drift back into place once it has passed. Nothing moves otherwise.
 */

type Props = {
  text: string;
  className?: string;
  /** Dot radius in CSS px. */
  dotSize?: number;
  /** Distance between dots in CSS px. */
  gap?: number;
  /** Radius of the disturbance in CSS px. */
  radius?: number;
  fontFamily?: string;
};

type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number };

export function ParticleWordmark({
  text,
  className = "",
  dotSize = 1.05,
  gap = 3.4,
  radius = 22,
  fontFamily: fontFamilyProp,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const fontFamily =
      fontFamilyProp ??
      (getComputedStyle(document.documentElement).getPropertyValue("--f-heading").trim() || "Georgia, serif");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let disposed = false;
    let pointer: { x: number; y: number } | null = null;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      for (const dot of dots) {
        ctx.moveTo(dot.x + dotSize, dot.y);
        ctx.arc(dot.x, dot.y, dotSize, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    const step = () => {
      let moving = false;
      const reach = radius * radius;
      for (const dot of dots) {
        if (pointer) {
          const dx = dot.x - pointer.x;
          const dy = dot.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < reach) {
            const d = Math.sqrt(d2) || 1;
            const push = (1 - d / radius) * 2.2;
            dot.vx += (dx / d) * push;
            dot.vy += (dy / d) * push;
          }
        }
        // Soft spring back to the home position, with damping.
        dot.vx += (dot.hx - dot.x) * 0.06;
        dot.vy += (dot.hy - dot.y) * 0.06;
        dot.vx *= 0.82;
        dot.vy *= 0.82;
        dot.x += dot.vx;
        dot.y += dot.vy;
        if (
          Math.abs(dot.vx) > 0.01 ||
          Math.abs(dot.vy) > 0.01 ||
          Math.abs(dot.hx - dot.x) > 0.02 ||
          Math.abs(dot.hy - dot.y) > 0.02
        ) {
          moving = true;
        } else {
          dot.x = dot.hx;
          dot.y = dot.hy;
        }
      }
      render();
      raf = moving || pointer ? requestAnimationFrame(step) : 0;
    };

    const build = async () => {
      width = wrap.clientWidth;
      if (!width) return;
      await Promise.race([
        document.fonts.load(`500 100px ${fontFamily}`, text).catch(() => undefined),
        new Promise((resolve) => setTimeout(resolve, 1500)),
      ]);
      if (disposed) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.font = `500 100px ${fontFamily}`;
      const measured = ctx.measureText(text).width || 1;
      const fontSize = (100 * width) / measured;
      // Ends on the baseline, so the tail of the J is cut by the bottom edge.
      height = Math.ceil(fontSize * 0.745);
      wrap.style.height = `${height}px`;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Rasterise the text once, then keep a dot wherever it is solid.
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#fff";
      ctx.font = `500 ${fontSize}px ${fontFamily}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(text, width / 2, fontSize * 0.74);
      const text2d = ctx.getImageData(0, 0, canvas.width, canvas.height);

      dots = [];
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          const px = Math.round(x * dpr);
          const py = Math.round(y * dpr);
          if (text2d.data[(py * text2d.width + px) * 4 + 3] < 128) continue;
          dots.push({ hx: x, hy: y, x, y, vx: 0, vy: 0 });
        }
      }
      render();
    };

    const start = () => {
      build().catch((error) => console.error("particle-wordmark:", error));
    };
    start();

    const onMove = (event: PointerEvent) => {
      if (reduced) return;
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      if (!raf) raf = requestAnimationFrame(step);
    };
    const onLeave = () => {
      pointer = null;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    const observer = new ResizeObserver(() => {
      if (Math.abs(wrap.clientWidth - width) > 1) start();
    });
    observer.observe(wrap);

    return () => {
      disposed = true;
      observer.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [text, dotSize, gap, radius, fontFamilyProp]);

  return (
    <div ref={wrapRef} aria-hidden="true" className={`w-full select-none overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="block" />
    </div>
  );
}
