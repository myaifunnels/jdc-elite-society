import type { AffiliatePayoutAccount } from "@/lib/types";

/**
 * Owner rule (Dec 16 2026): members keep exactly two payout methods.
 * GCash is the Primary (Friday payouts go here); BPI is the Secondary (backup).
 * We only store the account name and the mobile/account number, never card numbers, PINs or CVV.
 */
export type PaymentSlot = "gcash" | "bpi";

export const PAYMENT_SLOTS: Record<
  PaymentSlot,
  {
    label: string;
    role: "Primary" | "Secondary";
    type: "E-wallet" | "Bank";
    numberLabel: string;
    hint: string;
    digits: number;
    example: string;
    blurb: string;
    qrHint: string;
  }
> = {
  gcash: {
    label: "GCash",
    role: "Primary",
    type: "E-wallet",
    numberLabel: "GCash mobile number",
    hint: "The 11-digit number you use to log in to GCash.",
    digits: 11,
    example: "0917 123 4567",
    blurb: "Your Friday payouts go here.",
    qrHint:
      "Open GCash, tap your QR (Receive money), then screenshot or download it and upload it here.",
  },
  bpi: {
    label: "BPI",
    role: "Secondary",
    type: "Bank",
    numberLabel: "BPI account number",
    hint: "10 digits. Find it in the BPI app or on your passbook.",
    digits: 10,
    example: "1234 5678 90",
    blurb: "Backup, used if GCash can't receive.",
    qrHint:
      "Open the BPI app, go to QR (Receive / QR Ph), save or screenshot your QR and upload it here.",
  },
};

export const SLOT_ORDER: PaymentSlot[] = ["gcash", "bpi"];

type AccountLike = Pick<AffiliatePayoutAccount, "method" | "bankName">;

export function slotOf(account: AccountLike): PaymentSlot | null {
  if (account.method === "gcash") return "gcash";
  if (
    account.method === "bank" &&
    /^\s*(bpi\b|bank of the philippine islands)/i.test(account.bankName)
  )
    return "bpi";
  return null;
}

/** Digits only; a GCash number typed as +63 / 63 becomes 09XXXXXXXXX. */
export function normalizeSlotNumber(slot: PaymentSlot, raw: string) {
  let digits = raw.replace(/\D+/g, "");
  if (slot === "gcash" && digits.startsWith("63") && digits.length === 12)
    digits = `0${digits.slice(2)}`;
  if (slot === "gcash" && digits.startsWith("9") && digits.length === 10)
    digits = `0${digits}`;
  return digits;
}

export function validateSlotNumber(
  slot: PaymentSlot,
  digits: string,
): string | null {
  if (slot === "gcash") {
    return /^09\d{9}$/.test(digits)
      ? null
      : "Enter your 11-digit GCash number, e.g. 0917 123 4567.";
  }
  return /^\d{10}$/.test(digits)
    ? null
    : "Enter your 10-digit BPI account number.";
}

/** Groups digits while typing: GCash 4-3-4, BPI 4-4-2. */
export function formatSlotNumber(slot: PaymentSlot, raw: string) {
  const digits = raw.replace(/\D+/g, "").slice(0, PAYMENT_SLOTS[slot].digits);
  const groups = slot === "gcash" ? [4, 3, 4] : [4, 4, 2];
  const out: string[] = [];
  let cursor = 0;
  for (const size of groups) {
    if (cursor >= digits.length) break;
    out.push(digits.slice(cursor, cursor + size));
    cursor += size;
  }
  return out.join(" ");
}

/** Which saved account should receive Friday payouts: GCash, else BPI, else any older account. */
export function pickPayoutAccount<
  T extends AccountLike & { isPrimary: boolean },
>(accounts: T[]) {
  return (
    accounts.find((item) => slotOf(item) === "gcash") ??
    accounts.find((item) => slotOf(item) === "bpi") ??
    accounts.find((item) => item.isPrimary) ??
    accounts[0] ??
    null
  );
}
