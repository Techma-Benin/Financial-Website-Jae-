"use client";

import { Canvas, type CanvasProps } from "@react-three/fiber";
import { TagLayer, TagProjector, TagProvider } from "./tags";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

/**
 * Shared shell for every hero of the lab.
 *
 * - The section is `100svh + scroll` tall and its content is sticky, so scrolling
 *   inside the hero drives the scene (progress 0 → 1) before the page moves on.
 * - The 3D canvas sits behind the copy and only renders while the hero is on screen.
 * - `reduced` is true when the visitor asked for less motion: heroes show their final state.
 */

type HeroState = {
  /** Scroll progress through the hero, 0 → 1. Read it in useFrame (no re-render). */
  progress: RefObject<number>;
  /** Pointer position over the hero, -1 → 1 on both axes. */
  pointer: RefObject<{ x: number; y: number }>;
  reduced: boolean;
  mobile: boolean;
};

const HeroContext = createContext<HeroState | null>(null);

export function useHero() {
  const ctx = useContext(HeroContext);
  if (!ctx) throw new Error("useHero must be used inside <HeroFrame>");
  return ctx;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const forced = new URLSearchParams(window.location.search).get("rm") === "1";
    const update = () => setReduced(forced || m.matches);
    update();
    m.addEventListener("change", update);
    return () => m.removeEventListener("change", update);
  }, []);
  return reduced;
}

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(m.matches);
    update();
    m.addEventListener("change", update);
    return () => m.removeEventListener("change", update);
  }, []);
  return mobile;
}

type FrameProps = {
  /** Extra scroll length inside the hero, in screens (0 = no scroll scene). */
  scroll?: number;
  /** Background colour behind the canvas. */
  background?: string;
  /** Light text on dark, or dark text on light. */
  tone?: "dark" | "light";
  camera?: CanvasProps["camera"];
  shadows?: CanvasProps["shadows"];
  /** The 3D scene. Omit for a hero without WebGL. */
  scene?: ReactNode;
  /** Everything drawn above the canvas (copy, cards, tags). */
  children?: ReactNode;
  label: string;
};

export function HeroFrame({
  scroll = 1.2,
  background = "#0b1524",
  tone = "dark",
  camera = { position: [0, 0, 8], fov: 35 },
  shadows,
  scene,
  children,
  label,
}: FrameProps) {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const reduced = useReducedMotion();
  const mobile = useIsMobile();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      progress.current = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0;
      el.style.setProperty("--p", progress.current.toFixed(4));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io.disconnect();
    };
  }, []);

  const onPointerMove = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    pointer.current.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.current.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const height = reduced ? 100 : 100 + scroll * 100;

  return (
    <HeroContext.Provider value={{ progress, pointer, reduced, mobile }}>
      <TagProvider>
      <section
        ref={section}
        aria-label={label}
        data-tone={tone}
        className="relative"
        style={{ height: `${height}svh`, background }}
      >
        <div
          className="sticky top-0 h-svh w-full overflow-hidden"
          onPointerMove={onPointerMove}
          style={{ color: tone === "dark" ? "#f4efe4" : "#0e1a2b" }}
        >
          {scene ? (
            <div className="absolute inset-0" aria-hidden="true">
              <Canvas
                dpr={[1, 2]}
                camera={camera}
                shadows={shadows}
                frameloop={visible ? "always" : "never"}
                gl={{ antialias: true, powerPreference: "high-performance" }}
                style={{ touchAction: "pan-y" }}
              >
                {scene}
                <TagProjector />
              </Canvas>
            </div>
          ) : null}
          <TagLayer />
          {children}
        </div>
      </section>
      </TagProvider>
    </HeroContext.Provider>
  );
}

/** Smoothly follows a target value (frame-rate independent). */
export function damp(current: number, target: number, lambda: number, dt: number) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

/** 0 → 1 inside [a, b] of a progress value, eased. */
export function range(p: number, a: number, b: number) {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

/**
 * Shows its children while scroll progress is inside [from, to).
 * Re-renders only when it crosses a threshold.
 */
export function Beat({
  from,
  to = 1.01,
  children,
  className = "",
}: {
  from: number;
  to?: number;
  children: ReactNode;
  className?: string;
}) {
  const { progress, reduced } = useHero();
  const [on, setOn] = useState(false);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const p = progress.current ?? 0;
      const next = reduced ? from === 0 : p >= from && p < to;
      setOn((prev) => (prev === next ? prev : next));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [from, to, progress, reduced]);
  return (
    <div
      className={className}
      style={{
        opacity: on ? 1 : 0,
        transform: on ? "none" : "translateY(14px)",
        filter: on ? "none" : "blur(6px)",
        transition: "opacity .9s cubic-bezier(.22,1,.36,1), transform .9s cubic-bezier(.22,1,.36,1), filter .9s",
        pointerEvents: on ? "auto" : "none",
      }}
    >
      {children}
    </div>
  );
}

/** Small "scroll" cue at the bottom of a hero that has a scroll scene. */
export function ScrollCue({ label = "Scroll" }: { label?: string }) {
  return (
    <div
      className="pointer-events-none absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-medium tracking-[0.24em] uppercase opacity-70 md:flex"
      style={{ opacity: "calc(0.7 - var(--p, 0) * 4)" }}
    >
      {label}
      <span className="block h-10 w-px overflow-hidden bg-current/25">
        <span className="block h-1/2 w-px animate-[cue_1.8s_ease-in-out_infinite] bg-current" />
      </span>
      <style>{`@keyframes cue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </div>
  );
}
