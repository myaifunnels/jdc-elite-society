import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ClosingCta, CoachPage, EliteLifeLink, PageIntro } from "@/components/coach/coach-sections";
import { SectionNav } from "@/components/shared/section-nav";
import { programList } from "@/data/program-nav";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Explore coaching programs from Coach JDC: JDC Elite Society, JDC Mastermind, Group Coaching, and 1-on-1 Coaching.",
  alternates: { canonical: "/programs" },
};

const sections = programList.map((program) => [program.id, program.title] as const);

export default function ProgramsPage() {
  return (
    <CoachPage>
      <PageIntro title="You don't need another opportunity. You need to be ready for the right one.">
        <p className="cj-lead">
          New opportunities won&apos;t change your life if the same habits keep holding you back. These programs work on you
          first, then on your skills.
        </p>
      </PageIntro>

      <SectionNav items={sections} shell="container-shell" label="Programs on this page" />
      <section className="container-shell cj-programs" data-loop>
        {programList.map((program) => (
          <article key={program.id} id={program.id} className="cj-program">
            <div className="cj-program-img">
              <Image src={program.image} alt="" fill sizes="(min-width: 960px) 46vw, 100vw" />
            </div>
            <div>
              <p className="cj-tag">{program.stage}</p>
              <h2 className="cj-h3">{program.title}</h2>
              <p>{program.summary}</p>
              <p className="cj-says">
                Right for you if you say: <q>{program.says}</q>
              </p>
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
