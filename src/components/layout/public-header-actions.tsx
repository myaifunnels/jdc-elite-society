"use client";

import { ChevronDown, GraduationCap, LayoutDashboard, LogOut, Menu, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { logout } from "@/app/login/actions";
import { ContactAvatar } from "@/components/dashboard/contact-avatar";
import { DrawerPrograms, ProgramsMenu } from "@/components/layout/programs-menu";
import { navItems } from "@/data/site-content";
import { eliteLifeHref } from "@/lib/site";

type AccountSummary = {
  name: string;
  email: string;
  photoUrl?: string;
};

function AccountMenu({ account, onNavigate }: { account: AccountSummary; onNavigate?: () => void }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function close() {
    setOpen(false);
    onNavigate?.();
  }

  return (
    <div ref={rootRef} className="site-account-menu">
      <button
        type="button"
        className="site-account-trigger"
        aria-expanded={open}
        aria-label={`Account menu for ${account.name}`}
        onClick={() => setOpen((current) => !current)}
      >
        <ContactAvatar name={account.name} photoUrl={account.photoUrl} size="sm" />
        <span className="site-account-trigger-copy">
          <strong>{account.name}</strong>
          <small>{account.email}</small>
        </span>
        <ChevronDown size={14} aria-hidden className="site-account-trigger-chevron" />
      </button>

      {open ? (
        <div className="site-account-dropdown" role="menu">
          <div className="site-account-dropdown-head">
            <ContactAvatar name={account.name} photoUrl={account.photoUrl} />
            <span>
              <strong>{account.name}</strong>
              <small>{account.email}</small>
            </span>
          </div>
          <Link href="/dashboard" className="site-account-dropdown-link" onClick={close}>
            <LayoutDashboard size={15} aria-hidden />
            Dashboard
          </Link>
          <Link href="/dashboard/university" className="site-account-dropdown-link" onClick={close}>
            <GraduationCap size={15} aria-hidden />
            University
          </Link>
          <Link href="/dashboard/profile" className="site-account-dropdown-link" onClick={close}>
            <UserRound size={15} aria-hidden />
            Account
          </Link>
          <form action={logout} className="site-account-signout">
            <button type="submit" className="site-account-dropdown-link is-danger">
              <LogOut size={15} aria-hidden />
              Sign out
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
}

export function PublicHeaderActions({
  overlay = false,
  ctaHref,
  ctaLabel,
  account = null,
}: {
  overlay?: boolean;
  ctaHref: string;
  ctaLabel: string;
  account?: AccountSummary | null;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);

  useEffect(() => {
    function onResize() {
      if (window.innerWidth >= 1100) {
        setOpen(false);
      }
    }

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  return (
    <>
      <nav className="site-nav-desktop" aria-label="Main">
        {navItems.map((item) =>
          item.href === "/programs" ? (
            <ProgramsMenu key={item.href} label={item.label} />
          ) : (
            <Link key={item.href} href={item.href} className="pressable" aria-current={current(item.href)}>
              {item.label}
            </Link>
          ),
        )}
      </nav>

      <div className="site-header-tools">
        {account ? (
          <AccountMenu account={account} />
        ) : (
          <>
            <Link href="/login" className="pressable site-header-signin">
              Sign in
            </Link>
            <Link href={ctaHref} className="button-primary pressable site-header-cta jx-header-cta">
              {ctaLabel}
            </Link>
          </>
        )}
        <button
          ref={toggleRef}
          type="button"
          className={overlay ? "site-nav-toggle overlay" : "site-nav-toggle"}
          aria-expanded={open}
          aria-controls="mobile-site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav id="mobile-site-nav" aria-label="Menu" className={open ? "site-nav-drawer is-open" : "site-nav-drawer"} hidden={!open}>
        <DrawerPrograms onNavigate={close} />
        <div className="site-nav-drawer-links">
          {navItems.slice(1).map((item) => (
            <Link key={item.href} href={item.href} className="pressable" aria-current={current(item.href)} onClick={close}>
              {item.label}
            </Link>
          ))}
          <Link href={eliteLifeHref} className="pressable" onClick={close}>
            Elite Life
          </Link>
          {account ? null : (
            <Link href="/login" className="pressable" onClick={close}>
              Sign in
            </Link>
          )}
        </div>
        {account ? (
          <div className="site-nav-drawer-account">
            <div className="site-account-dropdown-head">
              <ContactAvatar name={account.name} photoUrl={account.photoUrl} />
              <span>
                <strong>{account.name}</strong>
                <small>{account.email}</small>
              </span>
            </div>
            <Link href="/dashboard" className="pressable" onClick={close}>
              Dashboard
            </Link>
            <Link href="/dashboard/university" className="pressable" onClick={close}>
              University
            </Link>
            <Link href="/dashboard/profile" className="pressable" onClick={close}>
              Account
            </Link>
            <form action={logout} className="site-account-signout">
              <button type="submit" className="pressable site-nav-drawer-signout">
                Sign out
              </button>
            </form>
          </div>
        ) : (
          <Link href={ctaHref} className="button-primary pressable site-header-cta" onClick={close}>
            {ctaLabel}
          </Link>
        )}
      </nav>
    </>
  );
}
