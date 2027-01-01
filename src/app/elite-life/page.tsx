import type { Metadata } from "next";
import Link from "next/link";

import { Closing, Orbit, Reach } from "@/components/elite-life/parts";
import { industries, inclusions, pillars } from "@/data/elite-life";
import { getEliteLifeBase } from "@/lib/elite-life-base";

export const metadata: Metadata = { title: { absolute: "Elite Life International | Brand partnerships" } };

export default async function EliteLifeHome() {
  const base = await getEliteLifeBase();
  return (
    <>
      <section className="el-hero">
        <div className="el-shell el-hero-grid">
          <div>
            <h1 className="el-h1">
              Strong brands.
              <br />
              Trained people.
              <br />
              <em>One connection.</em>
            </h1>
            <p className="el-lead">
              Elite Life International gives brands a trained sales community, and gives that community brands worth
              sharing.
            </p>
            <div className="el-doors">
              <Link href={`${base}/brands`}>
                <strong>I have a brand</strong>
                <span>Reach new customers through our people</span>
              </Link>
              <Link href={`${base}/partners`}>
                <strong>I want to promote</strong>
                <span>Learn to sell and represent brands well</span>
              </Link>
            </div>
          </div>
          <Orbit />
        </div>
      </section>

      <section className="el-section">
        <div className="el-shell">
          <h2 className="el-h2">How a connection works</h2>
          <div className="el-flow" data-loop>
            <div>
              <h3>The brand</h3>
              <p>Brings a real product, the papers behind it, and the team to deliver it.</p>
            </div>
            <div className="is-core">
              <h3>Elite Life</h3>
              <p>Checks the brand, trains the partners, creates the content, and keeps the records.</p>
            </div>
            <div>
              <h3>The partner</h3>
              <p>Learns the product, shares it with people who need it, and earns on verified sales.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="el-section el-tint">
        <div className="el-shell el-split">
          <div>
            <h2 className="el-h2">What your brand gets</h2>
            <p className="el-lead">A one-year partnership with people, content, and training around your product.</p>
            <Link href={`${base}/brands`} className="el-btn el-btn-line">
              See how it works for brands
            </Link>
            <Reach />
          </div>
          <ul className="el-ticks is-drawn">
            {inclusions.map(([title]) => (
              <li key={title}>{title}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="el-section">
        <div className="el-shell">
          <h2 className="el-h2">One company. Five pillars.</h2>
          <p className="el-lead">We tell you what is running today and what we are still building.</p>
          <ul className="el-pillars" data-loop>
            {pillars.map((pillar) => (
              <li key={pillar.name}>
                <p className={`el-status${pillar.live ? " is-live" : ""}`}>{pillar.status}</p>
                <h3>{pillar.name}</h3>
                <p>{pillar.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="el-section el-formula">
        <div className="el-shell">
          <h2 className="el-h2">What we believe makes success last</h2>
          <p className="el-sum" data-loop>
            <span>Skillset and attitude</span>
            <span>
              <i>+</i> Right opportunity
            </span>
            <span>
              <i>+</i> Right connection
            </span>
            <strong>
              <i>=</i> Long-term success
            </strong>
          </p>
        </div>
      </section>

      <section className="el-section el-industries">
        <div className="el-shell">
          <h2 className="el-h2">Industries we want to connect</h2>
        </div>
        <div className="el-marquee" data-loop>
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined}>
              {industries.map((industry) => (
                <li key={industry}>{industry}</li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <Closing
        title="Your biggest asset is your connection."
        body="Tell us who you are and what you want to build. Our team reviews each application."
        href={`${base}/apply`}
        cta="Start an application"
      />
    </>
  );
}
