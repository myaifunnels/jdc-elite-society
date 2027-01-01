"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

import { EliteLogo } from "@/components/elite-life/logo";
import { eliteNav } from "@/data/elite-life";

/** A page link with a menu of its sections. The link and the arrow are separate, so both work by keyboard and touch. */
function NavMenu({ item, base, current }: { item: (typeof eliteNav)[number]; base: string; current: boolean }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<number>(undefined);
  const id = `el-menu-${item.path.slice(1)}`;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      if (rootRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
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

  function hover(event: ReactPointerEvent, next: boolean) {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(next), next ? 80 : 180);
  }

  const close = () => {
    window.clearTimeout(timer.current);
    setOpen(false);
  };

  return (
    <li
      ref={rootRef}
      onPointerEnter={(event) => hover(event, true)}
      onPointerLeave={(event) => hover(event, false)}
      onBlur={(event) => {
        if (event.relatedTarget && !rootRef.current?.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Link href={`${base}${item.path}`} aria-current={current ? "page" : undefined} onClick={close}>
        {item.label}
      </Link>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`Sections in ${item.label}`}
        onClick={(event) => {
          window.clearTimeout(timer.current);
          // With a mouse, hovering has already opened the menu. Keyboard and touch use the button as a switch.
          setOpen((event.nativeEvent as PointerEvent).pointerType === "mouse" ? true : !open);
        }}
      >
        <ChevronDown size={15} aria-hidden />
      </button>
      <div id={id} className="el-drop" hidden={!open}>
        <p>{item.intro}</p>
        <ul>
          {item.sections.map(([section, label]) => (
            <li key={section}>
              <Link href={`${base}${item.path}#${section}`} onClick={close}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function EliteHeader({ base }: { base: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const current = pathname.replace(/^\/elite-life/, "") || "/";
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="el-header">
      <div className="el-shell el-header-bar">
        <Link href={base || "/"} aria-label="Elite Life International, home" onClick={() => setOpen(false)}>
          <EliteLogo id="elh" />
        </Link>
        <nav aria-label="Main" className="el-nav">
          <ul>
            {eliteNav.map((item) => (
              <NavMenu key={item.path} item={item} base={base} current={current === item.path} />
            ))}
            <li>
              <a href="https://coachjdc.org">Coach JDC</a>
            </li>
          </ul>
        </nav>
        <Link href={`${base}/apply`} className="el-btn el-btn-gold el-header-cta" onClick={() => setOpen(false)}>
          Apply
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="el-toggle"
          aria-expanded={open}
          aria-controls="el-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>
      <nav id="el-menu" aria-label="Menu" className="el-menu" hidden={!open}>
        <ul>
          {eliteNav.map((item) => (
            <li key={item.path}>
              <Link
                href={`${base}${item.path}`}
                aria-current={current === item.path ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                <strong>{item.label}</strong>
                <span>{item.intro}</span>
              </Link>
            </li>
          ))}
          <li>
            <a href="https://coachjdc.org">Coach JDC</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
