import Link from "next/link";

import { ClosingCta, CoachPage, PageIntro } from "@/components/coach/coach-sections";
import { ProgramFinder } from "@/components/coach/program-finder";

export type CoachingMode = "online" | "face-to-face";

export const coachingModes: Record<CoachingMode, string> = {
  online: "Online Coaching",
  "face-to-face": "Face-to-Face Coaching",
};

export function isCoachingMode(value: string): value is CoachingMode {
  return value === "online" || value === "face-to-face";
}

/** Shared "Coming Soon" landing for the coaching tracks that aren't open yet, so each menu entry
 * (Group / 1-on-1, Online / Face-to-Face) lands on a real page. */
export function ComingSoonProgram({
  basePath,
  program,
  mode,
  headline,
  body,
}: {
  basePath: string;
  program: string;
  mode?: CoachingMode;
  headline: string;
  body: string;
}) {
  return (
    <CoachPage>
      <PageIntro title={headline} image="/coach/desk.webp" imageAlt="Coach JDC at his desk, with a video call full of members on the screen behind him">
        <p className="cj-lead">{body}</p>
        <div className="cj-actions">
          <Link href="/contact?topic=coaching" className="cj-btn cj-btn-primary">
            Tell me you&apos;re interested
          </Link>
          <Link href="/building" className="cj-btn cj-btn-ghost">
            See the Mastermind
          </Link>
        </div>
        <nav className="cj-modes" aria-label={`${program} formats`}>
          <Link href={basePath} aria-current={mode ? undefined : "page"}>
            {program}
          </Link>
          {(Object.keys(coachingModes) as CoachingMode[]).map((item) => (
            <Link key={item} href={`${basePath}/${item}`} aria-current={item === mode ? "page" : undefined}>
              {coachingModes[item]}
            </Link>
          ))}
        </nav>
      </PageIntro>
      <section className="cj-section cj-start">
        <div className="container-shell">
          <div className="cj-head">
            <h2 className="cj-h2">What you can join today</h2>
            <p className="cj-lead">Pick the sentence that sounds like you. I&apos;ll show you where it leads.</p>
          </div>
          <ProgramFinder />
        </div>
      </section>
      <ClosingCta />
    </CoachPage>
  );
}
