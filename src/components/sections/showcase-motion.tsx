"use client";

import { useEffect } from "react";

/**
 * Calm scroll motion for the showcase: elements with [data-reveal] fade up once,
 * and [data-count] numbers count up once (real numbers only). Respects reduced motion.
 */
export function ShowcaseMotion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));

    const countUp = (el: HTMLElement) => {
      const target = Number(el.dataset.count || "0");
      if (reduce || !target) {
        el.textContent = target.toLocaleString("en-US");
        return;
      }
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased).toLocaleString("en-US");
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      counters.forEach(countUp);
      return;
    }

    document.documentElement.classList.add("sx-motion");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add("is-in");
          if (el.dataset.count !== undefined) countUp(el);
          observer.unobserve(el);
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
    );

    items.forEach((el) => observer.observe(el));
    counters.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
