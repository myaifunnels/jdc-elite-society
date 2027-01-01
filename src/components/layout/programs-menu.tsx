"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

import { programList } from "@/data/program-nav";
import { eliteLifeHref } from "@/lib/site";

const programPaths = ["/programs", "/building", "/duplication"];

/** Desktop Programs panel. Opens on hover with a mouse, and on click or Enter for everyone. */
export function ProgramsMenu({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<number>(undefined);
  const openedByHover = useRef(false);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function hover(event: ReactPointerEvent, next: boolean) {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(
      () => {
        openedByHover.current = next;
        setOpen(next);
      },
      next ? 90 : 220,
    );
  }

  function onClick() {
    window.clearTimeout(timer.current);
    // A click right after the hover opened the panel means "keep it", not "close it".
    setOpen(openedByHover.current ? true : !open);
    openedByHover.current = false;
  }

  const close = () => setOpen(false);
  const here = programPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`));

  return (
    <div
      ref={rootRef}
      onPointerEnter={(event) => hover(event, true)}
      onPointerLeave={(event) => hover(event, false)}
      onBlur={(event) => {
        if (event.relatedTarget && !rootRef.current?.contains(event.relatedTarget)) close();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="site-nav-trigger"
        aria-expanded={open}
        aria-controls="programs-panel"
        aria-current={here ? "true" : undefined}
        onClick={onClick}
      >
        {label}
        <ChevronDown size={15} aria-hidden />
      </button>
      <div id="programs-panel" className="pm-panel" hidden={!open}>
        <ul className="pm-grid">
          {programList.map((program) => (
            <li key={program.id}>
              <Link href={program.href} className="pm-card" onClick={close}>
                <span className="pm-thumb">
                  <Image src={program.image} alt="" fill sizes="330px" />
                </span>
                <span className="pm-stage">{program.stage}</span>
                <strong>{program.title}</strong>
                <span>{program.short}</span>
              </Link>
              {program.tracks ? (
                <ul className="pm-tracks">
                  {program.tracks.map((track) => (
                    <li key={track.href}>
                      <Link href={track.href} aria-current={pathname === track.href ? "page" : undefined} onClick={close}>
                        {track.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
        <div className="pm-foot">
          <Link href="/life-check" onClick={close}>
            Not sure yet? Check your five aspects
            <ArrowRight size={16} aria-hidden />
          </Link>
          <Link href="/programs" onClick={close}>
            See all programs
          </Link>
          <Link href={eliteLifeHref} onClick={close}>
            Community and brands: Elite Life
          </Link>
        </div>
      </div>
    </div>
  );
}

/** The same programs in the phone menu, already open so nothing is hidden behind a second tap. */
export function DrawerPrograms({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="pm-drawer">
      <Link href="/programs" className="pm-drawer-head" onClick={onNavigate}>
        Programs
        <span>See all</span>
      </Link>
      <ul>
        {programList.map((program) => (
          <li key={program.id}>
            <Link href={program.href} onClick={onNavigate}>
              <span className="pm-thumb">
                <Image src={program.image} alt="" fill sizes="96px" />
              </span>
              <span>
                <strong>{program.title}</strong>
                <small>{program.stage}</small>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
