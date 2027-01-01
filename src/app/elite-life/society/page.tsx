import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Closing, Intro, Questions } from "@/components/elite-life/parts";
import { SectionNav } from "@/components/shared/section-nav";
import { communityUrl, joinSocietyUrl, memberSignInUrl, pageSections } from "@/data/elite-life";
import { getEliteLifeBase } from "@/lib/elite-life-base";
import { eliteLifeUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "JDC Elite Society",
  description:
    "JDC Elite Society is the community and training home of Elite Life International, founded by Coach JDC for OFWs, employees, and first-time entrepreneurs.",
  alternates: { canonical: `${eliteLifeUrl}/society` },
};

const inside = [
  ["Life & Money Foundations", "Your starting course. It covers mindset, cash flow, and the discipline to keep both."],
  ["The Five Aspects of Life", "Mental, physical, financial, spiritual, and emotional. You learn to take care of all five."],
  ["The Six Non-Negotiables", "Six standards you come back to on the days you don't feel like it."],
  ["Training and replays", "Sessions on life, sales, and leadership, and replays for the days you can't attend live."],
  ["A private community", "People who share their wins, ask honest questions, and notice when you go quiet."],
] as const;

const same = [
  "The JDC Elite Society name and community",
  "Your account, password, and courses",
  "Your referral link and QR code",
  "Your stars, crowns, and commissions",
  "Friday payouts",
];

const questions = [
  ["Is Elite Life replacing JDC Elite Society?", "No. JDC Elite Society keeps its name, its community, and its programs. Elite Life International is the company it now belongs to."],
  ["Do I need a new account?", "No. Sign in the same way you do today, with the same email and password."],
  ["Will my referral link still work?", "Yes. Links and QR codes you already shared still lead to the same page and still count for you."],
  ["Do I have to sell or invite people?", "No. You can be a member only to learn and grow. Promoting is a choice, and we train you first if you want it."],
  ["Where does Coach JDC fit in?", "He is the founder. His coaching, his story, and the Five Aspects Check are at coachjdc.org."],
] as const;

export default async function SocietyPage() {
  const base = await getEliteLifeBase();
  return (
    <>
      <Intro title="Build the person first.">
        <p className="el-lead">
          JDC Elite Society is the community and training home of Elite Life International. Coach JDC founded it for OFWs,
          employees, and first-time entrepreneurs who want better habits, a stronger mindset, and skills they can use.
        </p>
        <div className="el-actions">
          <a href={joinSocietyUrl} className="el-btn el-btn-gold">
            Join JDC Elite Society
          </a>
          <a href={memberSignInUrl} className="el-btn el-btn-line">
            Member sign in
          </a>
        </div>
      </Intro>
      <SectionNav items={pageSections("/society")} shell="el-shell" />

      <section id="inside" className="el-section">
        <div className="el-shell el-split">
          <div>
            <h2 className="el-h2">What you get inside</h2>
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
          <dl className="el-skills">
            {inside.map(([title, body]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="paths" className="el-section el-tint">
        <div className="el-shell">
          <h2 className="el-h2">Grow first. Then choose.</h2>
          <p className="el-lead">You never have to sell to belong here. Some members only want to grow, and that is enough.</p>
          <div className="el-doors">
            <a href="https://coachjdc.org/programs">
              <strong>I want to grow</strong>
              <span>See the coaching programs with Coach JDC</span>
            </a>
            <Link href={`${base}/partners`}>
              <strong>I want to promote</strong>
              <span>Learn to sell well through the JDC Partnership Program</span>
            </Link>
          </div>
          <p className="el-row-link">
            <Link href={`${base}/builders`}>Meet the Elite Builders of JDC Elite Society</Link>
          </p>
        </div>
      </section>

      <section id="members" className="el-section">
        <div className="el-shell el-split">
          <div>
            <h2 className="el-h2">Already a member? You keep everything.</h2>
            <p className="el-lead">
              JDC Elite Society is now part of Elite Life International. The company name above us is new. Your place here is
              not.
            </p>
            <a href={communityUrl} className="el-btn el-btn-line">
              Open the community
            </a>
          </div>
          <div>
            <p className="el-status is-live">What stays the same</p>
            <ul className="el-ticks">
              {same.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Questions items={questions} />

      <Closing
        title="Next year starts with what you do this week."
        body="Join the community, start the first course, and do one thing today."
        href={joinSocietyUrl}
        cta="Join JDC Elite Society"
      />
    </>
  );
}
