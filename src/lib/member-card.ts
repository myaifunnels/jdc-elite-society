import type { MemberCardData } from "@/components/dashboard/member-card";
import { campaignsForPrograms } from "@/lib/affiliate";
import { brandedUrl, getProfile, listCampaigns, listSales } from "@/lib/affiliate-store";
import type { AuthUser } from "@/lib/types";

const ELITE_SLUG = "jdc-elite-society";

/** Stable, readable member ID from the account id, e.g. JDC-2026-4F7K. */
export function memberIdFor(user: Pick<AuthUser, "id" | "createdAt">) {
  let hash = 2166136261;
  for (const char of user.id) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  const code = (hash >>> 0).toString(36).toUpperCase().padStart(6, "0").slice(-6);
  const year = new Date(user.createdAt).getFullYear();
  return `JDC-${Number.isFinite(year) ? year : "0000"}-${code}`;
}

function memberSince(createdAt: string) {
  const date = new Date(createdAt);
  if (Number.isNaN(date.getTime())) return "2026";
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "Asia/Manila" });
}

export async function getMemberCardData(user: AuthUser, partner: boolean): Promise<MemberCardData> {
  let partnerUrl: string | undefined;
  let directs = 0;

  if (partner) {
    const [profile, rules, sales] = await Promise.all([
      getProfile(user.id).catch(() => null),
      listCampaigns(true).catch(() => []),
      listSales(user.id).catch(() => []),
    ]);
    if (profile) {
      const active = new Set(rules.map((item) => item.slug));
      const allowed = campaignsForPrograms(profile.programs?.length ? profile.programs : user.affiliatePrograms, user.role === "admin").filter(
        (item) => active.has(item.slug),
      );
      const pick = allowed.find((item) => item.slug === ELITE_SLUG) ?? allowed[0];
      if (pick) partnerUrl = brandedUrl(profile.code, pick.slug);
    }
    directs = sales.filter((sale) => sale.level === 1 && sale.status !== "void").length;
  }

  return {
    name: user.name || "JDC Member",
    photoUrl: user.facebookPhotoUrl || undefined,
    memberId: memberIdFor(user),
    tier: user.role === "admin" ? "Coach" : partner ? "Elite Builder" : "Elite Member",
    verified: user.accountStatus === "verified" || user.paymentVerified,
    memberSince: memberSince(user.createdAt),
    directs,
    partnerUrl,
  };
}
