"use client";

import { useEffect, useRef } from "react";

/**
 * Wordmark drawn as a still field of dots. Moving the pointer over it reveals
 * a patch of a picture through the dots under the cursor. The patch holds for
 * a moment after the pointer has passed, then fades out slowly. Nothing else
 * moves: no repulsion, no springs, no jitter.
 */

type Props = {
  text: string;
  /** Picture shown through the dots on hover. */
  image: string;
  className?: string;
  /** Dot radius in CSS px. */
  dotSize?: number;
  /** Distance between dots in CSS px. */
  gap?: number;
  /** Radius of the revealed patch in CSS px. */
  radius?: number;
  /** Seconds a revealed spot stays fully visible. */
  hold?: number;
  /** Seconds it then takes to fade out. */
  fade?: number;
  fontFamily?: string;
};

type Dot = { x: number; y: number; r: number; g: number; b: number };
type Spot = { x: number; y: number; t: number };

export function ParticleWordmark({
  text,
  image,
  className = "",
  dotSize = 1.05,
  gap = 3.4,
  radius = 130,
  hold = 0.7,
  fade = 2.2,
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

    const heading = () =>
      getComputedStyle(document.documentElement).getPropertyValue("--f-heading").trim() ||
      "Georgia, serif";
    let fontFamily = fontFamilyProp ?? heading();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: Dot[] = [];
    let spots: Spot[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let disposed = false;
    const picture = new Image();
    picture.src = image;

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      spots = spots.filter((s) => now - s.t < hold + fade);
      const lifetimes = spots.map((s) => {
        const age = now - s.t;
        return age < hold ? 1 : 1 - (age - hold) / fade;
      });
      const reach = radius * radius;
      for (const dot of dots) {
        let k = 0;
        for (let i = 0; i < spots.length; i++) {
          const dx = dot.x - spots[i].x;
          const dy = dot.y - spots[i].y;
          const d2 = dx * dx + dy * dy;
          if (d2 > reach) continue;
          const value = (1 - d2 / reach) ** 1.4 * lifetimes[i] ** 2;
          if (value > k) k = value;
        }
        // Base dots are white; revealed dots take the picture's colour.
        const r = 255 + (dot.r - 255) * k;
        const g = 255 + (dot.g - 255) * k;
        const b = 255 + (dot.b - 255) * k;
        ctx.fillStyle = `rgb(${r | 0} ${g | 0} ${b | 0})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dotSize * (1 + k * 0.35), 0, Math.PI * 2);
        ctx.fill();
      }
      if (spots.length) raf = requestAnimationFrame(() => draw(performance.now() / 1000));
      else raf = 0;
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
      // Fit the word to the width.
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.font = `500 100px ${fontFamily}`;
      const measured = ctx.measureText(text).width || 1;
      const fontSize = (100 * width * 1.0) / measured;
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
      // The baseline sits on the very bottom edge: nothing descends below it.
      const text2d = ctx.getImageData(0, 0, canvas.width, canvas.height);

      // The picture, cover-fitted to the canvas, for colour lookups.
      const sample = document.createElement("canvas");
      sample.width = Math.max(1, Math.round(width));
      sample.height = Math.max(1, Math.round(height));
      const sctx = sample.getContext("2d", { willReadFrequently: true });
      let pixels: Uint8ClampedArray | null = null;
      if (sctx && picture.complete && picture.naturalWidth) {
        const scale = Math.max(sample.width / picture.naturalWidth, sample.height / picture.naturalHeight);
        const w = picture.naturalWidth * scale;
        const h = picture.naturalHeight * scale;
        // Show the middle band of the portrait picture, where the colours meet.
        sctx.drawImage(picture, (sample.width - w) / 2, (sample.height - h) * 0.45, w, h);
        pixels = sctx.getImageData(0, 0, sample.width, sample.height).data;
      }

      dots = [];
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          const px = Math.round(x * dpr);
          const py = Math.round(y * dpr);
          if (text2d.data[(py * text2d.width + px) * 4 + 3] < 128) continue;
          let r = 255, g = 255, b = 255;
          if (pixels) {
            const idx = (Math.min(sample.height - 1, Math.round(y)) * sample.width + Math.min(sample.width - 1, Math.round(x))) * 4;
            r = pixels[idx];
            g = pixels[idx + 1];
            b = pixels[idx + 2];
          }
          dots.push({ x, y, r, g, b });
        }
      }
      ctx.clearRect(0, 0, width, height);
      draw(performance.now() / 1000);
    };

    const start = () => {
      build().catch((error) => console.error("particle-wordmark:", error));
    };
    if (picture.complete) start();
    else {
      picture.addEventListener("load", start, { once: true });
      picture.addEventListener("error", start, { once: true });
    }

    let last: { x: number; y: number } | null = null;
    const onMove = (event: PointerEvent) => {
      if (reduced) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (last && Math.hypot(x - last.x, y - last.y) < 14) return;
      last = { x, y };
      spots.push({ x, y, t: performance.now() / 1000 });
      if (spots.length > 80) spots.shift();
      if (!raf) raf = requestAnimationFrame(() => draw(performance.now() / 1000));
    };
    const onLeave = () => {
      last = null;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    // The font switcher announces changes so the dots can be redrawn.
    const onFonts = () => {
      fontFamily = fontFamilyProp ?? heading();
      start();
    };
    window.addEventListener("site-fonts-changed", onFonts);

    const observer = new ResizeObserver(() => {
      if (Math.abs(wrap.clientWidth - width) > 1) start();
    });
    observer.observe(wrap);

    return () => {
      disposed = true;
      window.removeEventListener("site-fonts-changed", onFonts);
      observer.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [text, image, dotSize, gap, radius, hold, fade, fontFamilyProp]);

  return (
    <div ref={wrapRef} aria-hidden="true" className={`w-full select-none overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="block" />
    </div>
  );
}
