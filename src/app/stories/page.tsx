import type { Metadata } from "next";

import { ClosingCta, CoachPage, PageIntro, StoryGrid } from "@/components/coach/coach-sections";

export const metadata: Metadata = {
  title: "Stories",
  description: "Members of the JDC community share their own experience on video. Real people, in their own words.",
  alternates: { canonical: "/stories" },
};

export default function StoriesPage() {
  return (
    <CoachPage>
      <PageIntro title="Real people. Their own words.">
        <p className="cj-lead">
          A former priest. A dentist. A member in Japan. They come from different lives, and each of them decided to work on
          the person first.
        </p>
      </PageIntro>
      <section className="cj-section cj-stories-page">
        <div className="container-shell">
          <StoryGrid />
          <p className="cj-note">
            These are personal experiences shared by members. Your results depend on your own work and situation.
          </p>
        </div>
      </section>
      <ClosingCta />
    </CoachPage>
  );
}
