import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { LifeWheel } from "@/components/coach/motion-graphics";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { VideoCard } from "@/components/shared/video-card";
import { aspects, stories } from "@/data/coach-site";
import { siteContent } from "@/data/site-content";
import { eliteLifeHref } from "@/lib/site";

export function CoachPage({ children }: { children: ReactNode }) {
  return (
    <div className="cj-page">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader overlay />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}

/** Opening block for every page except Home. */
export function PageIntro({
  title,
  children,
  image,
  imageAlt,
  imagePosition,
}: {
  title: ReactNode;
  children?: ReactNode;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
}) {
  return (
    <section className={`cj-intro${image ? " has-image" : ""}`}>
      <div className="container-shell cj-intro-grid">
        <div>
          <h1 className="cj-h1">{title}</h1>
          {children}
        </div>
        {image ? (
          <div className="cj-intro-photo">
            <Image
              src={image}
              alt={imageAlt ?? ""}
              fill
              preload
              sizes="(min-width: 960px) 42vw, 100vw"
              style={{ objectPosition: imagePosition }}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function FiveAspects() {
  return (
    <section className="cj-section cj-aspects" id="five-aspects">
      <div className="container-shell">
        <div className="cj-aspects-top">
          <div>
            <h2 className="cj-h2">Success is five things. Money is one of them.</h2>
            <p className="cj-lead">
              I&apos;ve met people who earn well and still feel lost. That&apos;s why I coach all Five Aspects of Life. When
              one is weak, it pulls the others down.
            </p>
            <div className="cj-actions">
              <Link href="/life-check" className="cj-btn cj-btn-primary">
                Check my five aspects
              </Link>
            </div>
          </div>
          <LifeWheel />
        </div>
        <ul className="cj-aspect-list">
          {aspects.map((aspect) => (
            <li key={aspect.id} id={`aspect-${aspect.id}`}>
              <h3>{aspect.name}</h3>
              <p className="cj-aspect-q">{aspect.question}</p>
              <p>{aspect.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HowIWork() {
  const steps = [
    ["Tell the truth", "We name the real problem, not the version you tell everyone else."],
    ["Choose your track", "You join the program that fits the season you are in right now."],
    ["Learn with others", "You get the sessions, the frameworks, and people doing the same work."],
    ["Do it weekly", "You take one action every week. Then I ask you what you did."],
  ];
  return (
    <section className="cj-section cj-how">
      <div className="container-shell">
        <h2 className="cj-h2">Simple on purpose. Heavy on follow-through.</h2>
        <ol className="cj-steps" data-loop>
          {steps.map(([title, body], index) => (
            <li key={title} style={{ ["--i" as string]: index }}>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function NonNegotiables() {
  return (
    <section className="cj-section cj-six-band">
      <div className="container-shell">
        <div className="cj-head">
          <h2 className="cj-h2">{siteContent.frameworkHeading}</h2>
          <p className="cj-lead">{siteContent.frameworkBody}</p>
        </div>
        <ol className="cj-six">
          {siteContent.frameworkItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function StoryGrid({ limit }: { limit?: number }) {
  return (
    <div className="cj-stories">
      {stories.slice(0, limit).map((story) => (
        <VideoCard
          key={story.name}
          src={story.src}
          poster={story.poster}
          title={story.name}
          detail={story.detail}
          length={story.length}
        />
      ))}
    </div>
  );
}

export function Faq() {
  return (
    <section className="cj-section cj-faq-section">
      <div className="container-shell cj-faq-grid">
        <h2 className="cj-h2">Questions I get before someone starts.</h2>
        <div className="cj-faq">
          {siteContent.faq.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClosingCta() {
  return (
    <section className="cj-closing">
      <div className="container-shell cj-closing-grid">
        <div>
          <h2 className="cj-h1">Your next season starts with one honest answer.</h2>
          <p className="cj-lead">Ten questions. About two minutes. You will see which part of your life to work on first.</p>
          <div className="cj-actions">
            <Link href="/life-check" className="cj-btn cj-btn-primary">
              Check my five aspects
            </Link>
            <Link href="/contact" className="cj-btn cj-btn-ghost">
              Talk to me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EliteLifeLink() {
  return (
    <aside className="cj-sister">
      <div className="container-shell cj-sister-row">
        <div>
          <h2>Looking for the community, or have a brand?</h2>
          <p>JDC Elite Society, the JDC Partnership Program, and brand partnerships now live under one home: Elite Life International.</p>
        </div>
        <a href={eliteLifeHref} className="cj-btn cj-btn-ghost">
          Visit Elite Life
        </a>
      </div>
    </aside>
  );
}
