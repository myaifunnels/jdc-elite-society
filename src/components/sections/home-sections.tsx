import Image from "next/image";
import Link from "next/link";

import { siteContent } from "@/data/site-content";

export function HomeSections() {
  return (
    <>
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
