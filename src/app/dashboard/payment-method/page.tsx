import { CalendarCheck, Landmark, ShieldCheck, Smartphone } from "lucide-react";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { PaymentMethodSlots } from "@/components/dashboard/payout-cards";
import { listPayoutAccounts } from "@/lib/affiliate-store";
import { payoutMethodLabel } from "@/lib/affiliate";
import { formatManilaDate, manilaYmd, nextPayDate } from "@/lib/pay-cycle";
import { slotOf } from "@/lib/payment-methods";
import { requireCapability } from "@/lib/session";

export const metadata = { title: "Payment Method" };

export default async function PaymentMethodPage() {
  const { user } = await requireCapability("profile");
  const accounts = await listPayoutAccounts(user.id);
  const gcash = accounts.find((item) => slotOf(item) === "gcash");
  const bpi = accounts.find((item) => slotOf(item) === "bpi");
  const receiving = accounts.find((item) => item.isPrimary) ?? null;
  const payday = nextPayDate(manilaYmd());
  const missingQr = accounts.filter((item) => slotOf(item) && !item.qrPayload);
  const ready = Boolean(gcash && bpi) && missingQr.length === 0;

  const status = missingQr.length
    ? `Upload your ${missingQr.map((item) => (slotOf(item) === "gcash" ? "GCash" : "BPI")).join(" and ")} QR so Finance can scan it and pay the right person.`
    : gcash
      ? `Your Friday payouts go to GCash ending in ${gcash.accountNumber.slice(-4)}.`
      : receiving
        ? `Payouts go to your ${payoutMethodLabel(receiving)} ending in ${receiving.accountNumber.slice(-4)} for now. Add GCash to make it your Primary.`
        : "Add your GCash so we know where to send your money.";

  const steps = [
    {
      key: "gcash",
      icon: Smartphone,
      title: "Add GCash",
      copy: "Your Primary. Every payout goes here.",
      done: Boolean(gcash),
    },
    {
      key: "bpi",
      icon: Landmark,
      title: "Add BPI",
      copy: "Your Secondary, in case GCash can't receive.",
      done: Boolean(bpi),
    },
    {
      key: "friday",
      icon: CalendarCheck,
      title: "Get paid on Friday",
      copy: `Next payout: Fri, ${formatManilaDate(payday)}.`,
      done: ready,
    },
  ];

  return (
    <DashboardShell
      title="Payment Method"
      description="Where JDC sends your money every Friday."
    >
      <div className="dashboard-widget-grid">
        <section
          className="pp-hero pm-hero dashboard-span-2"
          aria-label="Payment method status"
        >
          <p className="pp-eyebrow">
            {ready
              ? "All set"
              : missingQr.length
                ? "QR code needed"
                : gcash
                  ? "Almost done"
                  : "One quick step"}
          </p>
          <p className="pm-hero-title">
            {ready
              ? "You're ready to get paid."
              : missingQr.length
                ? "Upload your QR to finish."
                : "Tell us where to send your money."}
          </p>
          <p className="pp-hero-copy">{status}</p>
        </section>

        <section
          className="macos-window macos-app-window dashboard-span-2 pm-panel"
          aria-label="Your payout accounts"
        >
          <div className="macos-body">
            <PaymentMethodSlots accounts={accounts} />
          </div>
        </section>

        <ol className="pm-steps dashboard-span-2" aria-label="How it works">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.key}
                className={`pm-step-${step.key}${step.done ? " is-done" : ""}`}
              >
                <span className="pm-step-icon">
                  <Icon size={18} strokeWidth={1.75} aria-hidden />
                </span>
                <span className="pm-step-text">
                  <span className="pm-step-title">
                    {index + 1}. {step.title}
                  </span>
                  <span className="pm-step-copy">{step.copy}</span>
                </span>
              </li>
            );
          })}
        </ol>

        <p className="pm-trust dashboard-span-2">
          <ShieldCheck size={15} aria-hidden />
          Only you and the JDC finance team can see your full number. We never
          ask for your PIN, OTP, password, or card number, expiry or CVV.
        </p>
      </div>
    </DashboardShell>
  );
}
