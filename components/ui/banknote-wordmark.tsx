"use client";

import { useEffect, useRef } from "react";

type Piece = {
  x: number;
  y: number;
  seed: number;
  angle: number;
  delay: number;
  drop: number;
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const turn = 2 * Math.PI;

function drawNoteEdge(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  ctx.moveTo(4, 21);
  ctx.lineTo(141, 22);
  ctx.lineTo(155, 8);
  ctx.lineTo(155, 24);
  ctx.lineTo(142, 40);
  ctx.quadraticCurveTo(59, 35, 4, 39);
  ctx.closePath();
  ctx.fillStyle = "#e6e6e6";
  ctx.fill();

  ctx.strokeStyle = "#888888";
  ctx.lineWidth = 2;
  for (let y = 25; y < 39; y += 5) {
    ctx.beginPath();
    ctx.moveTo(5, y);
    ctx.quadraticCurveTo(77, y - 4, 141, y + 1);
    ctx.lineTo(154, y - 13);
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.moveTo(4, 21);
  ctx.lineTo(18, 6);
  ctx.quadraticCurveTo(89, 4, 155, 8);
  ctx.lineTo(141, 22);
  ctx.quadraticCurveTo(76, 19, 4, 21);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(78, 13, 23, 3, 0, 0, turn);
  ctx.stroke();
}

function createSprite() {
  const sprite = document.createElement("canvas");
  sprite.width = 160;
  sprite.height = 44;
  const ctx = sprite.getContext("2d");
  if (ctx) drawNoteEdge(ctx);
  return sprite;
}

function paintNote(
  ctx: CanvasRenderingContext2D,
  sprite: HTMLCanvasElement,
  width: number,
  height: number,
  bend: number,
) {
  if (Math.abs(bend) < 0.035) {
    ctx.drawImage(sprite, -width / 2, -height / 2, width, height);
    return;
  }

  // Draw the paper in strips so the free edge curls while the other side stays in place.
  const strips = 8;
  const step = width / strips;
  const source = sprite.width / strips;
  for (let i = 0; i < strips; i++) {
    const edge = (i + 0.5) / strips;
    ctx.drawImage(
      sprite,
      i * source,
      0,
      source,
      sprite.height,
      -width / 2 + i * step,
      -height / 2 - bend * edge ** 2 * height * 0.65,
      step + 0.25,
      height * (1 - Math.abs(bend) * edge * 0.25),
    );
  }
}

export function BanknoteWordmark({ text }: { text: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const wrap = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    const mask = document.createElement("canvas");
    const glyph = mask.getContext("2d", { willReadFrequently: true });
    if (!canvas || !wrap || !ctx || !glyph) return;

    const sprite = createSprite();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const font =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--f-heading")
        .trim() || "Georgia, serif";
    const duration = 670;
    const pointer = { x: 0, y: 0, force: 0, target: 0 };
    let width = 0;
    let height = 0;
    let textHeight = 0;
    let air = 0;
    let itemWidth = 0;
    let itemHeight = 0;
    let pieces: Piece[] = [];
    let start: number | null = null;
    let raf = 0;
    let loaded = false;
    let disposed = false;

    const paint = (elapsed: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const piece of pieces) {
        const time = elapsed - piece.delay;
        if (time < 0) continue;
        const flight = 370 + piece.seed * 110;
        const progress = clamp(time / flight);
        const lift =
          elapsed < duration
            ? 0
            : clamp(
                1 - Math.hypot(pointer.x - piece.x, pointer.y - piece.y) / 64,
              ) * pointer.force;
        ctx.save();
        ctx.translate(
          piece.x,
          piece.y - piece.drop * (1 - progress ** 1.55) - lift * 10,
        );
        ctx.rotate(piece.angle + lift * 0.42);
        paintNote(ctx, sprite, itemWidth, itemHeight, lift * 0.7);
        ctx.restore();
      }
    };

    const frame = (now: number) => {
      raf = 0;
      if (start === null) return;
      pointer.force += (pointer.target - pointer.force) * 0.2;
      const moving = Math.abs(pointer.target - pointer.force) > 0.012;
      if (!moving) pointer.force = pointer.target;
      const elapsed = now - start;
      paint(elapsed);
      if (elapsed < duration || moving) raf = requestAnimationFrame(frame);
    };

    const syncWithScroll = () => {
      if (!pieces.length || reduced.matches) return;
      const bounds = canvas.getBoundingClientRect();
      const displayedTextHeight = (textHeight * bounds.height) / height;
      const displayedAir = (air * bounds.height) / height;
      const visibleHeight =
        Math.min(bounds.bottom, window.innerHeight) - Math.max(0, bounds.top);
      // Start as the lettering scrolls into view, leaving room for the short drop.
      if (
        start === null &&
        displayedTextHeight > 0 &&
        visibleHeight >= displayedTextHeight * 0.72 + displayedAir * 0.34
      ) {
        start = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (start !== null && visibleHeight <= 0) {
        start = null;
        cancelAnimationFrame(raf);
        raf = 0;
        pointer.force = pointer.target = 0;
        ctx.clearRect(0, 0, width, height);
      }
    };

    const build = () => {
      if (!loaded || !wrap.clientWidth) return;
      width = wrap.clientWidth;
      const scale = Math.min(1.6, Math.max(0.57, width / 1190));
      itemWidth = 20 * scale;
      itemHeight = 6.2 * scale;
      const pitchX = 15 * scale;
      const pitchY = 4.8 * scale;
      air = Math.min(44, Math.max(22, width * 0.032));
      glyph.font = `500 100px ${font}`;
      const fontSize = (96 * width) / (glyph.measureText(text).width || 1);
      glyph.font = `500 ${fontSize}px ${font}`;
      const metrics = glyph.measureText(text);
      textHeight = Math.ceil(
        metrics.actualBoundingBoxAscent +
          metrics.actualBoundingBoxDescent +
          itemHeight * 1.4,
      );
      height = Math.ceil(air + textHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.ceil(width * dpr);
      canvas.height = Math.ceil(height * dpr);
      canvas.style.height = `${height}px`;
      ctx.setTransform(
        canvas.width / width,
        0,
        0,
        canvas.height / height,
        0,
        0,
      );

      mask.width = width;
      mask.height = textHeight;
      glyph.font = `500 ${fontSize}px ${font}`;
      glyph.textAlign = "center";
      glyph.fillText(
        text,
        width / 2,
        metrics.actualBoundingBoxAscent + itemHeight * 0.55,
      );
      const pixels = glyph.getImageData(0, 0, width, textHeight).data;
      pieces = [];
      for (let y = pitchY / 2, row = 0; y < textHeight; y += pitchY, row++) {
        for (let x = pitchX / 2, column = 0; x < width; x += pitchX, column++) {
          if (pixels[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] < 135)
            continue;
          const random = Math.sin(row * 91.37 + column * 33.87) * 43758.5453;
          const seed = random - Math.floor(random);
          pieces.push({
            x: x + (seed - 0.5) * scale * 3.6,
            y: air + y,
            seed,
            angle: (seed - 0.5) * 0.095,
            delay: (1 - y / textHeight) * 85 + seed * 90,
            drop: air * (0.65 + 0.28 * seed),
          });
        }
      }

      // Paint the bottom layers first, with the lips of upper objects overlapping them.
      pieces.reverse();
      if (reduced.matches) start = performance.now() - duration;
      if (start !== null) paint(performance.now() - start);
      else syncWithScroll();
    };

    const move = (event: PointerEvent) => {
      if (start === null || reduced.matches || event.pointerType !== "mouse")
        return;
      const bounds = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) * width) / bounds.width;
      pointer.y = ((event.clientY - bounds.top) * height) / bounds.height;
      pointer.target = 1;
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const leave = () => {
      pointer.target = 0;
      if (!raf && pointer.force) raf = requestAnimationFrame(frame);
    };

    const preferenceChanged = () => {
      if (!reduced.matches) return;
      cancelAnimationFrame(raf);
      raf = 0;
      pointer.force = pointer.target = 0;
      start = performance.now() - duration;
      paint(duration);
    };

    void document.fonts
      .load(`500 100px ${font}`, text)
      .catch(() => undefined)
      .then(() => {
        if (disposed) return;
        loaded = true;
        build();
      });

    const observer = new ResizeObserver(() => {
      if (wrap.clientWidth !== width) build();
    });
    observer.observe(wrap);
    window.addEventListener("scroll", syncWithScroll, { passive: true });
    window.addEventListener("resize", syncWithScroll);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    reduced.addEventListener("change", preferenceChanged);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", syncWithScroll);
      window.removeEventListener("resize", syncWithScroll);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      reduced.removeEventListener("change", preferenceChanged);
    };
  }, [text]);

  return <canvas ref={ref} className="block w-full" style={{ height: 0 }} />;
}
