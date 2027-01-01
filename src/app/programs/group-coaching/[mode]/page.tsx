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
  return { title: `Group ${coachingModes[mode]} (coming soon)` };
}

export default async function GroupCoachingModePage({ params }: Props) {
  const { mode } = await params;
  if (!isCoachingMode(mode)) notFound();

  return (
    <ComingSoonProgram
      basePath="/programs/group-coaching"
      program="Group Coaching"
      mode={mode}
      headline={
        mode === "online"
          ? "Group coaching with me, from wherever you are."
          : "Group coaching with me, in the same room."
      }
      body="This format isn't open yet. Tell me you're interested and I will message you when it opens. You can start with the Mastermind today."
    />
  );
}
