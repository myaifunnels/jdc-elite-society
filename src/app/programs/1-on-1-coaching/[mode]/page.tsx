import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { coachingModes, ComingSoonProgram, isCoachingMode } from "@/components/programs/coming-soon-program";

type Props = { params: Promise<{ mode: string }> };

export function generateStaticParams() {
  return Object.keys(coachingModes).map((mode) => ({ mode }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { mode } = await params;
  if (!isCoachingMode(mode)) return {};
  return { title: `1-on-1 ${coachingModes[mode]} (coming soon)` };
}

export default async function OneOnOneCoachingModePage({ params }: Props) {
  const { mode } = await params;
  if (!isCoachingMode(mode)) notFound();

  return (
    <ComingSoonProgram
      basePath="/programs/1-on-1-coaching"
      program="1-on-1 Coaching"
      mode={mode}
      headline={
        mode === "online" ? "Private time with me, online." : "Private time with me, face to face."
      }
      body="Private 1-on-1 coaching isn't open yet. Tell me you're interested and I will message you when it opens. You can start with the Mastermind today."
    />
  );
}
