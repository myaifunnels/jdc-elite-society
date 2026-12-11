import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "You don't need another opportunity. You need to become ready for the right one. Explore JDC Elite Society, the JDC Partnership Program, JDC Mastermind, Group Coaching, and 1-on-1 Coaching from Coach JDC.",
};

type ProgramEntry = {
  id: string;
  title: string;
  tagline?: string;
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
    tagline: "Mindset. Discipline. Community.",
    summary:
      "A private growth community for OFWs, employees, and aspiring entrepreneurs ready to build better habits, develop their potential, and move forward with purpose.",
    href: "https://society.coachjdc.org",
    cta: "Explore JDC Elite Society",
    image: "/showcase/thumbs/elite-society.webp",
  },
  {
    id: "jdc-partnership",
    title: "JDC Partnership Program",
    summary:
      "Build with purpose. Explore the opportunity to become an official Coach JDC partner and take your next step.",
    href: "/programs/jdc-partnership",
    cta: "Explore the Partnership",
    image: "/showcase/thumbs/partnership-program.webp",
  },
  {
    id: "jdc-mastermind",
    title: "JDC Mastermind",
    tagline: "Build the foundation. Strengthen your leadership.",
    summary:
      "Learn practical business principles, develop your mindset, and grow through real-world lessons from Coach JDC.",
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
    summary:
      "Grow alongside like-minded individuals through guided coaching, shared learning, and accountability.",
    href: "/programs/group-coaching",
    cta: "Get Notified",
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
    summary:
      "Work directly with Coach JDC to strengthen your mindset, clarify your direction, and develop your leadership.",
    href: "/programs/1-on-1-coaching",
    cta: "Get Notified",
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
    <div className="min-h-screen jx-page">
      <SiteHeader overlay />
      <main>
        <section className="jx-page-hero">
          <Image src="/media/coach-room.jpg" alt="" fill priority sizes="100vw" className="jx-page-hero-bg" />
          <div className="jx-page-hero-scrim" aria-hidden="true" />
          <div className="container-shell jx-page-hero-inner">
            <p className="jx-kicker">Programs</p>
            <h1 className="jx-display">
              <span className="jx-line">You don&apos;t need another opportunity.</span>
              <span className="jx-line jx-accent">You need to become ready for the right one.</span>
            </h1>
            <p className="jx-lead">
              More opportunities won&apos;t change your life if the same habits, mindset, and limitations keep holding
              you back. Explore the programs I&apos;ve built to help you develop the person behind your goals.
            </p>
          </div>
        </section>

        <section className="container-shell jx-programs">
          {programList.map((program, index) => (
            <article
              key={program.id}
              id={program.id}
              className={`jx-program fade-up${index % 2 ? " is-flipped" : ""}${program.comingSoon ? " is-soon" : ""}`}
            >
              {/* Official 16:9 program thumbnails (Dec 11 2026) carry their own titles: show them whole */}
              <div className="jx-program-media is-thumb">
                <span className="jx-program-thumb">
                  <Image src={program.image} alt={program.title} fill sizes="(min-width: 960px) 50vw, 100vw" />
                </span>
              </div>
              <div className="jx-program-body">
                <p className={program.comingSoon ? "jx-label jx-label-soon" : "jx-label"}>
                  {program.comingSoon ? "Coming Soon" : "Program"}
                </p>
                <h2 className="jx-program-title">{program.title}</h2>
                <p className="jx-program-copy">
                  {program.tagline ? <strong>{program.tagline} </strong> : null}
                  {program.summary}
                </p>
                {program.tracks ? (
                  <ul className="jx-tracks">
                    {program.tracks.map((track) => (
                      <li key={track.href}>
                        <Link href={track.href} className="pressable">
                          {track.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
                <Link
                  href={program.href}
                  className={`jx-btn ${program.comingSoon ? "jx-btn-ghost" : "jx-btn-primary"} pressable`}
                >
                  {program.cta}
                </Link>
              </div>
            </article>
          ))}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
