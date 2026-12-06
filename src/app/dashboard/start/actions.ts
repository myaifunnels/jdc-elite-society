"use server";

import { revalidatePath } from "next/cache";

import { saveOnboardingAnswers } from "@/lib/onboarding-answers-store";
import { cleanOnboardingAnswers, isOnboardingComplete } from "@/lib/onboarding-questions";
import { requireSessionUser } from "@/lib/session";

export type OnboardingSaveState = { ok: boolean; message?: string };

export async function submitOnboardingAnswers(answers: Record<string, string>): Promise<OnboardingSaveState> {
  const user = await requireSessionUser();
  const cleaned = cleanOnboardingAnswers(answers ?? {});
  if (!isOnboardingComplete(cleaned)) {
    return { ok: false, message: "Please answer each question first." };
  }
  try {
    await saveOnboardingAnswers(user.id, cleaned);
  } catch (error) {
    console.error("Failed to save onboarding answers", error);
    return { ok: false, message: "We couldn't save that. Please try again." };
  }
  revalidatePath("/dashboard/start");
  return { ok: true };
}
