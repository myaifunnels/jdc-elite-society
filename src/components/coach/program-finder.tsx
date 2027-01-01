"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";

import { programList } from "@/data/program-nav";

/** "Which one sounds like you?" Three sentences people say, each tied to the program that fits. */
export function ProgramFinder() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + programList.length) % programList.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="cj-finder">
      <div role="tablist" aria-label="Which one sounds like you?" aria-orientation="vertical" className="cj-finder-tabs" onKeyDown={onKeyDown}>
        {programList.map((program, index) => (
          <button
            key={program.id}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`finder-tab-${program.id}`}
            aria-controls={`finder-${program.id}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
          >
            &ldquo;{program.says}&rdquo;
          </button>
        ))}
      </div>
      {programList.map((program, index) => (
        <div
          key={program.id}
          role="tabpanel"
          id={`finder-${program.id}`}
          aria-labelledby={`finder-tab-${program.id}`}
          hidden={index !== active}
          className="cj-finder-panel"
        >
          <div className="cj-finder-img">
            <Image src={program.image} alt="" fill sizes="(min-width: 960px) 52vw, 100vw" />
          </div>
          <p className="cj-tag">{program.stage}</p>
          <h3>{program.title}</h3>
          <p>{program.summary}</p>
          <Link href={program.href} className={`cj-btn ${program.comingSoon ? "cj-btn-ghost" : "cj-btn-primary"}`}>
            {program.cta}
          </Link>
        </div>
      ))}
    </div>
  );
}
