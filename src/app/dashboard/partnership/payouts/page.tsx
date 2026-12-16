import Link from "next/link";

import { MacosWindow } from "@/components/dashboard/macos-window";
import { MemberCard } from "@/components/dashboard/member-card";
import { PaymentMethodSlots } from "@/components/dashboard/payout-cards";
import { getMemberCardData } from "@/lib/member-card";
import { getProductCampaign, maskAccountNumber, payoutMethodLabel } from "@/lib/affiliate";
import { listPayoutAccounts, listPayouts, listSales } from "@/lib/affiliate-store";
import {
  addDays,
  followingPayDate,
  formatManilaDate,
  formatPhp,
  manilaYmd,
  nextPayDate,
  PAYOUT_COPY,
} from "@/lib/pay-cycle";
import { requireAffiliateAccess } from "@/lib/session";
import { AffiliateSale } from "@/lib/types";

function friday(ymd: string) {
  return `Fri, ${formatManilaDate(ymd)}`;
}

function statusFor(sale: AffiliateSale, payday: string) {
  if (sale.status === "void") return { label: "Cancelled", tone: "is-void" };
  if (sale.payoutId) return { label: "Paid", tone: "is-paid" };
  if (sale.status === "pending") return { label: "Being checked", tone: "is-pending" };
  if (sale.holdNote) return { label: "On hold", tone: "is-hold" };
  const when = sale.scheduledPayDate <= payday ? payday : sale.scheduledPayDate;
  return { label: `Ready · ${friday(when)}`, tone: "is-ready" };
}

export default async function PartnershipPayoutsPage() {
  const user = await requireAffiliateAccess();
  const [accounts, sales, payouts, card] = await Promise.all([
    listPayoutAccounts(user.id),
    listSales(user.id),
    listPayouts(user.id),
    getMemberCardData(user, true),
  ]);
  const today = manilaYmd();
  const payday = nextPayDate(today);
  const following = followingPayDate(today);
  const primary = accounts.find((item) => item.isPrimary) ?? null;

  const open = sales.filter((item) => item.status !== "void" && !item.payoutId);
  const sum = (list: AffiliateSale[]) => list.reduce((total, item) => total + item.commissionAmount, 0);
  const dueThisFriday = open.filter(
    (item) => item.status === "approved" && !item.holdNote && item.scheduledPayDate <= payday,
  );
  const later = open.filter((item) => item.status === "approved" && !item.holdNote && item.scheduledPayDate > payday);
  const checking = open.filter((item) => item.status === "pending");
  const held = open.filter((item) => item.status === "approved" && item.holdNote);
  const paidToDate = payouts.filter((item) => item.status === "paid").reduce((total, item) => total + item.amount, 0);
  const isFriday = payday === today;

  return (
    <div className="dashboard-widget-grid">
      <div className="dashboard-span-2">
        <MemberCard data={card} />
      </div>
      <section className="pp-hero dashboard-span-2" aria-label="Next payout">
        <p className="pp-eyebrow">
          Next payout · {isFriday ? "today, " : ""}
          {friday(payday)}
        </p>
        <p className="pp-hero-value">{formatPhp(sum(dueThisFriday))}</p>
        <p className="pp-hero-copy">
          {primary
            ? `Goes to your ${payoutMethodLabel(primary)} ending in ${primary.accountNumber.slice(-4)} (${primary.accountName}).`
            : "Add your GCash in Payment Method so Finance knows where to send your money."}
        </p>
        <p className="pp-hero-copy" style={{ fontSize: "0.82rem" }}>
          Covers approved sales up to Thursday, {formatManilaDate(addDays(payday, -1))} 11:59 PM.
        </p>
      </section>

      <div className="pp-stats dashboard-span-2">
        <article className="pp-stat">
          <p className="pp-stat-label">Next week</p>
          <p className="pp-stat-value">{formatPhp(sum(later))}</p>
          <p className="pp-stat-note">{friday(following)}</p>
        </article>
        <article className="pp-stat">
          <p className="pp-stat-label">Being checked</p>
          <p className="pp-stat-value">{formatPhp(sum(checking))}</p>
          <p className="pp-stat-note">Waiting for payment to be confirmed</p>
        </article>
        <article className="pp-stat">
          <p className="pp-stat-label">On hold</p>
          <p className="pp-stat-value">{formatPhp(sum(held))}</p>
          <p className="pp-stat-note">{held.length ? "Finance will message you" : "Nothing on hold"}</p>
        </article>
        <article className="pp-stat">
          <p className="pp-stat-label">Paid to date</p>
          <p className="pp-stat-value">{formatPhp(paidToDate)}</p>
          <p className="pp-stat-note">
            {payouts.length} payout{payouts.length === 1 ? "" : "s"}
          </p>
        </article>
      </div>

      <MacosWindow title="Payment method" className="dashboard-span-2">
        <div className="pm-window-head">
          <p className="macos-lead" style={{ textAlign: "left", margin: 0 }}>
            Friday payouts go to your <strong>GCash</strong> (Primary). <strong>BPI</strong> is your Secondary backup.
          </p>
          <Link href="/dashboard/payment-method" className="po-ghost-btn">
            Open Payment Method
          </Link>
        </div>
        <PaymentMethodSlots accounts={accounts} />
      </MacosWindow>

      <MacosWindow title="My commissions" className="dashboard-span-2">
        {sales.length === 0 ? (
          <div className="pp-empty">
            <p>
              No commissions yet. Share your <Link href="/dashboard/partnership/link">link</Link> and every approved sale
              shows up here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="dashboard-table po-table">
              <thead>
                <tr>
                  <th>Sale date</th>
                  <th>Program</th>
                  <th className="text-right">Commission</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {sales.map((sale) => {
                  const status = statusFor(sale, payday);
                  const program = getProductCampaign(sale.campaignSlug)?.title ?? (sale.source || "Sale");
                  return (
                    <tr key={sale.id}>
                      <td>{formatManilaDate(sale.soldAt)}</td>
                      <td>
                        {program}
                        {sale.level > 1 ? <span className="po-muted"> · team level {sale.level}</span> : null}
                      </td>
                      <td className="text-right font-semibold">{formatPhp(sale.commissionAmount)}</td>
                      <td>
                        <span className={`po-status ${status.tone}`}>{status.label}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </MacosWindow>

      <MacosWindow title="Payout history" className="dashboard-span-2">
        {payouts.length === 0 ? (
          <div className="pp-empty">
            <p>Every Friday payout shows here with the GCash or bank reference number.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="dashboard-table po-table">
              <thead>
                <tr>
                  <th>Payout Friday</th>
                  <th className="text-right">Amount</th>
                  <th>Sent to</th>
                  <th>Reference no.</th>
                </tr>
              </thead>
              <tbody>
                {payouts.map((payout) => (
                  <tr key={payout.id}>
                    <td>{friday(payout.scheduledPayDate)}</td>
                    <td className="text-right font-semibold">{formatPhp(payout.amount)}</td>
                    <td>{maskSentTo(payout.sentTo)}</td>
                    <td className="po-mono">{payout.reference || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </MacosWindow>

      <p className="po-footnote dashboard-span-2">{PAYOUT_COPY}</p>
    </div>
  );
}

function maskSentTo(value: string) {
  if (!value) return "—";
  const parts = value.split(" · ");
  const number = parts.pop() ?? "";
  return [...parts, maskAccountNumber(number).slice(-8)].join(" · ");
}
