import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Closing, Orbit, Reach } from "@/components/elite-life/parts";
import { PosterVideo } from "@/components/elite-life/poster-video";
import { rankBuilders, totalJoined } from "@/data/elite-builders";
import { inclusions, industries, memberSignInUrl, pillars } from "@/data/elite-life";
import { getEliteLifeBase } from "@/lib/elite-life-base";

export const metadata: Metadata = { title: { absolute: "Elite Life International | Home of JDC Elite Society" } };

const builders = rankBuilders();

export default async function EliteLifeHome() {
  const base = await getEliteLifeBase();
  return (
    <>
      <section className="el-hero">
        <div className="el-shell el-hero-grid">
          <div>
            <h1 className="el-h1">
              Strong people.
              <br />
              Strong brands.
              <br />
              <em>One Elite Life.</em>
            </h1>
            <p className="el-lead">
              Elite Life International is the home of JDC Elite Society. We develop people first, then connect them with
              brands worth sharing.
            </p>
            <div className="el-doors">
              <Link href={`${base}/society`}>
                <strong>I want to grow</strong>
                <span>Join JDC Elite Society, our community</span>
              </Link>
              <Link href={`${base}/partners`}>
                <strong>I want to promote</strong>
                <span>Learn to sell and represent brands well</span>
              </Link>
              <Link href={`${base}/brands`}>
                <strong>I have a brand</strong>
                <span>Reach new customers through our people</span>
              </Link>
            </div>
          </div>
          <Orbit />
        </div>
      </section>

      <section className="el-section el-tint">
        <div className="el-shell el-split">
          <div>
            <h2 className="el-h2">It starts with JDC Elite Society</h2>
            <p className="el-lead">
              Before we talk about brands, we work on the person. Members build their mindset, habits, and skills in a
              community that Coach JDC founded and still leads.
            </p>
            <div className="el-actions">
              <Link href={`${base}/society`} className="el-btn el-btn-gold">
                See what is inside
              </Link>
              <a href={memberSignInUrl} className="el-btn el-btn-line">
                Member sign in
              </a>
            </div>
          </div>
          <figure className="el-society-photo">
            <Image
              src="/showcase/thumbs/elite-society.webp"
              alt="Coach JDC speaking on stage while members record him on their phones"
              width={1600}
              height={900}
              sizes="(min-width: 960px) 45vw, 100vw"
            />
          </figure>
        </div>
      </section>

      <section className="el-section el-stage">
        <div className="el-shell el-feature">
          <PosterVideo
            src="/media/elite-builders/year-2026.mp4"
            poster="/media/elite-builders/year-2026.webp"
            width={1280}
            height={1920}
            label="Elite Builders of the Year 2026"
          />
          <div>
            <h2 className="el-h2">Meet our Elite Builders</h2>
            <p className="el-lead">
              {builders.length} members invited people they care about, and {totalJoined(builders)} said yes. These are our
              Elite Builders of the Year 2026.
            </p>
            <Link href={`${base}/builders`} className="el-btn el-btn-line">
              See all the Elite Builders
            </Link>
          </div>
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
