"use client";

import { useActionState, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CircleCheck, Lock, Pencil, Plus, Trash2, X } from "lucide-react";

import {
  PaymentMethodFormState,
  removePaymentMethodAction,
  savePaymentMethodAction,
} from "@/app/dashboard/payment-method/actions";
import { FloatField } from "@/components/forms/float-field";
import { payoutMethodLabel, payoutMethodType } from "@/lib/affiliate";
import {
  formatSlotNumber,
  PAYMENT_SLOTS,
  SLOT_ORDER,
  slotOf,
  type PaymentSlot,
} from "@/lib/payment-methods";
import { AffiliatePayoutAccount } from "@/lib/types";
import { cn } from "@/lib/utils";

const initial: PaymentMethodFormState = {};

function lastFour(value: string) {
  const digits = value.replace(/\D+/g, "");
  return digits.slice(-4).padStart(4, "•");
}

type FaceAccount = Pick<AffiliatePayoutAccount, "method" | "bankName" | "accountName" | "accountNumber" | "isPrimary">;

/** The card face, shared by the Payment Method tab, the Payouts tab and the admin payout run. */
export function PayoutCardFace({
  account,
  showPrimaryBadge = true,
  compact = false,
  badge,
}: {
  account: FaceAccount;
  showPrimaryBadge?: boolean;
  compact?: boolean;
  /** Overrides the top-right badge text (e.g. "Secondary"). */
  badge?: string;
}) {
  const slot = slotOf(account);
  const tone =
    slot === "bpi" ? "is-bpi" : account.method === "gcash" ? "is-gcash" : account.method === "maya" ? "is-maya" : "is-bank";
  const badgeText = badge ?? (showPrimaryBadge && account.isPrimary ? "Primary" : payoutMethodType(account));
  const isPrimaryBadge = badgeText === "Primary";
  return (
    <div className={cn("po-card", tone, compact && "is-compact")}>
      <div className="po-card-top">
        <p className="po-card-name">{payoutMethodLabel(account)}</p>
        <span className={cn("po-card-badge", isPrimaryBadge && "is-primary")}>
          {isPrimaryBadge ? <CircleCheck size={12} aria-hidden /> : null} {badgeText}
        </span>
      </div>
      <div className="po-card-mid">
        <span className="po-chip" aria-hidden />
        <span className="po-mark" aria-hidden>
          JDC
        </span>
      </div>
      <p className="po-card-number" aria-label={`Account ending in ${lastFour(account.accountNumber)}`}>
        •••• &nbsp;•••• &nbsp;{lastFour(account.accountNumber)}
      </p>
      <div className="po-card-foot">
        <div>
          <p className="po-card-label">Account name</p>
          <p className="po-card-value">{account.accountName || "Your name"}</p>
        </div>
        <div className="text-right">
          <p className="po-card-label">Type</p>
          <p className="po-card-value">{payoutMethodType(account)}</p>
        </div>
      </div>
    </div>
  );
}

function slotAccount(slot: PaymentSlot, accountName: string, accountNumber: string): FaceAccount {
  return {
    method: slot === "gcash" ? "gcash" : "bank",
    bankName: slot === "gcash" ? "" : "BPI",
    accountName,
    accountNumber,
    isPrimary: slot === "gcash",
  };
}

function MethodSheet({
  slot,
  account,
  onClose,
}: {
  slot: PaymentSlot;
  account: AffiliatePayoutAccount | null;
  onClose: () => void;
}) {
  const info = PAYMENT_SLOTS[slot];
  const [state, action, pending] = useActionState(savePaymentMethodAction, initial);
  const [name, setName] = useState(account?.accountName ?? "");
  const [number, setNumber] = useState(account ? formatSlotNumber(slot, account.accountNumber) : "");
  const digits = number.replace(/\D+/g, "");
  const complete = digits.length === info.digits;

  useEffect(() => {
    if (state.success) onClose();
  }, [state.success, onClose]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const title = `${account ? "Edit" : "Add"} ${info.label}`;

  // Portal to <body>: the dashboard windows use transforms, which would trap a fixed overlay.
  return createPortal(
    <div className="po-sheet-backdrop" role="presentation" onClick={onClose}>
      <form
        action={action}
        className={`po-sheet pm-sheet pm-sheet-${slot}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="po-sheet-head">
          <div>
            <p className="po-sheet-title">{title}</p>
            <p className="pm-sheet-sub">
              {info.role} · {info.blurb}
            </p>
          </div>
          <button type="button" className="po-icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} aria-hidden />
          </button>
        </div>

        <div className="pm-preview" aria-hidden>
          <PayoutCardFace account={slotAccount(slot, name, digits)} badge={info.role} />
        </div>

        <input type="hidden" name="slot" value={slot} />
        <FloatField label="Account name (as shown in your app)">
          <input
            name="accountName"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            autoComplete="name"
            placeholder=" "
          />
        </FloatField>
        <FloatField label={info.numberLabel}>
          <input
            name="accountNumber"
            value={number}
            onChange={(event) => setNumber(formatSlotNumber(slot, event.target.value))}
            required
            inputMode="numeric"
            autoComplete="off"
            placeholder=" "
          />
        </FloatField>
        <p className={cn("pm-hint", complete && "is-ok")}>
          {complete ? <CircleCheck size={13} aria-hidden /> : null}
          {complete ? "Looks good." : `${info.hint} Example: ${info.example}`}
        </p>

        <p className="pm-safe">
          <Lock size={14} aria-hidden />
          <span>
            We only need the name and number to send your money. JDC will never ask for your PIN, OTP, password or card
            details.
          </span>
        </p>
        {state.error ? <p className="pm-error">{state.error}</p> : null}
        <button type="submit" disabled={pending} className="pp-btn is-primary w-full disabled:opacity-70">
          {pending ? "Saving…" : account ? "Save changes" : `Add ${info.label}`}
        </button>
      </form>
    </div>,
    document.body,
  );
}

function RemoveButton({ account, label }: { account: AffiliatePayoutAccount; label: string }) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!armed) return;
    const timer = window.setTimeout(() => setArmed(false), 4000);
    return () => window.clearTimeout(timer);
  }, [armed]);

  return (
    <form
      action={removePaymentMethodAction}
      onSubmit={(event) => {
        if (!armed) {
          event.preventDefault();
          setArmed(true);
        }
      }}
    >
      <input type="hidden" name="id" value={account.id} />
      <button
        type="submit"
        className={cn("po-ghost-btn", armed ? "is-danger" : "is-icon")}
        aria-label={armed ? `Tap again to remove ${label}` : `Remove ${label}`}
      >
        <Trash2 size={14} aria-hidden />
        {armed ? "Tap again to remove" : null}
      </button>
    </form>
  );
}

/** GCash (Primary) and BPI (Secondary) payout slots, plus any older accounts saved before the rule. */
export function PaymentMethodSlots({ accounts }: { accounts: AffiliatePayoutAccount[] }) {
  const [editing, setEditing] = useState<PaymentSlot | null>(null);
  const close = () => setEditing(null);
  const bySlot = (slot: PaymentSlot) => accounts.find((item) => slotOf(item) === slot) ?? null;
  const older = accounts.filter((item) => slotOf(item) === null);
  const hasGcash = Boolean(bySlot("gcash"));

  return (
    <>
      <div className="po-cards pm-cards">
        {SLOT_ORDER.map((slot) => {
          const info = PAYMENT_SLOTS[slot];
          const account = bySlot(slot);
          if (!account) {
            return (
              <div key={slot} className="po-card-slot">
                <button type="button" className={cn("po-add", `pm-add-${slot}`)} onClick={() => setEditing(slot)}>
                  <span className="pm-add-role">{info.role}</span>
                  <span className="po-add-icon">
                    <Plus size={20} aria-hidden />
                  </span>
                  <span className="po-add-title">Add {info.label}</span>
                  <span className="po-add-copy">{info.blurb}</span>
                </button>
              </div>
            );
          }
          const receives = account.isPrimary;
          return (
            <div key={slot} className="po-card-slot">
              <PayoutCardFace account={account} badge={info.role} />
              <div className="po-card-actions">
                <span className={cn("po-primary-note", !receives && "is-muted")}>
                  {receives ? <CircleCheck size={14} aria-hidden /> : null}
                  {receives
                    ? hasGcash || slot === "gcash"
                      ? "Friday payouts go here"
                      : "Payouts go here until you add GCash"
                    : "Backup account"}
                </span>
                <button type="button" className="po-ghost-btn" onClick={() => setEditing(slot)}>
                  <Pencil size={13} aria-hidden /> Edit
                </button>
                <RemoveButton account={account} label={info.label} />
              </div>
            </div>
          );
        })}
      </div>

      {older.length ? (
        <div className="pm-older">
          <p className="pm-older-title">Older saved accounts</p>
          <p className="pm-older-copy">
            JDC now pays to GCash or BPI only.{" "}
            {hasGcash || bySlot("bpi")
              ? "You can remove these."
              : "Add your GCash above, then remove these."}
          </p>
          <ul className="pm-older-list">
            {older.map((account) => (
              <li key={account.id}>
                <span>
                  <strong>{payoutMethodLabel(account)}</strong> · ending {lastFour(account.accountNumber)} ·{" "}
                  {account.accountName}
                  {account.isPrimary ? <span className="pm-older-tag">Receiving payouts for now</span> : null}
                </span>
                <RemoveButton account={account} label={payoutMethodLabel(account)} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {editing ? <MethodSheet slot={editing} account={bySlot(editing)} onClose={close} /> : null}
    </>
  );
}
