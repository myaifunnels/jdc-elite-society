import type { Metadata } from "next";
import Link from "next/link";

import { Intro, Questions, Steps } from "@/components/elite-life/parts";
import { disclaimer, pageSections, partnershipUrl } from "@/data/elite-life";
import { SectionNav } from "@/components/shared/section-nav";
import { getEliteLifeBase } from "@/lib/elite-life-base";
import { eliteLifeUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "For partners",
  description: "Learn to sell, represent brands well, and join the JDC Partnership Program of Elite Life International.",
  alternates: { canonical: `${eliteLifeUrl}/partners` },
};

const steps = [
  ["Apply", "Apply to become a JDC Elite Society member and an official JDC Partner."],
  ["Get your link", "You receive your own referral link and QR code."],
  ["Share", "A friend joins JDC Elite Society through your link."],
  ["We verify", "We confirm the payment and approve your commission."],
  ["Get paid", "Approved commissions are released every Friday."],
] as const;

const skills = [
  ["Understand people", "Ask good questions and find out what someone needs before you offer anything."],
  ["Explain value", "Talk about a product clearly and honestly, without pressure."],
  ["Follow up", "Stay in touch in a way that builds trust."],
  ["Lead yourself", "Keep your habits, your attitude, and your word."],
] as const;

const questions = [
  ["Do I need experience in selling?", "No. Training is part of the community. You need the attitude to learn and practice every week."],
  ["Do I need to join first?", "Yes. You apply to become a JDC Elite Society member, so you know the program before you share it."],
  ["How do commissions work today?", "In the JDC Partnership Program, you earn ₱1,000 for each verified ₱2,000 JDC Elite Society sale through your link."],
  ["I am already an Elite Builder. Does anything change?", "No. Your link, QR code, stars, crowns, commissions, and Friday payouts all stay the same."],
  ["When are they paid?", "Sales from Friday 12:00 AM to Thursday 11:59 PM, Manila time, are released together on Friday."],
  ["Can I promote other brands?", "Not yet. Brand listings open with the marketplace, which is still in development."],
] as const;

export default async function PartnersPage() {
  const base = await getEliteLifeBase();
  return (
    <>
      <Intro title="Become someone brands can trust.">
        <p className="el-lead">
          Selling is a service. You find what a person needs, then you help. Learn that skill with us, and represent brands
          you believe in.
        </p>
        <a href={partnershipUrl} className="el-btn el-btn-gold">
          Join the Partnership Program
        </a>
      </Intro>
      <SectionNav items={pageSections("/partners")} shell="el-shell" />

      <section id="skills" className="el-section">
        <div className="el-shell el-split">
          <h2 className="el-h2">Skills first. They stay with you.</h2>
          <dl className="el-skills">
            {skills.map(([title, body]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="program" className="el-section el-tint">
        <div className="el-shell">
          <p className="el-status is-live">Running now</p>
          <h2 className="el-h2">The JDC Partnership Program</h2>
          <p className="el-lead">The first partner program of Elite Life. You share JDC Elite Society, the community you are part of.</p>
          <Steps items={steps} />
          <div className="el-week" data-loop role="img" aria-label="Sales from Friday to Thursday are paid on the next Friday">
            {["Fri", "Sat", "Sun", "Mon", "Tue", "Wed", "Thu"].map((day, index) => (
              <span key={day} style={{ ["--i" as string]: index }}>
                {day}
              </span>
            ))}
            <strong>Friday payout</strong>
          </div>
          <p className="el-note">{disclaimer}</p>
        </div>
      </section>

      <section id="recognition" className="el-section">
        <div className="el-shell el-split">
          <div>
            <h2 className="el-h2">Your work is recognized</h2>
            <p className="el-lead">Each person who joins through you adds a star. Five stars become a crown.</p>
            <Link href={`${base}/builders`} className="el-btn el-btn-line">
              Meet the Elite Builders
            </Link>
          </div>
          <ul className="el-ranks">
            {[
              ["★", "1 person joined"],
              ["♛", "5 people joined"],
              ["♛★", "6 people joined"],
            ].map(([mark, label]) => (
              <li key={label}>
                <span aria-hidden="true">{mark}</span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Questions items={questions} />

      <section className="el-closing">
        <div className="el-shell">
          <h2 className="el-h2">Start with the people you already know.</h2>
          <p className="el-lead">Apply, learn the program, then share it with one person it can help.</p>
          <a href={partnershipUrl} className="el-btn el-btn-gold">
            Join the Partnership Program
          </a>
        </div>
      </section>
    </>
  );
}
