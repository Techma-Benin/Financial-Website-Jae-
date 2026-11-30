"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Marks a block as visible the first time it scrolls into view, so CSS can
 * animate the children that carry the `reveal-*` classes. Without JavaScript
 * the content simply stays visible.
 */
export function InView({
  children,
  className,
  threshold = 0.3,
}: {
  children: ReactNode;
  className?: string;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) return;
    node.dataset.inview = "pending";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.dataset.inview = "visible";
        observer.disconnect();
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
