"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";

const KEY = "jdc-motion";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

function isOff() {
  try {
    return localStorage.getItem(KEY) === "off";
  } catch {
    return document.documentElement.dataset.motion === "off";
  }
}

/**
 * Lets visitors stop every looping animation (WCAG 2.2.2), and stops loops nobody can see.
 * Loops are marked in the markup with `data-loop`; the rules are in motion.css.
 */
export function MotionControl({ className = "" }: { className?: string }) {
  const off = useSyncExternalStore(subscribe, isOff, () => false);

  useEffect(() => {
    document.documentElement.dataset.motion = off ? "off" : "on";
  }, [off]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting)),
      { rootMargin: "80px" },
    );
    document.querySelectorAll("[data-loop]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const next = off ? "on" : "off";
    document.documentElement.dataset.motion = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Private mode: the choice lasts for this page only.
    }
    listeners.forEach((listener) => listener());
  }

  return (
    <button type="button" className={`motion-toggle ${className}`} onClick={toggle}>
      {off ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}
      {off ? "Play animations" : "Pause animations"}
    </button>
  );
}
