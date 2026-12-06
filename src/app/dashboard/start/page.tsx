import { GraduationCap, Handshake, MessageCircle, UserRound, Video } from "lucide-react";
import Link from "next/link";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { OnboardingChecklist, OnboardingIntro, type OnboardingStep } from "@/components/dashboard/onboarding-start";
import { OnboardingQuiz } from "@/components/dashboard/onboarding-quiz";
import { MemberCard } from "@/components/dashboard/member-card";
import { getMemberCardData } from "@/lib/member-card";
import { getOnboardingAnswers } from "@/lib/onboarding-answers-store";
import { isOnboardingComplete } from "@/lib/onboarding-questions";
import { hasAccess } from "@/lib/access";
import { resolveAccess } from "@/lib/access-store";
import { requireCapability } from "@/lib/session";
import { listSupportTicketsForUser } from "@/lib/support-store";

export const metadata = { title: "Start here" };

export default async function StartHerePage() {
  const { user } = await requireCapability("profile");
  const access = await resolveAccess(user);
  const [tickets, answerRecord] = await Promise.all([
    hasAccess(access, "support") ? listSupportTicketsForUser(user.id).catch(() => []) : Promise.resolve([]),
    getOnboardingAnswers(user.id),
  ]);
  const answered = isOnboardingComplete(answerRecord?.answers);

  const firstName = user.name.split(" ")[0] || "there";
  const partner = hasAccess(access, "partnership");
  const card = await getMemberCardData(user, partner);

  const steps: OnboardingStep[] = [
    {
      id: "questions",
      title: "Answer 5 quick questions",
      why: "Tell us your goal so your coach can guide you better.",
      href: "#about-you",
      cta: "Answer now",
      done: answered,
    },
    {
      id: "photo",
      title: "Add your photo",
      why: "So the community and your coach know who you are.",
      href: "/dashboard/profile",
      cta: "Add photo",
      done: Boolean(user.facebookPhotoUrl),
    },
    {
      id: "profile",
      title: "Finish your profile",
      why: "Your mobile number, address and what best describes you.",
      href: "/dashboard/profile#account-editor",
      cta: "Finish profile",
      done: user.profileComplete,
    },
  ];

  if (hasAccess(access, "university")) {
    steps.push(
      {
        id: "university",
        title: "Open University",
        why: "Your courses, Mastermind sessions and the community feed.",
        href: "/dashboard/university",
        cta: "Open University",
      },
      {
        id: "introduce",
        title: "Introduce yourself",
        why: "Post a hello in the Introduce Yourself channel. Say where you're from and your goal.",
        href: "/dashboard/university",
        cta: "Say hello",
        doneOnClick: true,
      },
    );
  }

  if (hasAccess(access, "myWebinars")) {
    steps.push({
      id: "webinar",
      title: "Watch a replay",
      why: "Start with a session from Coach JDC. Replays are ready any time.",
      href: "/dashboard/my-webinars",
      cta: "Watch now",
      doneOnClick: true,
    });
  }

  if (hasAccess(access, "support")) {
    steps.push({
      id: "support",
      title: "Say hi to the team",
      why: "Questions about payment or access? Send us a message here.",
      href: "/dashboard/support",
      cta: "Message us",
      done: tickets.length > 0,
      doneOnClick: true,
    });
  }

  if (partner) {
    steps.push({
      id: "partner",
      title: "Get your partner link",
      why: "Share it with people you care about. Commissions are paid every Friday.",
      href: "/dashboard/partnership/link",
      cta: "Get my link",
      doneOnClick: true,
    });
  }

  const tiles = [
    hasAccess(access, "university") && {
      href: "/dashboard/university",
      label: "University",
      copy: "Courses and community",
      icon: GraduationCap,
    },
    hasAccess(access, "myWebinars") && {
      href: "/dashboard/my-webinars",
      label: "Webinars",
      copy: "Live sessions and replays",
      icon: Video,
    },
    partner && {
      href: "/dashboard/partnership",
      label: "Partnership",
      copy: "Your link and Friday payouts",
      icon: Handshake,
    },
    hasAccess(access, "support") && {
      href: "/dashboard/support",
      label: "Support",
      copy: "Message the team",
      icon: MessageCircle,
    },
    {
      href: "/dashboard/profile",
      label: "Account",
      copy: "Photo, details, password",
      icon: UserRound,
    },
  ].filter(Boolean) as Array<{ href: string; label: string; copy: string; icon: typeof GraduationCap }>;

  return (
    <DashboardShell
      title="Start here"
      description="Finish these steps once and you're ready to learn, connect and earn."
    >
      <div className="ob-stack">
        <OnboardingIntro firstName={firstName} />
        <MemberCard data={card} />
        {answered ? null : (
          <div id="about-you" className="ob-anchor">
            <OnboardingQuiz firstName={firstName} initial={answerRecord?.answers} saved={false} />
          </div>
        )}
        <OnboardingChecklist firstName={firstName} steps={steps} />
        {answered ? (
          <div id="about-you" className="ob-anchor">
            <OnboardingQuiz firstName={firstName} initial={answerRecord?.answers} saved />
          </div>
        ) : null}

        <section aria-labelledby="ob-tiles-title">
          <h2 id="ob-tiles-title" className="ob-section-title">
            Jump back in
          </h2>
          <div className="ob-tiles">
            {tiles.map((tile) => {
              const Icon = tile.icon;
              return (
                <Link key={tile.href} href={tile.href} className="ob-tile pressable">
                  <span className="ob-tile-icon" aria-hidden>
                    <Icon size={20} />
                  </span>
                  <strong>{tile.label}</strong>
                  <em>{tile.copy}</em>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
