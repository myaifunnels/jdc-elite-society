"use client";

import { useActionState, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CircleCheck, Pencil, Plus, Trash2, X } from "lucide-react";

import {
  deletePayoutAccountAction,
  makePrimaryPayoutAccountAction,
  PartnershipFormState,
  savePayoutAccountAction,
} from "@/app/dashboard/partnership/actions";
import { FloatField } from "@/components/forms/float-field";
import { payoutMethodLabel, payoutMethodType } from "@/lib/affiliate";
import { AffiliatePayoutAccount, PayoutMethodKind } from "@/lib/types";
import { cn } from "@/lib/utils";

const initial: PartnershipFormState = {};

function lastFour(value: string) {
  const digits = value.replace(/\s+/g, "");
  return digits.slice(-4).padStart(4, "•");
}

/** The card face, shared by the partner view and the admin payout run. */
export function PayoutCardFace({
  account,
  showPrimaryBadge = true,
  compact = false,
}: {
  account: Pick<AffiliatePayoutAccount, "method" | "bankName" | "accountName" | "accountNumber" | "isPrimary">;
  showPrimaryBadge?: boolean;
  compact?: boolean;
}) {
  const tone = account.method === "gcash" ? "is-gcash" : account.method === "maya" ? "is-maya" : "is-bank";
  return (
    <div className={cn("po-card", tone, compact && "is-compact")}>
      <div className="po-card-top">
        <p className="po-card-name">{payoutMethodLabel(account)}</p>
        {showPrimaryBadge && account.isPrimary ? (
          <span className="po-card-badge is-primary">
            <CircleCheck size={12} aria-hidden /> Primary
          </span>
        ) : (
          <span className="po-card-badge">{payoutMethodType(account)}</span>
        )}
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
          <p className="po-card-value">{account.accountName}</p>
        </div>
        <div className="text-right">
          <p className="po-card-label">Type</p>
          <p className="po-card-value">{payoutMethodType(account)}</p>
        </div>
      </div>
    </div>
  );
}

function AccountForm({
  account,
  onClose,
}: {
  account: AffiliatePayoutAccount | null;
  onClose: () => void;
}) {
  const [state, action, pending] = useActionState(savePayoutAccountAction, initial);
  const [kind, setKind] = useState<PayoutMethodKind>(account?.method ?? "gcash");

  useEffect(() => {
    if (state.success) onClose();
  }, [state.success, onClose]);

  const kinds: { id: PayoutMethodKind; label: string }[] = [
    { id: "gcash", label: "GCash" },
    { id: "maya", label: "Maya" },
    { id: "bank", label: "Bank" },
    { id: "other", label: "Other" },
  ];

  // Portal to <body>: the dashboard windows use transforms, which would trap a fixed overlay.
  return createPortal(
    <div className="po-sheet-backdrop" role="presentation" onClick={onClose}>
      <form
        action={action}
        className="po-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={account ? "Edit payout account" : "Add payout account"}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="po-sheet-head">
          <p className="po-sheet-title">{account ? "Edit payout account" : "Add payout account"}</p>
          <button type="button" className="po-icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} aria-hidden />
          </button>
        </div>
        {account ? <input type="hidden" name="id" value={account.id} /> : null}
        <input type="hidden" name="method" value={kind} />
        <div className="po-kinds" role="radiogroup" aria-label="Where should we send your money?">
          {kinds.map((item) => (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={kind === item.id}
              className={cn("po-kind", kind === item.id && "is-active")}
              onClick={() => setKind(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        {kind === "bank" || kind === "other" ? (
          <FloatField label={kind === "bank" ? "Bank name (e.g. BDO, BPI)" : "Which e-wallet?"}>
            <input name="bankName" defaultValue={account?.bankName ?? ""} required placeholder=" " />
          </FloatField>
        ) : null}
        <FloatField label="Account name (as shown in the app)">
          <input name="accountName" defaultValue={account?.accountName ?? ""} required placeholder=" " />
        </FloatField>
        <FloatField label={kind === "gcash" || kind === "maya" ? "Mobile number" : "Account number"}>
          <input
            name="accountNumber"
            defaultValue={account?.accountNumber ?? ""}
            required
            inputMode="numeric"
            placeholder=" "
          />
        </FloatField>
        <p className="text-xs text-[var(--muted)]">Only you and the JDC finance team can see the full number.</p>
        {state.error ? <p className="text-sm text-red-400">{state.error}</p> : null}
        <button type="submit" disabled={pending} className="pp-btn is-primary w-full disabled:opacity-70">
          {pending ? "Saving…" : account ? "Save changes" : "Add account"}
        </button>
      </form>
    </div>,
    document.body,
  );
}

export function PayoutAccountCards({
  accounts,
  max,
}: {
  accounts: AffiliatePayoutAccount[];
  max: number;
}) {
  const [editing, setEditing] = useState<AffiliatePayoutAccount | "new" | null>(null);
  const close = () => setEditing(null);

  return (
    <>
      <div className="po-cards">
        {accounts.map((account) => (
          <div key={account.id} className="po-card-slot">
            <PayoutCardFace account={account} />
            <div className="po-card-actions">
              {account.isPrimary ? (
                <span className="po-primary-note">
                  <CircleCheck size={14} aria-hidden /> Payouts go here
                </span>
              ) : (
                <form action={makePrimaryPayoutAccountAction}>
                  <input type="hidden" name="id" value={account.id} />
                  <button type="submit" className="po-ghost-btn">
                    Make primary
                  </button>
                </form>
              )}
              <button type="button" className="po-ghost-btn" onClick={() => setEditing(account)}>
                <Pencil size={13} aria-hidden /> Edit
              </button>
              <form
                action={deletePayoutAccountAction}
                onSubmit={(event) => {
                  if (!window.confirm(`Delete this ${payoutMethodLabel(account)} account?`)) event.preventDefault();
                }}
              >
                <input type="hidden" name="id" value={account.id} />
                <button type="submit" className="po-ghost-btn is-icon" aria-label={`Delete ${payoutMethodLabel(account)}`}>
                  <Trash2 size={14} aria-hidden />
                </button>
              </form>
            </div>
          </div>
        ))}
        {accounts.length < max ? (
          <button type="button" className="po-add" onClick={() => setEditing("new")}>
            <span className="po-add-icon">
              <Plus size={20} aria-hidden />
            </span>
            <span className="po-add-title">Add payout account</span>
            <span className="po-add-copy">GCash, Maya or bank</span>
          </button>
        ) : null}
      </div>
      {editing ? <AccountForm account={editing === "new" ? null : editing} onClose={close} /> : null}
    </>
  );
}
