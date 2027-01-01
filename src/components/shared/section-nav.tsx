"use client";

import { useEffect, useRef, useState } from "react";

/** Sticky "on this page" menu. Highlights the section being read. */
export function SectionNav({
  items,
  shell,
  label = "On this page",
}: {
  items: readonly (readonly [id: string, label: string])[];
  shell: string;
  label?: string;
}) {
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = items.map(([id]) => document.getElementById(id)).filter((el) => el !== null);
    let frame = 0;
    function read() {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const current = sections.filter((el) => el.getBoundingClientRect().top <= line).at(-1);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive((atEnd && current ? sections.at(-1) : current)?.id ?? null);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(read);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  // Keep the highlighted item in view on phones, where the menu scrolls sideways.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>("[aria-current]");
    if (!list || list.scrollWidth <= list.clientWidth) return;
    if (!link) return void list.scrollTo({ left: 0 });
    const offset = link.getBoundingClientRect().left - list.getBoundingClientRect().left;
    list.scrollBy({ left: offset - (list.clientWidth - link.offsetWidth) / 2 });
  }, [active]);

  return (
    <nav className="sn" aria-label={label}>
      <div className={shell}>
        <ul ref={listRef}>
          {items.map(([id, text]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? "location" : undefined}>
                {text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
