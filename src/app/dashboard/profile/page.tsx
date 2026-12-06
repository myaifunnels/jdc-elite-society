import { AccountProfileDashboard } from "@/components/dashboard/account-profile-dashboard";
import { ContactAddressVerifyNotice } from "@/components/dashboard/contact-address-verify-notice";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { MemberCard } from "@/components/dashboard/member-card";
import { hasAccess } from "@/lib/access";
import { resolveAccess } from "@/lib/access-store";
import { getMemberCardData } from "@/lib/member-card";
import { requireSessionUser } from "@/lib/session";
import { contactNeedsAddressConfirm, getContactByEmail } from "@/lib/crm-store";

export default async function AccountProfilePage() {
  const user = await requireSessionUser();
  const crmContact = user.role === "contact" ? await getContactByEmail(user.email) : null;
  const needsAddressConfirm = user.role === "contact" && contactNeedsAddressConfirm(crmContact);
  const access = await resolveAccess(user);
  const card = await getMemberCardData(user, hasAccess(access, "partnership"));

  return (
    <DashboardShell
      title="Account"
      description={
        needsAddressConfirm
          ? "Replace the temporary map address with your real location so we can verify your Contact account."
          : "Edit your photo, details, and password. Email stays on this login."
      }
    >
      {needsAddressConfirm ? (
        <div className="account-dash-stack">
          <ContactAddressVerifyNotice address={crmContact?.address || user.address} onAccountPage />
          <AccountProfileDashboard
            user={user}
            showWorkspaceLinks
            needsAddressConfirm={needsAddressConfirm}
            mapAddress={crmContact?.address}
          />
        </div>
      ) : (
        <div className="account-dash-stack">
          <MemberCard data={card} />
          <AccountProfileDashboard user={user} showWorkspaceLinks />
        </div>
      )}
    </DashboardShell>
  );
}
