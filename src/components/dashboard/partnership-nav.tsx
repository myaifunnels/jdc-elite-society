"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FolderDown,
  LayoutDashboard,
  Megaphone,
  Landmark,
  Network,
  QrCode,
  Shield,
  Wallet,
} from "lucide-react";

import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard/partnership", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/partnership/link", label: "Link & QR", icon: QrCode },
  { href: "/dashboard/partnership/campaigns", label: "Campaigns", icon: Megaphone },
  { href: "/dashboard/partnership/team", label: "Genealogy", icon: Network },
  { href: "/dashboard/partnership/materials", label: "Materials", icon: FolderDown },
  { href: "/dashboard/partnership/payouts", label: "Payouts", icon: Wallet },
];

export function PartnershipNav({ isAdmin }: { isAdmin: boolean }) {
  const pathname = usePathname();
  const links = isAdmin
    ? [
        ...items,
        { href: "/dashboard/partnership/admin/payouts", label: "Payout Run", icon: Landmark },
        { href: "/dashboard/partnership/admin", label: "Admin", icon: Shield },
      ]
    : items;

  return (
    <nav aria-label="Partnership" className="pp-nav">
      {links.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === "/dashboard/partnership"
            ? pathname === item.href
            : item.href === "/dashboard/partnership/admin"
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn("pp-nav-item", active && "is-active")}
            aria-current={active ? "page" : undefined}
          >
            <Icon size={14} aria-hidden />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
