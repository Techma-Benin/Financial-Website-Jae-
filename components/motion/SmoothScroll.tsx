"use client";

import { useEffect, type ReactNode } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "./useReducedMotion";
import "lenis/dist/lenis.css";

function ScrollSync() {
  const lenis = useLenis();
  const pathname = usePathname();

  useEffect(() => {
    if (!lenis) return;
    const update = (time: number) => lenis.raf(time * 1000);
    const unsubscribe = lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(update);
      gsap.ticker.lagSmoothing(500, 33);
      unsubscribe();
    };
  }, [lenis]);

  useEffect(() => {
    let cancelled = false;
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };
    const frame = requestAnimationFrame(refresh);
    void document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("load", refresh);
    };
  }, [pathname]);

  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <>
      {!reduce && (
        <ReactLenis
          root
          options={{ autoRaf: false, smoothWheel: true, anchors: false }}
        >
          <ScrollSync />
        </ReactLenis>
      )}
      {children}
    </>
  );
}
