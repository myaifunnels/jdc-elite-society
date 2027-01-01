import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ClosingCta, CoachPage, EliteLifeLink, PageIntro } from "@/components/coach/coach-sections";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Explore coaching programs from Coach JDC: JDC Elite Society, JDC Mastermind, Group Coaching, and 1-on-1 Coaching.",
  alternates: { canonical: "/programs" },
};

type ProgramEntry = {
  id: string;
  title: string;
  stage: string;
  summary: string;
  href: string;
  cta: string;
  image: string;
  comingSoon?: boolean;
  tracks?: { href: string; label: string }[];
};

const programList: ProgramEntry[] = [
  {
    id: "jdc-elite-society",
    title: "JDC Elite Society",
    stage: "Start here",
    summary:
      "A private growth community for OFWs, employees, and aspiring entrepreneurs ready to build better habits, develop their potential, and move forward with purpose.",
    href: "https://society.coachjdc.org",
    cta: "Explore JDC Elite Society",
    image: "/showcase/thumbs/elite-society.webp",
  },
  {
    id: "jdc-mastermind",
    title: "JDC Mastermind",
    stage: "Build on it",
    summary:
      "Learn practical business principles, develop your mindset, and grow through real-world lessons from my own career.",
    href: "/building",
    cta: "Explore JDC Mastermind",
    image: "/showcase/thumbs/foundation.webp",
    tracks: [
      { href: "/building", label: "Building Season" },
      { href: "/duplication", label: "Duplication Season" },
    ],
  },
  {
    id: "group-coaching",
    title: "Group Coaching",
    stage: "Coming soon",
    summary:
      "Grow alongside like-minded individuals through guided coaching, shared learning, and accountability.",
    href: "/contact?topic=coaching",
    cta: "Tell me you're interested",
    image: "/showcase/thumbs/coaching.webp",
    comingSoon: true,
    tracks: [
      { href: "/programs/group-coaching/online", label: "Online Coaching" },
      { href: "/programs/group-coaching/face-to-face", label: "Face-to-Face Coaching" },
    ],
  },
  {
    id: "1-on-1-coaching",
    title: "1-on-1 Coaching",
    stage: "Coming soon",
    summary:
      "Work directly with me to strengthen your mindset, clarify your direction, and develop your leadership.",
    href: "/contact?topic=coaching",
    cta: "Tell me you're interested",
    image: "/showcase/thumbs/coaching.webp",
    comingSoon: true,
    tracks: [
      { href: "/programs/1-on-1-coaching/online", label: "Online Coaching" },
      { href: "/programs/1-on-1-coaching/face-to-face", label: "Face-to-Face Coaching" },
    ],
  },
];

export default function ProgramsPage() {
  return (
    <CoachPage>
      <PageIntro title="You don't need another opportunity. You need to be ready for the right one.">
        <p className="cj-lead">
          New opportunities won&apos;t change your life if the same habits keep holding you back. These programs work on you
          first, then on your skills.
        </p>
      </PageIntro>

      <section className="container-shell cj-programs">
        {programList.map((program) => (
          <article key={program.id} id={program.id} className="cj-program">
            <div className="cj-program-img">
              <Image src={program.image} alt="" fill sizes="(min-width: 960px) 46vw, 100vw" />
            </div>
            <div>
              <p className="cj-tag">{program.stage}</p>
              <h2 className="cj-h3">{program.title}</h2>
              <p>{program.summary}</p>
              {program.tracks ? (
                <ul className="cj-tracks">
                  {program.tracks.map((track) => (
                    <li key={track.href}>
                      <Link href={track.href}>{track.label}</Link>
                    </li>
                  ))}
                </ul>
              ) : null}
              <Link href={program.href} className={`cj-btn ${program.comingSoon ? "cj-btn-ghost" : "cj-btn-primary"}`}>
                {program.cta}
              </Link>
            </div>
          </article>
        ))}
      </section>
      <ClosingCta />
      <EliteLifeLink />
    </CoachPage>
  );
}
