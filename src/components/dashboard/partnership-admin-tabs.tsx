import Link from "next/link";

import { cn } from "@/lib/utils";

export type PartnershipAdminTab = "actions" | "payouts" | "campaigns";

export function PartnershipAdminTabs({ active }: { active: PartnershipAdminTab }) {
  return (
    <div className="macos-toolbar" style={{ padding: "0 0 0.9rem" }}>
      <div className="macos-segment" style={{ gridTemplateColumns: "1fr 1fr 1fr", width: "min(26rem, 100%)" }}>
        <Link href="/dashboard/partnership/admin" className={cn(active === "actions" && "is-active")}>
          Actions
        </Link>
        <Link href="/dashboard/partnership/admin/payouts" className={cn(active === "payouts" && "is-active")}>
          Payouts
        </Link>
        <Link href="/dashboard/partnership/admin?tab=campaigns" className={cn(active === "campaigns" && "is-active")}>
          Campaigns
        </Link>
      </div>
    </div>
  );
}
