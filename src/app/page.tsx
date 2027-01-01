import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  ClosingCta,
  CoachPage,
  EliteLifeLink,
  Faq,
  FiveAspects,
  HowIWork,
  StoryGrid,
} from "@/components/coach/coach-sections";
import { siteContent } from "@/data/site-content";

export const metadata: Metadata = {
  title: { absolute: "Coach JDC | Transformational coaching for Filipinos" },
  description:
    "Coach JDC helps OFWs, employees, and first-time entrepreneurs build the mindset, skills, and discipline behind a better life.",
  alternates: { canonical: "/" },
};

const startingPoints = [
  {
    title: "JDC Elite Society",
    label: "Start here",
    body: "A private community for building better habits and a stronger mindset, with people doing the same work.",
    href: "https://society.coachjdc.org",
    cta: "See the community",
    image: "/showcase/thumbs/elite-society.webp",
  },
  {
    title: "JDC Mastermind",
    label: "Build on it",
    body: "Practical business and leadership lessons in two seasons: Building first, then Duplication.",
    href: "/programs#jdc-mastermind",
    cta: "See the Mastermind",
    image: "/showcase/thumbs/foundation.webp",
  },
  {
    title: "Group and 1-on-1 coaching",
    label: "Coming soon",
    body: "Guided coaching with me, online or face to face. Tell me you are interested and I will message you.",
    href: "/contact?topic=coaching",
    cta: "Tell me you're interested",
    image: "/showcase/thumbs/coaching.webp",
  },
];

export default function HomePage() {
  return (
    <CoachPage>
      <section className="cj-hero">
        <div className="container-shell cj-hero-grid">
          <div className="cj-hero-copy">
            <h1 className="cj-hero-title">
              <span>Transform the person.</span> <span>Transform the life.</span>
            </h1>
            <p className="cj-lead">
              I&apos;m Coach JDC. I help OFWs, employees, and first-time entrepreneurs build the mindset, skills, and
              discipline behind a better life.
            </p>
            <div className="cj-actions">
              <Link href="/life-check" className="cj-btn cj-btn-primary">
                Check my five aspects
              </Link>
              <Link href="/programs" className="cj-btn cj-btn-ghost">
                See the programs
              </Link>
            </div>
            <p className="cj-hero-note">Ten questions. About two minutes. No sign-up.</p>
          </div>
          <div className="cj-hero-photo">
            <svg viewBox="0 0 600 600" aria-hidden="true" className="cj-hero-ring">
              {[0, 1, 2, 3, 4].map((i) => (
                <circle key={i} cx="300" cy="300" r="262" pathLength="360" style={{ ["--i" as string]: i }} />
              ))}
            </svg>
            <Image src="/coach/hero.webp" alt="Coach JDC smiling at the camera" width={744} height={883} preload sizes="(min-width: 960px) 44vw, 82vw" />
          </div>
        </div>
        <div className="container-shell">
          <ul className="cj-facts">
            <li>
              <strong>Almost 18 years</strong>
              <span>in sales, leadership, and building people</span>
            </li>
            <li>
              <strong>About 7 years</strong>
              <span>as the number one leader in my past organization</span>
            </li>
            <li>
              <strong>Five aspects</strong>
              <span>of life in everything I teach, not only money</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="cj-section cj-problem">
        <div className="container-shell cj-problem-grid">
          <div>
            <h2 className="cj-h2">{siteContent.problemHeading}</h2>
            <p className="cj-lead">
              You&apos;re not lazy. You&apos;ve been carrying everyone while waiting for a better season, and that season never
              comes.
            </p>
          </div>
          <ul>
            {siteContent.problemPoints.map((point) => (
              <li key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FiveAspects />
      <HowIWork />

      <section className="cj-section cj-start" id="programs">
        <div className="container-shell">
          <div className="cj-head">
            <h2 className="cj-h2">Where do you start?</h2>
            <p className="cj-lead">Start with the person, then the skills, then closer coaching. You can stop at any step.</p>
          </div>
          <ul className="cj-start-grid">
            {startingPoints.map((item) => (
              <li key={item.title}>
                <span className="cj-start-img">
                  <Image src={item.image} alt="" fill sizes="(min-width: 960px) 33vw, 100vw" />
                </span>
                <p className="cj-tag">{item.label}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <Link href={item.href} className="cj-link">
                  {item.cta}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cj-section cj-story-band">
        <div className="container-shell">
          <div className="cj-head">
            <h2 className="cj-h2">Hear it from them, not from me.</h2>
            <p className="cj-lead">Members recorded these themselves. Tap a video to play it.</p>
          </div>
          <StoryGrid limit={3} />
          <div className="cj-actions">
            <Link href="/stories" className="cj-btn cj-btn-ghost">
              Watch all stories
            </Link>
          </div>
        </div>
      </section>

      <section className="cj-section cj-me">
        <div className="container-shell cj-me-grid">
          <div className="cj-me-photo">
            <Image
              src="/coach/desk.webp"
              alt="Coach JDC at his desk, with a video call full of members on the screen behind him"
              fill
              sizes="(min-width: 960px) 46vw, 100vw"
            />
          </div>
          <div>
            <h2 className="cj-h2">{siteContent.mentorHeading}</h2>
            <p className="cj-lead">
              My job is not to make you feel unstoppable for one night. I look at where you really are, give you a plan, and
              stay with you while you do it.
            </p>
            <div className="cj-actions">
              <Link href="/about" className="cj-btn cj-btn-ghost">
                Read my story
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Faq />
      <ClosingCta />
      <EliteLifeLink />
    </CoachPage>
  );
}
