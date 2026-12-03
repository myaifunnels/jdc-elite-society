import Image from "next/image";
import Link from "next/link";

import { siteContent } from "@/data/site-content";

const programTeasers = [
  {
    title: "JDC Elite Society",
    line: "Mindset. Discipline. Community.",
    href: "https://society.coachjdc.org",
    image: "/media/program-ofw.jpg",
  },
  {
    title: "JDC Partnership Program",
    line: "Build with purpose.",
    href: "/programs/jdc-partnership",
    image: "/media/program-business.jpg",
  },
  {
    title: "JDC Mastermind",
    line: "Build the foundation. Strengthen your leadership.",
    href: "/building",
    image: "/media/program-leadership.jpg",
  },
  {
    title: "Group Coaching",
    line: "Coming soon",
    href: "/programs/group-coaching",
    image: "/media/coach-room.jpg",
    soon: true,
  },
  {
    title: "1-on-1 Coaching",
    line: "Coming soon",
    href: "/programs/1-on-1-coaching",
    image: "/media/program-mindset.jpg",
    soon: true,
  },
];

export function HomeSections() {
  return (
    <>
      {/* Programs */}
      <section className="jx-section jx-section-programs">
        <div className="container-shell">
          <div className="jx-section-head">
            <div>
              <p className="jx-kicker">{siteContent.programsEyebrow}</p>
              <h2 className="jx-display jx-h2">{siteContent.programsHeading}</h2>
            </div>
            <Link href="/programs" className="jx-btn jx-btn-ghost pressable">
              Explore JDC Programs
            </Link>
          </div>
          <div className="jx-teasers">
            {programTeasers.map((program) => (
              <Link key={program.title} href={program.href} className={`jx-teaser pressable${program.soon ? " is-soon" : ""}`}>
                <Image src={program.image} alt="" fill sizes="(min-width: 1100px) 20vw, (min-width: 640px) 45vw, 90vw" />
                <span className="jx-teaser-body">
                  <span className={program.soon ? "jx-label jx-label-soon" : "jx-label"}>{program.line}</span>
                  <span className="jx-teaser-title">{program.title}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="jx-section jx-section-problem">
        <span className="jx-bigword" aria-hidden="true">Honest</span>
        <div className="container-shell">
          <p className="jx-kicker">{siteContent.problemEyebrow}</p>
          <h2 className="jx-display jx-h2 jx-narrow">{siteContent.problemHeading}</h2>
          <p className="jx-lead">{siteContent.problemIntro}</p>
          <div className="jx-points">
            {siteContent.problemPoints.map((point) => (
              <article key={point.title} className="jx-point">
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* From me to you */}
      <section className="jx-section jx-section-mentor">
        <div className="container-shell jx-split">
          <div className="jx-split-media">
            <Image src="/media/coach-room.jpg" alt="" fill sizes="(min-width: 960px) 45vw, 100vw" />
          </div>
          <div>
            <p className="jx-kicker">{siteContent.mentorEyebrow}</p>
            <h2 className="jx-display jx-h2">{siteContent.mentorHeading}</h2>
            <p className="jx-lead">{siteContent.mentorBody}</p>
            <ul className="jx-checks">
              {siteContent.mentorPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="jx-actions">
              <Link href="/about" className="jx-btn jx-btn-ghost pressable">
                About Coach JDC
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Six Non-Negotiables */}
      <NonNegotiables />

      {/* How I work */}
      <HowIWork />

      {/* FAQ */}
      <section className="jx-section jx-section-faq">
        <div className="container-shell jx-faq-grid">
          <div>
            <p className="jx-kicker">{siteContent.faqEyebrow}</p>
            <h2 className="jx-display jx-h2">{siteContent.faqHeading}</h2>
          </div>
          <div className="jx-faq">
            {siteContent.faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}

export function NonNegotiables() {
  return (
    <section className="jx-section jx-section-framework">
      <div className="container-shell">
        <p className="jx-kicker">The standard I coach from</p>
        <h2 className="jx-display jx-h2">{siteContent.frameworkHeading}</h2>
        <p className="jx-lead">{siteContent.frameworkBody}</p>
        <ol className="jx-six">
          {siteContent.frameworkItems.map((item, index) => (
            <li key={item}>
              <span className="jx-six-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function HowIWork() {
  return (
    <section className="jx-section jx-section-how">
      <div className="container-shell">
        <p className="jx-kicker">{siteContent.deliveryEyebrow}</p>
        <h2 className="jx-display jx-h2 jx-narrow">{siteContent.deliveryHeading}</h2>
        <ol className="jx-path">
          {siteContent.communityBullets.map((step, index) => (
            <li key={step}>
              <span className="jx-path-step">Step {index + 1}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ClosingCta() {
  return (
    <section className="jx-section jx-cta-band">
      <div className="container-shell jx-cta-inner">
        <h2 className="jx-display jx-cta-title">
          <span className="jx-line">Transform the person.</span>
          <span className="jx-line jx-accent">Transform the life.</span>
        </h2>
        <div className="jx-actions">
          <Link href={siteContent.primaryCta.href} className="jx-btn jx-btn-primary pressable">
            {siteContent.primaryCta.label}
          </Link>
          <Link href={siteContent.secondaryCta.href} className="jx-btn jx-btn-ghost pressable">
            {siteContent.secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
