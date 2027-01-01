import type { Metadata } from "next";
import Image from "next/image";

import { Closing, Intro } from "@/components/elite-life/parts";
import { pageSections, pillars } from "@/data/elite-life";
import { SectionNav } from "@/components/shared/section-nav";
import { getEliteLifeBase } from "@/lib/elite-life-base";
import { eliteLifeUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Company",
  description: "How Elite Life International, JDC Elite Society, and Coach JDC fit together, plus our five pillars and the Transformation Center concept.",
  alternates: { canonical: `${eliteLifeUrl}/company` },
};

const family = [
  ["Elite Life International", "The company. It connects members, partners, and brands, and it sets the standard for all of them.", "/apply", "Work with us"],
  ["JDC Elite Society", "The community and training home. This is where people learn, grow, and support each other.", "/society", "See the community"],
  ["Coach JDC", "The founder and coach. His personal coaching and the Five Aspects of Life have their own home.", "https://coachjdc.org", "Visit coachjdc.org"],
] as const;

const rooms = [
  ["reception", "Arrival and reception"],
  ["training", "Calisthenics and strength"],
  ["seminar", "Seminar room"],
  ["hall", "Grand hall"],
  ["vip", "VIP room"],
];

export default async function CompanyPage() {
  const base = await getEliteLifeBase();
  return (
    <>
      <Intro title="Built by a coach. Made for connection.">
        <p className="el-lead">
          Elite Life International brings the work Coach JDC started under one company: develop people first, then connect
          them to real opportunities.
        </p>
      </Intro>
      <SectionNav items={pageSections("/company")} shell="el-shell" />

      <section id="family" className="el-section">
        <div className="el-shell">
          <h2 className="el-h2">One family. Three names.</h2>
          <ul className="el-pillar-rows">
            {family.map(([name, body, href, cta]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{body}</p>
                <p className="el-row-link">
                  <a href={href.startsWith("/") ? `${base}${href}` : href}>{cta}</a>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="founder" className="el-section el-founder">
        <div className="el-shell el-split">
          <div className="el-founder-photo">
            <Image src="/coach/stage.webp" alt="Jayson Dela Cruz in a suit at an event" fill sizes="(min-width: 960px) 45vw, 100vw" />
          </div>
          <div>
            <p className="el-status">Founder</p>
            <h2 className="el-h2">Jayson &ldquo;Coach&nbsp;JDC&rdquo; Dela&nbsp;Cruz</h2>
            <p className="el-lead">
              Jayson has spent almost 18 years in sales, leadership, and community building, and about seven of them as the
              number one leader in his past organization.
            </p>
            <p>
              He founded JDC Elite Society to help people grow in mindset, habits, and skills. With Elite Life International,
              that community now has a company behind it, and brands and businesses in the same room.
            </p>
            <a href="https://coachjdc.org/about" className="el-btn el-btn-line">
              Read his story
            </a>
          </div>
        </div>
      </section>

      <section id="pillars" className="el-section el-tint">
        <div className="el-shell">
          <h2 className="el-h2">The five pillars</h2>
          <ul className="el-pillar-rows">
            {pillars.map((pillar) => (
              <li key={pillar.name}>
                <h3>{pillar.name}</h3>
                <p>{pillar.body}</p>
                <p className={`el-status${pillar.live ? " is-live" : ""}`}>{pillar.status}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="center" className="el-section">
        <div className="el-shell">
          <p className="el-status">Concept stage</p>
          <h2 className="el-h2">The Transformation Center</h2>
          <p className="el-lead">
            One place to train, learn, play, and do business. These are concept renders, not photos. The final design and
            location can change.
          </p>
          <figure className="el-render-main">
            <Image
              src="/elite-life/office-main.webp"
              alt="Concept render of a large hall with a reception desk, sofas, courts, and a stage"
              width={1448}
              height={1086}
              sizes="(min-width: 1200px) 1120px, 100vw"
            />
          </figure>
          <div className="el-rooms">
            {rooms.map(([file, label]) => (
              <figure key={file}>
                <div>
                  <Image src={`/elite-life/office-${file}.webp`} alt={`Concept render: ${label}`} fill sizes="(min-width: 960px) 20vw, 50vw" />
                </div>
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Closing
        title="Build with us."
        body="We are looking for brands, venues, and business owners who think long term."
        href={`${base}/apply`}
        cta="Start an application"
      />
    </>
  );
}
