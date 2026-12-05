import { payoutMethodLabel } from "@/lib/affiliate";
import { payoutRun } from "@/lib/affiliate-store";
import { listPublicUsers } from "@/lib/auth-store";
import { manilaYmd, nextPayDate } from "@/lib/pay-cycle";
import { requireCapability } from "@/lib/session";

function cell(value: string | number) {
  const text = String(value);
  // Quote everything and neutralise spreadsheet formulas (=, +, -, @) in user-typed text.
  const safe = /^[=+\-@]/.test(text) && Number.isNaN(Number(text)) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  await requireCapability("partnership.admin");
  const raw = new URL(request.url).searchParams.get("date") ?? "";
  const payDate = nextPayDate(/^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : manilaYmd());
  const [run, users] = await Promise.all([payoutRun(payDate), listPublicUsers()]);
  const person = (id: string) => users.find((item) => item.id === id);

  const header = [
    "Payout Friday",
    "Partner",
    "Email",
    "Send via",
    "Account name",
    "Account / mobile number",
    "Amount (PHP)",
    "Commissions",
    "Status",
    "Reference no.",
    "Note",
  ];
  const lines: (string | number)[][] = [];

  for (const row of run.due) {
    const who = person(row.affiliateUserId);
    lines.push([
      payDate,
      who?.name ?? row.affiliateUserId,
      who?.email ?? "",
      row.account ? payoutMethodLabel(row.account) : "NO PAYOUT ACCOUNT",
      row.account?.accountName ?? "",
      row.account?.accountNumber ?? "",
      row.amount.toFixed(2),
      row.sales.length,
      "To send",
      "",
      row.overdue ? `${row.overdue} from earlier weeks` : "",
    ]);
  }
  for (const row of run.held) {
    const who = person(row.affiliateUserId);
    lines.push([
      payDate,
      who?.name ?? row.affiliateUserId,
      who?.email ?? "",
      row.account ? payoutMethodLabel(row.account) : "",
      row.account?.accountName ?? "",
      row.account?.accountNumber ?? "",
      row.heldAmount.toFixed(2),
      row.held.length,
      "On hold",
      "",
      [...new Set(row.held.map((sale) => sale.holdNote))].join("; "),
    ]);
  }
  for (const payout of run.paid) {
    const who = person(payout.affiliateUserId);
    const [via = "", accountName = "", accountNumber = ""] = payout.sentTo.split(" · ");
    lines.push([
      payDate,
      who?.name ?? payout.affiliateUserId,
      who?.email ?? "",
      via,
      accountName,
      accountNumber,
      payout.amount.toFixed(2),
      "",
      "Sent",
      payout.reference,
      payout.note,
    ]);
  }

  const csv = [header, ...lines].map((line) => line.map(cell).join(",")).join("\r\n");
  return new Response(`﻿${csv}\r\n`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="JDC Elite Society - Payout Run ${payDate}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
