import Image from "next/image";
import Link from "next/link";

import { siteContent } from "@/data/site-content";

export function HomeSections() {
  return (
    <>
      {/* Problem */}
      <section className="jx-section jx-section-problem">
        <ProblemLoop />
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
            {siteContent.faq.map((item, index) => (
              <details key={item.question}>
                <summary>
                  <span className="jx-faq-num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.question}
                </summary>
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

/**
 * The loop the Problem section describes: the salary lands, the remittance goes out, you are tired,
 * and the plan moves to "next year". Decorative (aria-hidden) and only shown on wide screens.
 */
function ProblemLoop() {
  const steps = [
    { label: "Salary lands", x: 160, y: 34 },
    { label: "Remittance goes out", x: 286, y: 160 },
    { label: "You're tired", x: 160, y: 286 },
    { label: "\u201cNext year\u201d", x: 34, y: 160 },
  ];
  return (
    <div className="jx-loop" aria-hidden="true">
      <svg viewBox="0 0 320 320" className="jx-loop-svg">
        <defs>
          <linearGradient id="jxLoopArc" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8fb0ff" />
            <stop offset="1" stopColor="#2962ff" />
          </linearGradient>
        </defs>
        <circle cx="160" cy="160" r="126" className="jx-loop-track" />
        <circle cx="160" cy="160" r="126" className="jx-loop-run" stroke="url(#jxLoopArc)" />
        {[45, 135, 225, 315].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 160 160)`}>
            <path d="M160 34 m-6 -5 l7 5 l-7 5" className="jx-loop-arrow" transform="rotate(0)" />
          </g>
        ))}
        {steps.map((s) => (
          <circle key={s.label} cx={s.x} cy={s.y} r="7" className="jx-loop-dot" />
        ))}
      </svg>
      {steps.map((s, i) => (
        <span key={s.label} className={`jx-loop-label jx-loop-label-${i}`}>
          {s.label}
        </span>
      ))}
      <span className="jx-loop-core">
        <b>Same season.</b>
        <em>Every year.</em>
      </span>
    </div>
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
              <span className="jx-six-text">{item}</span>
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
        <h2 className="jx-display jx-h2">
          {siteContent.deliveryHeading.split(/(?<=\.)\s+/).map((line) => (
            <span key={line} className="jx-line">
              {line}
            </span>
          ))}
        </h2>
        <ol className="jx-path">
          {siteContent.communityBullets.map((step, index) => (
            <li key={step}>
              <span className="jx-path-head">
                <span className="jx-path-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="jx-path-step">Step {index + 1}</span>
              </span>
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
