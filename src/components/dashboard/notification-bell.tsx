"use client";

import { Bell } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, useState, useTransition, type CSSProperties } from "react";
import { createPortal } from "react-dom";

import { markAllNotificationsReadAction, markNotificationReadAction } from "@/app/dashboard/notifications/actions";
import type { AppNotification } from "@/lib/notification-store";
import { cn } from "@/lib/utils";

function timeLabel(value: string) {
  return new Intl.DateTimeFormat("en-PH", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Manila",
  }).format(new Date(value));
}

export function NotificationBell({ items }: { items: AppNotification[] }) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const unread = items.filter((item) => !item.readAt).length;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [place, setPlace] = useState<CSSProperties | null>(null);

  // The panel is portalled to <body> and placed next to the bell, so the narrow sidebar
  // (or its overflow) can never cut it off: beside the bell on desktop, under it on phones.
  useLayoutEffect(() => {
    if (!open) return;
    function measure() {
      const el = buttonRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const gap = 12;
      const width = Math.min(352, window.innerWidth - 24);
      const inTopBar = rect.top < window.innerHeight / 2;
      if (inTopBar) {
        const left = Math.min(Math.max(12, rect.right - width), window.innerWidth - width - 12);
        setPlace({ top: rect.bottom + 8, left: Math.max(12, left), width });
      } else {
        const left = Math.min(rect.right + gap, window.innerWidth - width - 12);
        setPlace({ left: Math.max(12, left), bottom: Math.max(12, window.innerHeight - rect.bottom), width });
      }
    }
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [open]);

  function openItem(item: AppNotification) {
    startTransition(async () => {
      const data = new FormData();
      data.set("id", item.id);
      await markNotificationReadAction(data);
      setOpen(false);
      if (item.href) {
        router.push(item.href);
      } else {
        router.refresh();
      }
    });
  }

  return (
    <div className="notification-bell">
      <button
        ref={buttonRef}
        type="button"
        className="glass-icon-btn pressable inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full"
        aria-expanded={open}
        aria-label={unread ? `${unread} unread notifications` : "Notifications"}
        onClick={() => setOpen((value) => !value)}
      >
        <Bell size={16} aria-hidden />
        {unread ? <span className="notification-badge">{unread > 9 ? "9+" : unread}</span> : null}
      </button>
      {open && place
        ? createPortal(
        <>
          <button
            type="button"
            className="notification-scrim"
            aria-label="Close notifications"
            onClick={() => setOpen(false)}
            onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
          />
          <div className="notification-panel" role="dialog" aria-label="Notifications" style={place}>
            <header>
              <strong>Notifications</strong>
              {unread ? (
                <button
                  type="button"
                  className="auth-forgot"
                  disabled={pending}
                  onClick={() =>
                    startTransition(async () => {
                      await markAllNotificationsReadAction();
                      router.refresh();
                    })
                  }
                >
                  Mark all read
                </button>
              ) : null}
            </header>
            {items.length === 0 ? (
              <p className="notification-empty">No activity yet. Purchases, support, and account alerts show up here.</p>
            ) : (
              <ul>
                {items.map((item) => (
                  <li key={item.id}>
                    <button type="button" className={cn(!item.readAt && "is-unread")} onClick={() => openItem(item)}>
                      <strong>{item.title}</strong>
                      {item.body ? <span>{item.body}</span> : null}
                      <em>{timeLabel(item.createdAt)}</em>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <Link href="/dashboard/support" className="notification-footer" onClick={() => setOpen(false)}>
              Open Support
            </Link>
          </div>
        </>,
            document.body,
          )
        : null}
    </div>
  );
}
