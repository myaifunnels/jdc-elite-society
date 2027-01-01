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
import { SameMonth } from "@/components/coach/motion-graphics";
import { ProgramFinder } from "@/components/coach/program-finder";
import { aspects } from "@/data/coach-site";
import { siteContent } from "@/data/site-content";

export const metadata: Metadata = {
  title: { absolute: "Coach JDC | Transformational coaching for Filipinos" },
  description:
    "Coach JDC helps OFWs, employees, and first-time entrepreneurs build the mindset, skills, and discipline behind a better life.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <CoachPage>
      <section className="cj-hero" data-loop>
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
        <nav className="container-shell" aria-label="Five Aspects of Life">
          <ul className="cj-five">
            {aspects.map((aspect, index) => (
              <li key={aspect.id} style={{ ["--i" as string]: index }}>
                <a href={`#aspect-${aspect.id}`}>{aspect.name}</a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <section className="cj-section cj-problem">
        <div className="container-shell cj-problem-grid">
          <div>
            <h2 className="cj-h2">{siteContent.problemHeading}</h2>
            <p className="cj-lead">
              You&apos;re not lazy. You&apos;ve been carrying everyone while waiting for a better season, and that season never
              comes.
            </p>
            <SameMonth />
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
            <p className="cj-lead">Pick the sentence that sounds like you. I&apos;ll show you where it leads.</p>
          </div>
          <ProgramFinder />
          <p className="cj-note">
            <Link href="/programs" className="cj-link">
              See all programs
            </Link>
          </p>
        </div>
      </section>

      <section className="cj-section cj-story-band" data-loop>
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
            <ul className="cj-facts">
              <li>
                <strong>Almost 18 years</strong>
                <span>in sales, leadership, and building people</span>
              </li>
              <li>
                <strong>About 7 years</strong>
                <span>as the number one leader in my past organization</span>
              </li>
            </ul>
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
