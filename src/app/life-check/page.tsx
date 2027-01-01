import type { Metadata } from "next";

import { CoachPage } from "@/components/coach/coach-sections";
import { LifeCheck } from "@/components/coach/life-check";

export const metadata: Metadata = {
  title: "Five Aspects Check",
  description: "Ten questions, about two minutes. See which of the Five Aspects of Life to work on first with Coach JDC.",
  alternates: { canonical: "/life-check" },
};

export default function LifeCheckPage() {
  return (
    <CoachPage>
      <div className="container-shell cj-check-page">
        <h1 className="cj-check-title">Five Aspects Check</h1>
        <p className="cj-check-sub">Answer for how you live today, not how you want to live.</p>
        <LifeCheck />
      </div>
    </CoachPage>
  );
}
