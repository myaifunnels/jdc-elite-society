// Onboarding questions shown on the "Start here" page. Keep answers short and tap-friendly:
// most members are on a phone. Ids are stored in the database, so do not rename them.

export type OnboardingQuestion = {
  id: string;
  title: string;
  hint?: string;
  kind: "single" | "text";
  options?: Array<{ id: string; label: string; emoji?: string }>;
  optional?: boolean;
};

export const ONBOARDING_QUESTIONS: OnboardingQuestion[] = [
  {
    id: "goal",
    title: "What do you want most from JDC Elite Society?",
    hint: "Pick the one that matters most right now.",
    kind: "single",
    options: [
      { id: "income", label: "Earn extra income", emoji: "💸" },
      { id: "business", label: "Build my own business", emoji: "🏗️" },
      { id: "leader", label: "Grow as a leader", emoji: "🚀" },
      { id: "skills", label: "Learn sales and marketing", emoji: "🎯" },
      { id: "community", label: "Be with people who show up", emoji: "🤝" },
    ],
  },
  {
    id: "now",
    title: "Which best describes you today?",
    kind: "single",
    options: [
      { id: "employee", label: "Employee", emoji: "💼" },
      { id: "ofw", label: "OFW", emoji: "✈️" },
      { id: "owner", label: "Business owner", emoji: "🏪" },
      { id: "networker", label: "Network marketer", emoji: "🌐" },
      { id: "student", label: "Student", emoji: "🎓" },
      { id: "other", label: "Something else", emoji: "✨" },
    ],
  },
  {
    id: "time",
    title: "How much time can you give each week?",
    hint: "Be honest. Your coach plans around it.",
    kind: "single",
    options: [
      { id: "1-3", label: "1 to 3 hours", emoji: "🕐" },
      { id: "4-7", label: "4 to 7 hours", emoji: "🕓" },
      { id: "8+", label: "8 hours or more", emoji: "🔥" },
    ],
  },
  {
    id: "source",
    title: "How did you hear about us?",
    kind: "single",
    options: [
      { id: "facebook", label: "Facebook", emoji: "📱" },
      { id: "partner", label: "A friend or partner", emoji: "🙋" },
      { id: "webinar", label: "A webinar or live session", emoji: "🎥" },
      { id: "other", label: "Somewhere else", emoji: "🔎" },
    ],
  },
  {
    id: "win",
    title: "What would make the next 30 days a win for you?",
    hint: "One sentence is enough. You can skip this.",
    kind: "text",
    optional: true,
  },
];

export type OnboardingAnswers = Record<string, string>;

/** Keep only known questions and known option ids; trim free text. */
export function cleanOnboardingAnswers(input: Record<string, unknown>): OnboardingAnswers {
  const out: OnboardingAnswers = {};
  for (const question of ONBOARDING_QUESTIONS) {
    const raw = typeof input[question.id] === "string" ? (input[question.id] as string).trim() : "";
    if (!raw) continue;
    if (question.kind === "single") {
      if (question.options?.some((option) => option.id === raw)) out[question.id] = raw;
    } else {
      out[question.id] = raw.slice(0, 280);
    }
  }
  return out;
}

export function isOnboardingComplete(answers: OnboardingAnswers | null | undefined) {
  if (!answers) return false;
  return ONBOARDING_QUESTIONS.every((question) => question.optional || Boolean(answers[question.id]));
}

export function answerLabel(questionId: string, value: string) {
  const question = ONBOARDING_QUESTIONS.find((item) => item.id === questionId);
  if (!question) return value;
  if (question.kind === "text") return value;
  return question.options?.find((option) => option.id === value)?.label ?? value;
}
