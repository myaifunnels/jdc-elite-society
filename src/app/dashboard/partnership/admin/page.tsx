import { redirect } from "next/navigation";

import { PartnershipAdminTabs } from "@/components/dashboard/partnership-admin-tabs";
import { MacosWindow } from "@/components/dashboard/macos-window";
import {
  ApproveAllPartnershipsForm,
  CampaignForm,
  GrantAccessForm,
  RecordSaleForm,
  UpdateAffiliateForm,
} from "@/components/dashboard/partnership-forms";
import { listCampaigns, listProfiles, listSales } from "@/lib/affiliate-store";
import { listPublicUsers } from "@/lib/auth-store";
import { requireCapability } from "@/lib/session";

export default async function PartnershipAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  await requireCapability("partnership.admin");
  const requested = (await searchParams).tab;
  if (requested === "payouts") {
    redirect("/dashboard/partnership/admin/payouts");
  }
  const tab = requested === "campaigns" ? "campaigns" : "actions";
  const users = await listPublicUsers();
  const profiles = await listProfiles();
  const allSales = await listSales();
  const campaigns = await listCampaigns(false);
  const invitedCount = profiles.filter((profile) => profile.status === "invited").length;
  const pendingSalesCount = allSales.filter((sale) => sale.status === "pending").length;

  return (
    <>
      <PartnershipAdminTabs active={tab} />

      <div className="dashboard-widget-grid">
        {tab === "actions" ? (
          <>
            <MacosWindow title="Approve all" className="dashboard-span-2">
              <p className="macos-lead" style={{ textAlign: "left" }}>
                Activate invited partners, keep their Pioneer / jdc-partner campaigns, and approve pending sales. Revoked
                partners with no programs stay paused. Deploy also activates invited profiles automatically.
              </p>
              <div className="mt-4">
                <ApproveAllPartnershipsForm invitedCount={invitedCount} pendingSalesCount={pendingSalesCount} />
              </div>
            </MacosWindow>

            <MacosWindow title="Grant access" className="dashboard-span-2">
              <p className="macos-lead" style={{ textAlign: "left" }}>
                Give a contact affiliate access. Every affiliate can promote the open campaigns; jdc-partner (coaches only)
                also unlocks the Mastermind Events campaign. Rates for each campaign are set in the Campaigns tab.
              </p>
              <div className="mt-4">
                <GrantAccessForm users={users} profiles={profiles} />
              </div>
            </MacosWindow>

            <MacosWindow title="Roster" className="dashboard-span-2">
              {profiles.length === 0 ? (
                <p className="macos-lead" style={{ textAlign: "left" }}>
                  No affiliates yet.
                </p>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {profiles.map((profile) => (
                    <UpdateAffiliateForm key={profile.userId} profile={profile} users={users} profiles={profiles} />
                  ))}
                </div>
              )}
            </MacosWindow>

            <MacosWindow title="Record a sale" className="dashboard-span-2">
              <p className="macos-lead" style={{ textAlign: "left" }}>
                Enter a closed purchase. The campaign&apos;s own rates decide the direct commission and any level 2 or 3
                overrides for the affiliate&apos;s sponsors. Commission is not paid automatically.
              </p>
              <div className="mt-4">
                <RecordSaleForm users={users} profiles={profiles} />
              </div>
            </MacosWindow>
          </>
        ) : null}

        {tab === "campaigns" ? (
          <MacosWindow title="Campaigns" className="dashboard-span-2">
            <ul className="mb-4 grid gap-2 text-sm">
              {campaigns.map((campaign) => (
                <li key={campaign.id}>
                  {campaign.title} · /go/CODE/{campaign.slug} → {campaign.destinationPath}
                  {campaign.active ? "" : " (inactive)"}
                </li>
              ))}
            </ul>
            <CampaignForm />
          </MacosWindow>
        ) : null}
      </div>
    </>
  );
}
