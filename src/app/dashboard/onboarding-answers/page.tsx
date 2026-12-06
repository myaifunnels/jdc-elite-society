import { ClipboardList } from "lucide-react";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { listAllUsers } from "@/lib/auth-store";
import { listOnboardingAnswers } from "@/lib/onboarding-answers-store";
import { ONBOARDING_QUESTIONS, answerLabel } from "@/lib/onboarding-questions";
import { requireCapability } from "@/lib/session";

export const metadata = { title: "Member answers" };

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso));
}

export default async function OnboardingAnswersPage() {
  await requireCapability("access");
  const [records, users] = await Promise.all([listOnboardingAnswers(), listAllUsers()]);
  const byId = new Map(users.map((user) => [user.id, user]));

  // Quick totals for the main goal question.
  const goal = ONBOARDING_QUESTIONS.find((question) => question.id === "goal");
  const goalCounts = (goal?.options ?? []).map((option) => ({
    label: option.label,
    count: records.filter((record) => record.answers.goal === option.id).length,
  }));

  return (
    <DashboardShell
      title="Member answers"
      description="What members told us in the Start here questions. Use it to coach and follow up."
    >
      {records.length === 0 ? (
        <div className="dash-empty">
          <span className="dash-empty-icon" aria-hidden>
            <ClipboardList size={26} />
          </span>
          <h2>No answers yet</h2>
          <p>Members answer 5 quick questions on their Start here page. Their answers will show up here.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          <div className="pp-stats">
            <article className="pp-stat">
              <p className="pp-stat-label">Members answered</p>
              <p className="pp-stat-value">{records.length}</p>
            </article>
            {goalCounts.map((item) => (
              <article key={item.label} className="pp-stat">
                <p className="pp-stat-label">{item.label}</p>
                <p className="pp-stat-value">{item.count}</p>
              </article>
            ))}
          </div>
          <div className="oq-table-wrap">
            <table className="oq-table">
              <thead>
                <tr>
                  <th>Member</th>
                  {ONBOARDING_QUESTIONS.map((question) => (
                    <th key={question.id}>{question.title}</th>
                  ))}
                  <th>Answered</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record) => {
                  const user = byId.get(record.userId);
                  return (
                    <tr key={record.userId}>
                      <td>
                        <strong>{user?.name ?? "Unknown member"}</strong>
                        <em>{user?.email ?? record.userId}</em>
                      </td>
                      {ONBOARDING_QUESTIONS.map((question) => (
                        <td key={question.id}>
                          {record.answers[question.id] ? answerLabel(question.id, record.answers[question.id]) : "—"}
                        </td>
                      ))}
                      <td>{formatDate(record.updatedAt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
