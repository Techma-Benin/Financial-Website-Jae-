"use client";

import { animate } from "motion/mini";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { easeOut } from "@/lib/easing";
import { useReducedMotion } from "./useReducedMotion";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const main = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;

    const element = main.current;
    if (!element || reduce) return;

    const transition = animate(
      element,
      { opacity: [0, 1], transform: ["translateY(12px)", "none"] },
      { duration: 0.55, ease: easeOut },
    );
    const clear = () => {
      element.style.removeProperty("opacity");
      element.style.removeProperty("transform");
    };
    let active = true;
    void transition.then(() => {
      if (active) clear();
    });
    return () => {
      active = false;
      transition.cancel();
      clear();
    };
  }, [pathname, reduce]);

  return (
    <main id="main-content" ref={main} tabIndex={-1}>
      {children}
    </main>
  );
}
