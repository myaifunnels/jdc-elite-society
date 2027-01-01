import type { Metadata } from "next";

import { ComingSoonProgram } from "@/components/programs/coming-soon-program";

export const metadata: Metadata = {
  title: "Group Coaching (coming soon)",
  description: "Group coaching with Coach Jayson Dela Cruz, online or face to face. Coming soon.",
};

export default function GroupCoachingPage() {
  return (
    <ComingSoonProgram
      basePath="/programs/group-coaching"
      program="Group Coaching"
      headline="Grow alongside builders who take action, online or face to face."
      body="Group coaching isn't open yet. Tell me you're interested and I will message you when it opens. You can start with the Mastermind today."
    />
  );
}
