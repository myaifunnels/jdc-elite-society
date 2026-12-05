"use server";

import { revalidatePath } from "next/cache";

import { isSafeAssetUrl } from "@/lib/branding";
import { getPublicUserById, setAffiliateAccess, setAffiliatePrograms } from "@/lib/auth-store";
import { getContactByEmail, setContactAffiliateTag } from "@/lib/crm-store";
import {
  approveAllPartnerships,
  deletePayoutAccount,
  makePrimaryPayoutAccount,
  markCyclePaid,
  recordSale,
  savePayoutAccount,
  setPartnerHold,
  upsertCampaign,
  upsertMaterial,
  upsertProfile,
  voidSale,
  wouldCreateSponsorCycle,
} from "@/lib/affiliate-store";
import { hasAffiliateWorkspace, parseAffiliatePrograms, type AffiliateProgramId } from "@/lib/affiliate";
import { DEFAULT_COMMISSION_RATE, formatManilaDate, formatPhp } from "@/lib/pay-cycle";
import { requireAffiliateAccess, requireCapability, requireSessionUser } from "@/lib/session";
import { AffiliateStatus, PayoutMethodKind } from "@/lib/types";

export type PartnershipFormState = {
  error?: string;
  success?: string;
};

function revalidatePartnership() {
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/partnership");
  revalidatePath("/dashboard/partnership", "layout");
}

async function syncUserProgramsToContact(userId: string, programs: AffiliateProgramId[]) {
  const account = await getPublicUserById(userId);
  if (!account) {
    return;
  }
  const contact = await getContactByEmail(account.email);
  if (!contact) {
    return;
  }
  const viewer = { ...account, seeAllContacts: true };
  await setContactAffiliateTag(viewer, contact.id, "pioneer", programs.includes("pioneer"));
  await setContactAffiliateTag(viewer, contact.id, "jdc-partner", programs.includes("jdc-partner"));
}

export async function grantAffiliateAccess(
  _prev: PartnershipFormState,
  formData: FormData,
): Promise<PartnershipFormState> {
  await requireCapability("partnership.admin");
  const userId = String(formData.get("userId") ?? "").trim();
  const sponsorId = String(formData.get("sponsorId") ?? "").trim();
  const programs = parseAffiliatePrograms([
    formData.get("pioneer") === "on" ? "pioneer" : "",
    formData.get("jdcPartner") === "on" ? "jdc-partner" : "",
  ]);
  const rateRaw = Number(formData.get("commissionRate") ?? DEFAULT_COMMISSION_RATE);
  const commissionRate = Number.isFinite(rateRaw) && rateRaw > 0 && rateRaw <= 1 ? rateRaw : DEFAULT_COMMISSION_RATE;

  if (!userId) {
    return { error: "Choose a user to grant access." };
  }
  if (programs.length === 0) {
    return { error: "Choose Pioneer, JDC Partner, or both." };
  }

  if (await wouldCreateSponsorCycle(userId, sponsorId)) {
    return { error: "That sponsor would create a loop in the tree." };
  }

  await setAffiliatePrograms(userId, programs);
  await upsertProfile({
    userId,
    sponsorId,
    status: "active",
    commissionRate,
    programs,
  });
  await syncUserProgramsToContact(userId, programs);
  revalidatePartnership();
  return { success: "Partnership access granted. They will see the campaigns that match their tags." };
}

export async function approveAllPartnershipsAction(): Promise<PartnershipFormState> {
  await requireCapability("partnership.admin");
  const summary = await approveAllPartnerships({
    includePausedWithPrograms: true,
    includeContactTags: true,
  });
  revalidatePartnership();
  return {
    success: `Approved partnerships: ${summary.partnersActivated} activated, ${summary.partnersCreated} created, ${summary.salesApproved} sales approved. Payouts were not marked paid.`,
  };
}

export async function updateAffiliateProfile(
  _prev: PartnershipFormState,
  formData: FormData,
): Promise<PartnershipFormState> {
  await requireCapability("partnership.admin");
  const userId = String(formData.get("userId") ?? "").trim();
  const sponsorId = String(formData.get("sponsorId") ?? "").trim();
  const status = String(formData.get("status") ?? "active") as AffiliateStatus;
  const rateRaw = Number(formData.get("commissionRate") ?? DEFAULT_COMMISSION_RATE);
  const commissionRate = Number.isFinite(rateRaw) && rateRaw > 0 && rateRaw <= 1 ? rateRaw : DEFAULT_COMMISSION_RATE;
  const regenerateCode = String(formData.get("regenerateCode") ?? "") === "on";
  const revoke = String(formData.get("revoke") ?? "") === "on";
  const programs = parseAffiliatePrograms([
    formData.get("pioneer") === "on" ? "pioneer" : "",
    formData.get("jdcPartner") === "on" ? "jdc-partner" : "",
  ]);

  if (!userId) {
    return { error: "Missing partner." };
  }

  if (await wouldCreateSponsorCycle(userId, sponsorId)) {
    return { error: "That sponsor would create a loop in the tree." };
  }

  if (revoke) {
    await setAffiliatePrograms(userId, []);
    await setAffiliateAccess(userId, false);
    await upsertProfile({ userId, sponsorId, status: "paused", commissionRate, programs: [] });
    await syncUserProgramsToContact(userId, []);
    revalidatePartnership();
    return { success: "Access revoked. They no longer see the Partnership workspace." };
  }

  if (programs.length === 0) {
    return { error: "Choose Pioneer, JDC Partner, or both — or revoke access." };
  }

  await setAffiliatePrograms(userId, programs);
  await upsertProfile({
    userId,
    sponsorId,
    status: status === "paused" || status === "invited" ? status : "active",
    commissionRate,
    regenerateCode,
    programs,
  });
  await syncUserProgramsToContact(userId, programs);
  revalidatePartnership();
  return { success: "Partner profile updated." };
}

export async function recordAffiliateSale(
  _prev: PartnershipFormState,
  formData: FormData,
): Promise<PartnershipFormState> {
  await requireCapability("partnership.admin");
  const affiliateUserId = String(formData.get("affiliateUserId") ?? "").trim();
  const grossAmount = Number(formData.get("grossAmount") ?? 0);
  const source = String(formData.get("source") ?? "").trim();
  const soldAt = String(formData.get("soldAt") ?? "").trim();
  const campaignSlug = String(formData.get("campaignSlug") ?? "").trim();

  if (!affiliateUserId) {
    return { error: "Choose the affiliate who earned this sale." };
  }
  if (!Number.isFinite(grossAmount) || grossAmount <= 0) {
    return { error: "Enter the gross sale amount." };
  }

  try {
    const sale = await recordSale({
      affiliateUserId,
      grossAmount,
      source: source || "",
      campaignSlug,
      soldAt: soldAt || undefined,
    });
    revalidatePartnership();
    return {
      success: `Sale recorded. ${sale.commissionAmount.toFixed(2)} commission is in the ${sale.scheduledPayDate} pay cycle.`,
    };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Could not record that sale." };
  }
}

export async function voidAffiliateSale(
  _prev: PartnershipFormState,
  formData: FormData,
): Promise<PartnershipFormState> {
  await requireCapability("partnership.admin");
  const id = String(formData.get("saleId") ?? "").trim();
  const sale = await voidSale(id);
  if (!sale) {
    return { error: "That sale cannot be voided." };
  }
  revalidatePartnership();
  return { success: "Sale voided." };
}

export async function markAffiliateCyclePaid(
  _prev: PartnershipFormState,
  formData: FormData,
): Promise<PartnershipFormState> {
  await requireCapability("partnership.admin");
  const affiliateUserId = String(formData.get("affiliateUserId") ?? "").trim();
  const scheduledPayDate = String(formData.get("scheduledPayDate") ?? "").trim();
  const reference = String(formData.get("reference") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim();

  if (!affiliateUserId || !scheduledPayDate) {
    return { error: "Missing payout cycle." };
  }
  if (!reference) {
    return { error: "Add the GCash or bank reference number first." };
  }

  const payout = await markCyclePaid({ affiliateUserId, scheduledPayDate, reference, note });
  if (!payout) {
    return { error: "There is nothing unpaid in that cycle." };
  }
  revalidatePartnership();
  return { success: `Marked ${formatPhp(payout.amount)} as sent for ${formatManilaDate(scheduledPayDate)}.` };
}

export async function holdPartnerPayout(
  _prev: PartnershipFormState,
  formData: FormData,
): Promise<PartnershipFormState> {
  await requireCapability("partnership.admin");
  const affiliateUserId = String(formData.get("affiliateUserId") ?? "").trim();
  const scheduledPayDate = String(formData.get("scheduledPayDate") ?? "").trim();
  const release = formData.get("release") === "1";
  const note = release ? "" : String(formData.get("note") ?? "").trim() || "On hold";
  if (!affiliateUserId || !scheduledPayDate) {
    return { error: "Missing payout cycle." };
  }
  const count = await setPartnerHold({ affiliateUserId, scheduledPayDate, note });
  if (count === 0) {
    return { error: release ? "Nothing on hold." : "Nothing to hold." };
  }
  revalidatePartnership();
  return { success: release ? `Released ${count} commission(s).` : `Put ${count} commission(s) on hold.` };
}

export async function savePayoutAccountAction(
  _prev: PartnershipFormState,
  formData: FormData,
): Promise<PartnershipFormState> {
  const user = await requireAffiliateAccess();
  const id = String(formData.get("id") ?? "").trim();
  const rawMethod = String(formData.get("method") ?? "gcash");
  const method: PayoutMethodKind =
    rawMethod === "gcash" || rawMethod === "maya" || rawMethod === "other" ? rawMethod : "bank";
  const bankName = method === "gcash" || method === "maya" ? "" : String(formData.get("bankName") ?? "").trim();
  const accountName = String(formData.get("accountName") ?? "").trim();
  const accountNumber = String(formData.get("accountNumber") ?? "").replace(/\s+/g, "").trim();

  if (!accountName || !accountNumber) {
    return { error: "Account name and number are required." };
  }
  if (method === "bank" && !bankName) {
    return { error: "Enter the bank name." };
  }
  if (method === "other" && !bankName) {
    return { error: "Tell us which e-wallet." };
  }
  if ((method === "gcash" || method === "maya") && !/^(\+?63|0)9\d{9}$/.test(accountNumber)) {
    return { error: "Enter the 11-digit mobile number, e.g. 09171234567." };
  }

  try {
    await savePayoutAccount({ id: id || undefined, userId: user.id, method, bankName, accountName, accountNumber });
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Could not save that account." };
  }
  revalidatePartnership();
  return { success: id ? "Payout account updated." : "Payout account added." };
}

export async function makePrimaryPayoutAccountAction(formData: FormData) {
  const user = await requireAffiliateAccess();
  const id = String(formData.get("id") ?? "").trim();
  if (id) await makePrimaryPayoutAccount(user.id, id);
  revalidatePartnership();
}

export async function deletePayoutAccountAction(formData: FormData) {
  const user = await requireAffiliateAccess();
  const id = String(formData.get("id") ?? "").trim();
  if (id) await deletePayoutAccount(user.id, id);
  revalidatePartnership();
}

export async function saveAffiliateCampaign(
  _prev: PartnershipFormState,
  formData: FormData,
): Promise<PartnershipFormState> {
  await requireCapability("partnership.admin");
  const slug = String(formData.get("slug") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const destinationPath = String(formData.get("destinationPath") ?? "").trim();
  const active = String(formData.get("active") ?? "on") === "on";
  const commissionType = String(formData.get("commissionType") ?? "percent") === "fixed" ? "fixed" : "percent";
  // Percent rates are typed as whole numbers (20 = 20%); fixed rates are a peso amount per sale.
  const toRate = (name: string) => {
    const raw = Number(formData.get(name) ?? 0);
    if (!Number.isFinite(raw) || raw < 0) return 0;
    return commissionType === "percent" ? Math.min(raw, 100) / 100 : raw;
  };
  const cookieDays = Math.min(365, Math.max(1, Math.round(Number(formData.get("cookieDays") ?? 30)) || 30));

  if (!slug || !title || !destinationPath.startsWith("/")) {
    return { error: "Slug, title, and an on-site destination path are required." };
  }

  await upsertCampaign({
    slug,
    title,
    description,
    destinationPath,
    active,
    commissionType,
    level1Rate: toRate("level1Rate"),
    level2Rate: toRate("level2Rate"),
    level3Rate: toRate("level3Rate"),
    cookieDays,
  });
  revalidatePartnership();
  return { success: "Campaign saved." };
}

export async function saveAffiliateMaterial(
  _prev: PartnershipFormState,
  formData: FormData,
): Promise<PartnershipFormState> {
  await requireCapability("partnership.admin");
  const title = String(formData.get("title") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const fileUrl = String(formData.get("fileUrl") ?? "").trim();
  const fileName = String(formData.get("fileName") ?? "").trim();
  const sortOrder = Number(formData.get("sortOrder") ?? 0);

  if (!title || !fileUrl) {
    return { error: "Title and file URL are required." };
  }
  if (!isSafeAssetUrl(fileUrl) && !fileUrl.startsWith("/")) {
    return { error: "Use an https URL or a path that starts with /." };
  }

  await upsertMaterial({
    title,
    category,
    fileUrl,
    fileName: fileName || title,
    sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
  });
  revalidatePartnership();
  return { success: "Material added to the kit." };
}

export async function ensureOwnAffiliateProfile() {
  const user = await requireSessionUser();
  if (!hasAffiliateWorkspace(user)) {
    return null;
  }
  const programs: AffiliateProgramId[] =
    user.role === "admin" && user.affiliatePrograms.length === 0
      ? ["pioneer", "jdc-partner"]
      : user.affiliatePrograms;
  return upsertProfile({ userId: user.id, programs, status: "active" });
}
