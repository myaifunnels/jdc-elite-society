"use server";

import { revalidatePath } from "next/cache";

import {
  deletePayoutAccount,
  listPayoutAccounts,
  makePrimaryPayoutAccount,
  savePayoutAccount,
} from "@/lib/affiliate-store";
import {
  normalizeSlotNumber,
  PAYMENT_SLOTS,
  pickPayoutAccount,
  slotOf,
  validateSlotNumber,
  type PaymentSlot,
} from "@/lib/payment-methods";
import { isValidQrPh, qrProvider } from "@/lib/qr-ph";
import { requireSessionUser } from "@/lib/session";

export type PaymentMethodFormState = {
  error?: string;
  success?: string;
};

function revalidatePaymentMethod() {
  revalidatePath("/dashboard/payment-method");
  revalidatePath("/dashboard/partnership/payouts");
  revalidatePath("/dashboard/partnership", "layout");
}

/** Keeps GCash as the account that receives Friday payouts (BPI when there is no GCash). */
async function syncPayoutAccount(userId: string) {
  const accounts = await listPayoutAccounts(userId);
  const target = pickPayoutAccount(accounts);
  if (target && !target.isPrimary) {
    await makePrimaryPayoutAccount(userId, target.id);
  }
}

export async function savePaymentMethodAction(
  _prev: PaymentMethodFormState,
  formData: FormData,
): Promise<PaymentMethodFormState> {
  const user = await requireSessionUser();
  const rawSlot = String(formData.get("slot") ?? "");
  if (rawSlot !== "gcash" && rawSlot !== "bpi") {
    return { error: "Only GCash and BPI are accepted." };
  }
  const slot: PaymentSlot = rawSlot;
  const accountName = String(formData.get("accountName") ?? "")
    .replace(/\s+/g, " ")
    .trim();
  const accountNumber = normalizeSlotNumber(
    slot,
    String(formData.get("accountNumber") ?? ""),
  );

  if (accountName.length < 2) {
    return { error: "Enter the account name exactly as it shows in your app." };
  }
  const numberError = validateSlotNumber(slot, accountNumber);
  if (numberError) {
    return { error: numberError };
  }

  // One account per slot: editing or re-adding GCash/BPI updates the saved one.
  const existing = (await listPayoutAccounts(user.id)).find(
    (item) => slotOf(item) === slot,
  );

  // The payment QR is required so Finance can scan it and pay the right person.
  const qrPayload =
    String(formData.get("qrPayload") ?? "").trim() || existing?.qrPayload || "";
  if (!qrPayload) {
    return {
      error: `Upload your ${PAYMENT_SLOTS[slot].label} QR code to continue.`,
    };
  }
  if (!isValidQrPh(qrPayload)) {
    return {
      error:
        "That QR code can't be used for payments. Upload the QR from your GCash or BPI app.",
    };
  }
  const provider = qrProvider(qrPayload);
  if (provider && provider !== PAYMENT_SLOTS[slot].label) {
    return {
      error: `That looks like a ${provider} QR. Upload your ${PAYMENT_SLOTS[slot].label} QR here.`,
    };
  }
  try {
    await savePayoutAccount({
      id: existing?.id,
      userId: user.id,
      method: slot === "gcash" ? "gcash" : "bank",
      bankName: slot === "gcash" ? "" : "BPI",
      accountName,
      accountNumber,
      qrPayload,
    });
    await syncPayoutAccount(user.id);
  } catch (error) {
    return {
      error:
        error instanceof Error ? error.message : "Could not save that account.",
    };
  }
  revalidatePaymentMethod();
  return {
    success: `${PAYMENT_SLOTS[slot].label} ${existing ? "updated" : "added"}.`,
  };
}

export async function removePaymentMethodAction(formData: FormData) {
  const user = await requireSessionUser();
  const id = String(formData.get("id") ?? "").trim();
  if (id) {
    await deletePayoutAccount(user.id, id);
    await syncPayoutAccount(user.id);
  }
  revalidatePaymentMethod();
}
