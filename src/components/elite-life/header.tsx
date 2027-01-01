"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { EliteLogo } from "@/components/elite-life/logo";
import { eliteNav } from "@/data/elite-life";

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

  const links = eliteNav.map((item) => (
    <li key={item.path}>
      <Link
        href={`${base}${item.path}`}
        aria-current={current === item.path ? "page" : undefined}
        onClick={() => setOpen(false)}
      >
        {item.label}
      </Link>
    </li>
  ));

  return (
    <header className="el-header">
      <div className="el-shell el-header-bar">
        <Link href={base || "/"} aria-label="Elite Life International, home" onClick={() => setOpen(false)}>
          <EliteLogo id="elh" />
        </Link>
        <nav aria-label="Main" className="el-nav">
          <ul>
            {links}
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
          {links}
          <li>
            <a href="https://coachjdc.org">Coach JDC</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
