"use client";

import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  CircleAlert,
  CircleCheck,
  Lock,
  Pencil,
  Plus,
  QrCode,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import QRCode from "qrcode";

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
import { isValidQrPh, qrAccountName, qrProvider } from "@/lib/qr-ph";
import { AffiliatePayoutAccount } from "@/lib/types";
import { cn } from "@/lib/utils";

const initial: PaymentMethodFormState = {};

function lastFour(value: string) {
  const digits = value.replace(/\D+/g, "");
  return digits.slice(-4).padStart(4, "•");
}

type FaceAccount = Pick<
  AffiliatePayoutAccount,
  "method" | "bankName" | "accountName" | "accountNumber" | "isPrimary"
> & {
  qrPayload?: string;
};

/** Crisp SVG of a QR payload: re-drawn from the decoded data so it always scans. */
export function QrSvg({
  payload,
  className,
}: {
  payload: string;
  className?: string;
}) {
  const svg = useMemo(() => {
    try {
      const code = QRCode.create(payload, { errorCorrectionLevel: "M" });
      const size = code.modules.size;
      const quiet = 2;
      let path = "";
      for (let y = 0; y < size; y += 1) {
        for (let x = 0; x < size; x += 1) {
          if (code.modules.get(x, y))
            path += `M${x + quiet} ${y + quiet}h1v1h-1z`;
        }
      }
      return { path, box: size + quiet * 2 };
    } catch {
      return null;
    }
  }, [payload]);
  if (!svg) return null;
  return (
    <svg
      className={className}
      viewBox={`0 0 ${svg.box} ${svg.box}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Payment QR code"
    >
      <rect width={svg.box} height={svg.box} fill="#fff" />
      <path d={svg.path} fill="#000" />
    </svg>
  );
}

function QrZoom({
  payload,
  title,
  onClose,
}: {
  payload: string;
  title: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const name = qrAccountName(payload);
  return createPortal(
    <div className="po-sheet-backdrop" role="presentation" onClick={onClose}>
      <div
        className="pm-zoom"
        role="dialog"
        aria-modal="true"
        aria-label={`${title} QR code`}
      >
        <p className="po-sheet-title">{title}</p>
        <QrSvg payload={payload} className="pm-zoom-qr" />
        {name ? <p className="pm-zoom-name">Name on QR: {name}</p> : null}
        <p className="pm-sheet-sub">
          Scan with any GCash or bank app. Tap anywhere to close.
        </p>
      </div>
    </div>,
    document.body,
  );
}

/** The card face, shared by the Payment Method tab, the Payouts tab and the admin payout run. */
export function PayoutCardFace({
  account,
  showPrimaryBadge = true,
  compact = false,
  badge,
  showQr = true,
  qrPlaceholder = "QR needed",
}: {
  account: FaceAccount;
  showPrimaryBadge?: boolean;
  compact?: boolean;
  /** Overrides the top-right badge text (e.g. "Secondary"). */
  badge?: string;
  /** Show the payment QR panel on the right of the card. */
  showQr?: boolean;
  qrPlaceholder?: string;
}) {
  const [zoom, setZoom] = useState(false);
  const slot = slotOf(account);
  const tone =
    slot === "bpi"
      ? "is-bpi"
      : account.method === "gcash"
        ? "is-gcash"
        : account.method === "maya"
          ? "is-maya"
          : "is-bank";
  const badgeText =
    badge ??
    (showPrimaryBadge && account.isPrimary
      ? "Primary"
      : payoutMethodType(account));
  const isPrimaryBadge = badgeText === "Primary";
  const label = payoutMethodLabel(account);
  const qr = account.qrPayload ?? "";

  if (!showQr) {
    return (
      <div className={cn("po-card", tone, compact && "is-compact")}>
        <div className="po-card-top">
          <p className="po-card-name">{label}</p>
          <span className={cn("po-card-badge", isPrimaryBadge && "is-primary")}>
            {isPrimaryBadge ? <CircleCheck size={12} aria-hidden /> : null}{" "}
            {badgeText}
          </span>
        </div>
        <div className="po-card-mid">
          <span className="po-chip" aria-hidden />
          <span className="po-mark" aria-hidden>
            JDC
          </span>
        </div>
        <p
          className="po-card-number"
          aria-label={`Account ending in ${lastFour(account.accountNumber)}`}
        >
          •••• &nbsp;•••• &nbsp;{lastFour(account.accountNumber)}
        </p>
        <div className="po-card-foot">
          <div>
            <p className="po-card-label">Account name</p>
            <p className="po-card-value">
              {account.accountName || "Your name"}
            </p>
          </div>
          <div className="text-right">
            <p className="po-card-label">Type</p>
            <p className="po-card-value">{payoutMethodType(account)}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="po-card-wrap">
      <div className={cn("po-card has-qr", tone, compact && "is-compact")}>
        <div className="po-card-info">
          <p className="po-card-name">{label}</p>
          <span className={cn("po-card-badge", isPrimaryBadge && "is-primary")}>
            {isPrimaryBadge ? <CircleCheck size={11} aria-hidden /> : null}{" "}
            {badgeText}
          </span>
          <div className="po-card-mid">
            <span className="po-chip" aria-hidden />
            <span className="po-mark" aria-hidden>
              JDC
            </span>
          </div>
          <p
            className="po-card-number"
            aria-label={`Account ending in ${lastFour(account.accountNumber)}`}
          >
            •••• {lastFour(account.accountNumber)}
          </p>
          <p className="po-card-value po-card-holder">
            {account.accountName || "Your name"}
          </p>
        </div>
        {qr ? (
          <button
            type="button"
            className="po-card-qr"
            onClick={() => setZoom(true)}
            aria-label={`Show ${label} QR code bigger`}
          >
            <QrSvg payload={qr} className="po-card-qr-svg" />
          </button>
        ) : (
          <div className="po-card-qr is-empty">
            <QrCode size={compact ? 22 : 28} strokeWidth={1.5} aria-hidden />
            <span>{qrPlaceholder}</span>
          </div>
        )}
      </div>
      {zoom && qr ? (
        <QrZoom
          payload={qr}
          title={`${label} · ${account.accountName}`}
          onClose={() => setZoom(false)}
        />
      ) : null}
    </div>
  );
}

function slotAccount(
  slot: PaymentSlot,
  accountName: string,
  accountNumber: string,
  qrPayload: string,
): FaceAccount {
  return {
    qrPayload,
    method: slot === "gcash" ? "gcash" : "bank",
    bankName: slot === "gcash" ? "" : "BPI",
    accountName,
    accountNumber,
    isPrimary: slot === "gcash",
  };
}

/** Reads the QR from an uploaded picture (screenshot or photo). Tries a few sizes for big photos. */
async function decodeQrImage(file: File): Promise<string | null> {
  const { default: jsQR } = await import("jsqr");
  const url = URL.createObjectURL(file);
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("bad image"));
      img.src = url;
    });
    const longest = Math.max(image.naturalWidth, image.naturalHeight);
    for (const target of [1600, 1000, 600, longest]) {
      const scale = Math.min(1, target / longest);
      const width = Math.max(1, Math.round(image.naturalWidth * scale));
      const height = Math.max(1, Math.round(image.naturalHeight * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) return null;
      context.fillStyle = "#fff";
      context.fillRect(0, 0, width, height);
      context.drawImage(image, 0, 0, width, height);
      const found = jsQR(
        context.getImageData(0, 0, width, height).data,
        width,
        height,
        {
          inversionAttempts: "attemptBoth",
        },
      );
      if (found?.data) return found.data.trim();
    }
    return null;
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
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
  const [state, action, pending] = useActionState(
    savePaymentMethodAction,
    initial,
  );
  const [name, setName] = useState(account?.accountName ?? "");
  const [number, setNumber] = useState(
    account ? formatSlotNumber(slot, account.accountNumber) : "",
  );
  const digits = number.replace(/\D+/g, "");
  const complete = digits.length === info.digits;
  const [qr, setQr] = useState(account?.qrPayload ?? "");
  const [qrError, setQrError] = useState("");
  const [reading, setReading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const qrName = qr ? qrAccountName(qr) : "";

  async function readQr(file: File) {
    setQrError("");
    setReading(true);
    try {
      const payload = await decodeQrImage(file);
      if (!payload) {
        setQrError(
          "We couldn't read a QR code in that picture. Use a clear screenshot of your QR.",
        );
        return;
      }
      if (!isValidQrPh(payload)) {
        setQrError(
          `That QR isn't a payment QR. Upload the QR from your ${info.label} app.`,
        );
        return;
      }
      const provider = qrProvider(payload);
      if (provider && provider !== info.label) {
        setQrError(
          `That looks like a ${provider} QR. Upload your ${info.label} QR here.`,
        );
        return;
      }
      setQr(payload);
    } finally {
      setReading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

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
          <button
            type="button"
            className="po-icon-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={16} aria-hidden />
          </button>
        </div>

        <div className="pm-preview" aria-hidden>
          <PayoutCardFace
            account={slotAccount(slot, name, digits, qr)}
            badge={info.role}
            qrPlaceholder="Your QR shows here"
          />
        </div>

        <input type="hidden" name="slot" value={slot} />
        <input type="hidden" name="qrPayload" value={qr} />

        <div
          className={cn("pm-qr-upload", qr && "is-done", qrError && "is-error")}
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="sr-only"
            id={`qr-file-${slot}`}
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void readQr(file);
            }}
          />
          <label htmlFor={`qr-file-${slot}`} className="pm-qr-btn">
            {qr ? (
              <CircleCheck size={16} aria-hidden />
            ) : (
              <Upload size={16} aria-hidden />
            )}
            {reading
              ? "Reading QR…"
              : qr
                ? `Replace ${info.label} QR`
                : `Upload your ${info.label} QR (required)`}
          </label>
          {qrError ? (
            <p className="pm-qr-note is-error">
              <CircleAlert size={13} aria-hidden /> {qrError}
            </p>
          ) : qr ? (
            <p className="pm-qr-note is-ok">
              {qrName
                ? `QR works. Name on QR: "${qrName}". Make sure this is you.`
                : "QR works. Make sure it is your own QR."}
            </p>
          ) : (
            <p className="pm-qr-note">{info.qrHint}</p>
          )}
        </div>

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
            onChange={(event) =>
              setNumber(formatSlotNumber(slot, event.target.value))
            }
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
            We only need the name and number to send your money. JDC will never
            ask for your PIN, OTP, password or card details.
          </span>
        </p>
        {state.error ? <p className="pm-error">{state.error}</p> : null}
        <button
          type="submit"
          disabled={pending || !qr}
          className="pp-btn is-primary w-full disabled:opacity-60"
        >
          {pending
            ? "Saving…"
            : !qr
              ? "Upload your QR first"
              : account
                ? "Save changes"
                : `Add ${info.label}`}
        </button>
      </form>
    </div>,
    document.body,
  );
}

function RemoveButton({
  account,
  label,
}: {
  account: AffiliatePayoutAccount;
  label: string;
}) {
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
export function PaymentMethodSlots({
  accounts,
}: {
  accounts: AffiliatePayoutAccount[];
}) {
  const [editing, setEditing] = useState<PaymentSlot | null>(null);
  const close = () => setEditing(null);
  const bySlot = (slot: PaymentSlot) =>
    accounts.find((item) => slotOf(item) === slot) ?? null;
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
                <button
                  type="button"
                  className={cn("po-add", `pm-add-${slot}`)}
                  onClick={() => setEditing(slot)}
                >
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
              {!account.qrPayload ? (
                <button
                  type="button"
                  className="pm-qr-missing"
                  onClick={() => setEditing(slot)}
                >
                  <CircleAlert size={14} aria-hidden /> Upload your {info.label}{" "}
                  QR so we can pay you
                </button>
              ) : null}
              <div className="po-card-actions">
                <span
                  className={cn("po-primary-note", !receives && "is-muted")}
                >
                  {receives ? <CircleCheck size={14} aria-hidden /> : null}
                  {receives
                    ? hasGcash || slot === "gcash"
                      ? "Friday payouts go here"
                      : "Payouts go here until you add GCash"
                    : "Backup account"}
                </span>
                <button
                  type="button"
                  className="po-ghost-btn"
                  onClick={() => setEditing(slot)}
                >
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
                  <strong>{payoutMethodLabel(account)}</strong> · ending{" "}
                  {lastFour(account.accountNumber)} · {account.accountName}
                  {account.isPrimary ? (
                    <span className="pm-older-tag">
                      Receiving payouts for now
                    </span>
                  ) : null}
                </span>
                <RemoveButton
                  account={account}
                  label={payoutMethodLabel(account)}
                />
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {editing ? (
        <MethodSheet slot={editing} account={bySlot(editing)} onClose={close} />
      ) : null}
    </>
  );
}
