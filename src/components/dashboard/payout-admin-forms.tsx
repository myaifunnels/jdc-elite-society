"use client";

import { useActionState, useState } from "react";
import { Check, Copy, PauseCircle, PlayCircle } from "lucide-react";

import {
  holdPartnerPayout,
  markAffiliateCyclePaid,
  PartnershipFormState,
} from "@/app/dashboard/partnership/actions";
import { formatPhp } from "@/lib/pay-cycle";

const initial: PartnershipFormState = {};

export function MarkSentForm({
  affiliateUserId,
  scheduledPayDate,
  amount,
  disabled,
}: {
  affiliateUserId: string;
  scheduledPayDate: string;
  amount: number;
  disabled?: boolean;
}) {
  const [state, action, pending] = useActionState(markAffiliateCyclePaid, initial);
  if (state.success) {
    return (
      <p className="po-status is-paid">
        <Check size={13} aria-hidden /> Sent
      </p>
    );
  }
  return (
    <form action={action} className="po-send-form">
      <input type="hidden" name="affiliateUserId" value={affiliateUserId} />
      <input type="hidden" name="scheduledPayDate" value={scheduledPayDate} />
      <input
        name="reference"
        required
        placeholder="Reference no."
        aria-label="GCash or bank reference number"
        className="po-input"
        disabled={disabled}
      />
      <button
        type="submit"
        disabled={pending || disabled}
        className="pp-btn is-primary po-send-btn disabled:opacity-60"
        title={disabled ? "This partner has no payout account yet" : undefined}
      >
        {pending ? "Saving…" : `Mark ${formatPhp(amount)} sent`}
      </button>
      {state.error ? <p className="po-form-error">{state.error}</p> : null}
    </form>
  );
}

export function HoldForm({
  affiliateUserId,
  scheduledPayDate,
  release,
}: {
  affiliateUserId: string;
  scheduledPayDate: string;
  release?: boolean;
}) {
  const [state, action, pending] = useActionState(holdPartnerPayout, initial);
  const [asking, setAsking] = useState(false);

  if (state.success) {
    return <p className="po-muted text-xs">{state.success}</p>;
  }

  if (!release && !asking) {
    return (
      <button type="button" className="po-ghost-btn" onClick={() => setAsking(true)}>
        <PauseCircle size={14} aria-hidden /> Hold
      </button>
    );
  }

  return (
    <form action={action} className="po-send-form">
      <input type="hidden" name="affiliateUserId" value={affiliateUserId} />
      <input type="hidden" name="scheduledPayDate" value={scheduledPayDate} />
      {release ? (
        <input type="hidden" name="release" value="1" />
      ) : (
        <input name="note" placeholder="Why? (e.g. duplicate sale)" className="po-input" autoFocus aria-label="Hold reason" />
      )}
      <button type="submit" disabled={pending} className="po-ghost-btn">
        {release ? <PlayCircle size={14} aria-hidden /> : <PauseCircle size={14} aria-hidden />}
        {pending ? "Saving…" : release ? "Release" : "Hold"}
      </button>
      {state.error ? <p className="po-form-error">{state.error}</p> : null}
    </form>
  );
}

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="po-copy"
      aria-label={`Copy ${label}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1400);
        } catch {
          /* clipboard blocked: nothing to do */
        }
      }}
    >
      <span className="po-mono">{value}</span>
      {copied ? <Check size={13} aria-hidden /> : <Copy size={13} aria-hidden />}
    </button>
  );
}
