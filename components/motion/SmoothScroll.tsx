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
    let frame = 0;
    let pinnedFocus: HTMLElement | null = null;
    const rememberPinnedFocus = () => {
      const active = document.activeElement;
      pinnedFocus =
        active instanceof HTMLElement && active.closest(".pin-spacer")
          ? active
          : null;
    };
    const restorePinnedFocus = () => {
      if (
        pinnedFocus?.isConnected &&
        document.activeElement === document.body
      ) {
        pinnedFocus.focus({ preventScroll: true });
      }
      pinnedFocus = null;
    };
    const queueRefresh = () => {
      if (cancelled || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        ScrollTrigger.refresh(true);
      });
    };
    const refreshAfterImage = (event: Event) => {
      if (event.target instanceof HTMLImageElement) queueRefresh();
    };
    queueRefresh();
    void document.fonts.ready.then(queueRefresh);
    window.addEventListener("load", queueRefresh);
    document.addEventListener("load", refreshAfterImage, true);
    ScrollTrigger.addEventListener("refreshInit", rememberPinnedFocus);
    ScrollTrigger.addEventListener("refresh", restorePinnedFocus);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("load", queueRefresh);
      document.removeEventListener("load", refreshAfterImage, true);
      ScrollTrigger.removeEventListener("refreshInit", rememberPinnedFocus);
      ScrollTrigger.removeEventListener("refresh", restorePinnedFocus);
    };
  }, [pathname]);

  useEffect(() => {
    if (!lenis || pathname !== "/") return;
    const key = "jae:home-scroll";
    const navigation = performance.getEntriesByType("navigation")[0] as
      PerformanceNavigationTiming | undefined;
    let finished = false;
    let frame = 0;

    const saveScroll = () => {
      sessionStorage.setItem(key, String(window.scrollY));
    };
    const saved = sessionStorage.getItem(key);
    sessionStorage.removeItem(key);
    const opensFooter = window.location.hash === "#footer-signature";
    const destination = opensFooter
      ? "bottom"
      : navigation?.type === "reload" && saved !== null
        ? Number(saved)
        : null;
    if (destination !== null) {
      void document.fonts.ready.then(() => {
        if (finished) return;
        frame = requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          lenis.scrollTo(destination, { immediate: true, force: true });
          ScrollTrigger.update();
        });
      });
    }

    window.addEventListener("pagehide", saveScroll);
    return () => {
      finished = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("pagehide", saveScroll);
    };
  }, [lenis, pathname]);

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
