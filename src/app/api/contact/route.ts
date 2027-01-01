import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { notifyAdminsInApp } from "@/lib/activity-notify";
import { AFFILIATE_CAMPAIGN_COOKIE, AFFILIATE_COOKIE, normalizeAffiliateCode } from "@/lib/affiliate";
import { getProfileByCode, recordAttribution } from "@/lib/affiliate-store";
import { createLead, findContactByEmailOrPhone } from "@/lib/crm-store";
import { syncContactToGhl } from "@/lib/ghl";
import { notifyEmails, sendEmail } from "@/lib/mail";
import { contactSchema } from "@/lib/validations";

const windowMs = 10 * 60 * 1000;
const maxPerWindow = 6;
const recent = new Map<string, number[]>();

function tooMany(key: string) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const hits = (recent.get(key) ?? []).filter((time) => now - time < windowMs);
  hits.push(now);
  recent.set(key, hits);
  return hits.length > maxPerWindow;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
}

/** Short contact form for both sites. The message reaches the team by email and in the dashboard. */
export async function POST(request: Request) {
  const parsed = contactSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  }

  const input = parsed.data;
  if (input.fax) {
    return NextResponse.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (tooMany(ip)) {
    return NextResponse.json(
      { error: "You have sent a few messages already. Please try again in ten minutes." },
      { status: 429 },
    );
  }

  const siteName = input.site === "elite-life" ? "Elite Life International" : "Coach JDC";
  const cookieStore = await cookies();
  const referralCode = normalizeAffiliateCode(cookieStore.get(AFFILIATE_COOKIE)?.value ?? "");
  const campaignSlug = normalizeAffiliateCode(cookieStore.get(AFFILIATE_CAMPAIGN_COOKIE)?.value ?? "");
  const affiliate = referralCode ? await getProfileByCode(referralCode) : null;

  const source = `${siteName} website${affiliate ? ` · ${affiliate.code}` : ""}`;
  const tags = [
    "Inquiry",
    siteName,
    input.topic,
    ...(affiliate ? [`affiliate:${affiliate.code}`, campaignSlug ? `campaign:${campaignSlug}` : ""] : []),
  ].filter(Boolean);

  // Anyone can type someone else's email here, so a known contact keeps its saved details and only gains tags.
  const known = await findContactByEmailOrPhone(input.email, input.phone);
  await createLead({
    name: known?.name || input.name,
    email: known?.email || input.email,
    phone: known?.phone || input.phone,
    dateOfBirth: "",
    address: "",
    city: "",
    bestDescribesYou: "",
    programInterest: known?.programInterest || input.topic,
    source,
    tags,
  });

  if (affiliate) {
    await recordAttribution({
      kind: "inquiry",
      code: affiliate.code,
      campaignSlug,
      email: input.email,
      name: input.name,
    });
  }

  const rows: [string, string][] = [
    ["Name", input.name],
    ["Email", input.email],
    ["Mobile", input.phone],
    ["About", input.topic],
    ["Company", input.company],
    ["Website or page", input.website],
    ["Message", input.message],
  ];
  const filled = rows.filter(([, value]) => value);

  // The lead is saved at this point, so a mail or CRM outage must not show the visitor an error.
  await Promise.allSettled([
    sendEmail({
      to: notifyEmails(),
      replyTo: input.email,
      subject: `${siteName}: ${input.topic} from ${input.name}`.replace(/[\r\n]+/g, " "),
      html: filled
        .map(([label, value]) => `<p><strong>${label}</strong><br>${escapeHtml(value).replace(/\n/g, "<br>")}</p>`)
        .join(""),
    }),
    notifyAdminsInApp({
      title: `${siteName}: ${input.name}`,
      body: filled.map(([label, value]) => `${label}: ${value}`).join("\n"),
      href: "/dashboard/contacts",
      kind: "inquiry",
    }),
    syncContactToGhl({
      name: known?.name || input.name,
      email: input.email,
      phone: input.phone,
      company: input.company || undefined,
      source,
      tags,
    }),
  ]);

  return NextResponse.json({ ok: true });
}
