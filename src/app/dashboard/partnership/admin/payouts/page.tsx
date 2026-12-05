import Link from "next/link";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";

import { MacosWindow } from "@/components/dashboard/macos-window";
import { CopyButton, HoldForm, MarkSentForm } from "@/components/dashboard/payout-admin-forms";
import { PayoutCardFace } from "@/components/dashboard/payout-cards";
import { PartnershipAdminTabs } from "@/components/dashboard/partnership-admin-tabs";
import { VoidSaleForm } from "@/components/dashboard/partnership-forms";
import { payoutMethodLabel } from "@/lib/affiliate";
import { listSales, payoutRun } from "@/lib/affiliate-store";
import { listPublicUsers } from "@/lib/auth-store";
import { addDays, formatManilaDate, formatPhp, manilaYmd, nextPayDate } from "@/lib/pay-cycle";
import { requireCapability } from "@/lib/session";

function friday(ymd: string) {
  return `Fri, ${formatManilaDate(ymd)}`;
}

function pickFriday(value?: string) {
  const thisFriday = nextPayDate(manilaYmd());
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return thisFriday;
  return nextPayDate(value);
}

export default async function AdminPayoutsPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>;
}) {
  await requireCapability("partnership.admin");
  const payDate = pickFriday((await searchParams).date);
  const thisFriday = nextPayDate(manilaYmd());
  const [run, users, allSales] = await Promise.all([payoutRun(payDate), listPublicUsers(), listSales()]);
  const person = (id: string) => users.find((item) => item.id === id);

  const toSend = run.due.reduce((total, row) => total + row.amount, 0);
  const sent = run.paid.reduce((total, row) => total + row.amount, 0);
  const heldTotal = run.held.reduce((total, row) => total + row.heldAmount, 0);
  const missing = run.due.filter((row) => !row.account).length;
  const cycleStart = addDays(payDate, -7);
  const cycleEnd = addDays(payDate, -1);
  const recent = allSales.slice(0, 15);

  return (
    <>
      <PartnershipAdminTabs active="payouts" />

      <div className="dashboard-widget-grid">
        <section className="po-run-head dashboard-span-2" aria-label="Payout Friday">
          <div className="po-run-picker">
            <Link
              href={`/dashboard/partnership/admin/payouts?date=${addDays(payDate, -7)}`}
              className="po-icon-btn"
              aria-label="Previous Friday"
            >
              <ChevronLeft size={16} aria-hidden />
            </Link>
            <div>
              <p className="pp-eyebrow">Payout run</p>
              <p className="po-run-date">{friday(payDate)}</p>
              <p className="po-muted text-sm">
                Sales {formatManilaDate(cycleStart)} – {formatManilaDate(cycleEnd)} 11:59 PM, plus anything unpaid
                from earlier weeks
              </p>
            </div>
            <Link
              href={`/dashboard/partnership/admin/payouts?date=${addDays(payDate, 7)}`}
              className="po-icon-btn"
              aria-label="Next Friday"
            >
              <ChevronRight size={16} aria-hidden />
            </Link>
          </div>
          <div className="po-run-actions">
            {payDate !== thisFriday ? (
              <Link href="/dashboard/partnership/admin/payouts" className="pp-btn">
                This Friday
              </Link>
            ) : null}
            <a href={`/dashboard/partnership/admin/payouts/export?date=${payDate}`} className="pp-btn is-primary">
              <Download size={15} aria-hidden style={{ marginRight: 6 }} /> Download for Finance (CSV)
            </a>
          </div>
        </section>

        <div className="pp-stats dashboard-span-2">
          <article className="pp-stat">
            <p className="pp-stat-label">To send</p>
            <p className="pp-stat-value">{formatPhp(toSend)}</p>
            <p className="pp-stat-note">
              {run.due.length} partner{run.due.length === 1 ? "" : "s"}
            </p>
          </article>
          <article className="pp-stat">
            <p className="pp-stat-label">Already sent</p>
            <p className="pp-stat-value">{formatPhp(sent)}</p>
            <p className="pp-stat-note">
              {run.paid.length} payout{run.paid.length === 1 ? "" : "s"} this Friday
            </p>
          </article>
          <article className="pp-stat">
            <p className="pp-stat-label">On hold</p>
            <p className="pp-stat-value">{formatPhp(heldTotal)}</p>
            <p className="pp-stat-note">
              {run.held.length} partner{run.held.length === 1 ? "" : "s"}
            </p>
          </article>
          <article className={missing ? "pp-stat po-stat-warn" : "pp-stat"}>
            <p className="pp-stat-label">No payout account</p>
            <p className="pp-stat-value">{missing}</p>
            <p className="pp-stat-note">{missing ? "Ask them to add a card" : "Everyone has a card"}</p>
          </article>
        </div>

        <MacosWindow title={`To send · ${friday(payDate)}`} className="dashboard-span-2">
          {run.due.length === 0 ? (
            <div className="pp-empty">
              <p>Nothing left to send for this Friday.</p>
            </div>
          ) : (
            <div className="po-run-list">
              {run.due.map((row) => {
                const who = person(row.affiliateUserId);
                return (
                  <article key={row.affiliateUserId} className="po-run-row">
                    <div className="po-run-card">
                      {row.account ? (
                        <PayoutCardFace account={row.account} compact />
                      ) : (
                        <div className="po-card is-missing is-compact">
                          <p className="po-card-name">No payout account</p>
                          <p className="po-muted text-sm">Ask the partner to add one in Partnership → Payouts.</p>
                        </div>
                      )}
                    </div>
                    <div className="po-run-body">
                      <div className="po-run-top">
                        <div>
                          <p className="po-run-name">{who?.name ?? row.affiliateUserId}</p>
                          <p className="po-muted text-sm">{who?.email ?? ""}</p>
                        </div>
                        <p className="po-run-amount">{formatPhp(row.amount)}</p>
                      </div>
                      <p className="po-muted text-sm">
                        {row.sales.length} commission{row.sales.length === 1 ? "" : "s"}
                        {row.overdue ? ` · ${row.overdue} from earlier weeks` : ""}
                        {row.heldAmount ? ` · ${formatPhp(row.heldAmount)} on hold` : ""}
                        {row.accountCount > 1 ? ` · ${row.accountCount} cards saved, sending to primary` : ""}
                      </p>
                      {row.account ? (
                        <div className="po-run-details">
                          <span>
                            <span className="po-card-label">{payoutMethodLabel(row.account)} number</span>
                            <CopyButton value={row.account.accountNumber} label="account number" />
                          </span>
                          <span>
                            <span className="po-card-label">Account name</span>
                            <CopyButton value={row.account.accountName} label="account name" />
                          </span>
                          <span>
                            <span className="po-card-label">Amount</span>
                            <CopyButton value={row.amount.toFixed(2)} label="amount" />
                          </span>
                        </div>
                      ) : null}
                      <div className="po-run-buttons">
                        <MarkSentForm
                          affiliateUserId={row.affiliateUserId}
                          scheduledPayDate={payDate}
                          amount={row.amount}
                          disabled={!row.account}
                        />
                        <HoldForm affiliateUserId={row.affiliateUserId} scheduledPayDate={payDate} />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </MacosWindow>

        {run.held.length ? (
          <MacosWindow title="On hold" className="dashboard-span-2">
            <div className="overflow-x-auto">
              <table className="dashboard-table po-table">
                <thead>
                  <tr>
                    <th>Partner</th>
                    <th className="text-right">Amount</th>
                    <th>Reason</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {run.held.map((row) => (
                    <tr key={row.affiliateUserId}>
                      <td>{person(row.affiliateUserId)?.name ?? row.affiliateUserId}</td>
                      <td className="text-right font-semibold">{formatPhp(row.heldAmount)}</td>
                      <td className="po-muted">{[...new Set(row.held.map((sale) => sale.holdNote))].join(", ")}</td>
                      <td className="text-right">
                        <HoldForm affiliateUserId={row.affiliateUserId} scheduledPayDate={payDate} release />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </MacosWindow>
        ) : null}

        <MacosWindow title={`Sent · ${friday(payDate)}`} className="dashboard-span-2">
          {run.paid.length === 0 ? (
            <div className="pp-empty">
              <p>Payouts you mark as sent show here with their reference number.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="dashboard-table po-table">
                <thead>
                  <tr>
                    <th>Partner</th>
                    <th className="text-right">Amount</th>
                    <th>Sent to</th>
                    <th>Reference no.</th>
                    <th>Marked</th>
                  </tr>
                </thead>
                <tbody>
                  {run.paid.map((payout) => (
                    <tr key={payout.id}>
                      <td>{person(payout.affiliateUserId)?.name ?? payout.affiliateUserId}</td>
                      <td className="text-right font-semibold">{formatPhp(payout.amount)}</td>
                      <td>{payout.sentTo || "—"}</td>
                      <td className="po-mono">{payout.reference}</td>
                      <td className="po-muted">
                        {payout.paidAt
                          ? new Date(payout.paidAt).toLocaleString("en-PH", {
                              timeZone: "Asia/Manila",
                              month: "short",
                              day: "numeric",
                              hour: "numeric",
                              minute: "2-digit",
                            })
                          : ""}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </MacosWindow>

        <MacosWindow title="Recent commissions" className="dashboard-span-2">
          {run.pendingReview.length ? (
            <p className="macos-lead mb-3" style={{ textAlign: "left" }}>
              {run.pendingReview.length} commission{run.pendingReview.length === 1 ? " is" : "s are"} still being
              checked and won&apos;t go out until approved in{" "}
              <Link href="/dashboard/partnership/admin">Actions</Link>.
            </p>
          ) : null}
          {recent.length === 0 ? (
            <div className="pp-empty">
              <p>No commissions recorded yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="dashboard-table po-table">
                <thead>
                  <tr>
                    <th>Partner</th>
                    <th>Sale date</th>
                    <th className="text-right">Commission</th>
                    <th>Payout Friday</th>
                    <th>Status</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {recent.map((sale) => (
                    <tr key={sale.id}>
                      <td>{person(sale.affiliateUserId)?.name ?? sale.affiliateUserId}</td>
                      <td>{formatManilaDate(sale.soldAt)}</td>
                      <td className="text-right font-semibold">{formatPhp(sale.commissionAmount)}</td>
                      <td>{friday(sale.scheduledPayDate)}</td>
                      <td>
                        {sale.status === "void"
                          ? "Cancelled"
                          : sale.payoutId
                            ? "Paid"
                            : sale.holdNote
                              ? "On hold"
                              : sale.status === "pending"
                                ? "Being checked"
                                : "Ready"}
                      </td>
                      <td className="text-right">
                        {!sale.payoutId && sale.status !== "void" ? <VoidSaleForm saleId={sale.id} /> : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </MacosWindow>
      </div>
    </>
  );
}
