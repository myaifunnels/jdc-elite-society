import type { Metadata } from "next";
import Link from "next/link";

import { BuilderGrid, Marks, Podium } from "@/components/elite-life/builders";
import { Closing, Intro } from "@/components/elite-life/parts";
import { SectionNav } from "@/components/shared/section-nav";
import { buildersUpdated, rankBuilders, totalJoined } from "@/data/elite-builders";
import { pageSections } from "@/data/elite-life";
import { getEliteLifeBase } from "@/lib/elite-life-base";
import { eliteLifeUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Elite Builders",
  description: "Meet the Elite Builders of JDC Elite Society: October, November, December, and all time.",
  alternates: { canonical: `${eliteLifeUrl}/builders` },
};

const allTime = rankBuilders();
const level = (stars: number) => allTime.slice(3).filter((builder) => builder.count === stars);

/** `leaders` = how many cards sit beside the month's name. The rest line up below. */
const months = [
  { id: "december", name: "December", list: rankBuilders("2026-12"), leaders: 2, columns: 6, note: "The year closed with new names on the board." },
  { id: "november", name: "November", list: rankBuilders("2026-11"), leaders: 3, columns: 7, note: "The biggest month of the year." },
  { id: "october", name: "October", list: rankBuilders("2026-10"), leaders: 4, columns: 4, note: "The first four. They started before anyone else did." },
];

export default async function BuildersPage() {
  const base = await getEliteLifeBase();
  return (
    <>
      <Intro title="Meet the Elite Builders.">
        <p className="el-lead">
          They are members of JDC Elite Society who invited someone they care about, and that person said yes. This page is
          our way of saying salamat.
        </p>
        <ul className="el-legend">
          <li>
            <Marks count={1} /> 1 person joined
          </li>
          <li>
            <Marks count={5} /> 5 people joined
          </li>
        </ul>
      </Intro>
      <SectionNav items={pageSections("/builders")} shell="el-shell" />

      <section id="all-time" className="el-section el-stage">
        <div className="el-shell">
          <h2 className="el-h2">All-time Elite Builders</h2>
          <p className="el-lead">
            {allTime.length} builders welcomed {totalJoined(allTime)} people from October to December 2026.
          </p>
          <Podium builders={allTime} />

          <h3 className="el-level">Three stars</h3>
          <BuilderGrid builders={level(3)} columns={3} />
          <h3 className="el-level">Two stars</h3>
          <BuilderGrid builders={level(2)} columns={5} />
          <h3 className="el-level">Rising Elites</h3>
          <BuilderGrid builders={level(1)} columns={6}>
            <li className="el-builder is-open">
              <Link href={`${base}/partners`}>
                <strong>Your name could be here</strong>
                <span>See how to start</span>
              </Link>
            </li>
          </BuilderGrid>
        </div>
      </section>

      {months.map((month, index) => (
        <section key={month.id} id={month.id} className={`el-section${index % 2 ? "" : " el-tint"}`}>
          <div className="el-shell">
            <div className="el-month" data-leaders={month.leaders}>
              <div>
                <h2 className="el-h2">{month.name} 2026</h2>
                <p className="el-lead">{month.note}</p>
                <p className="el-month-total">
                  {month.list.length} builders, {totalJoined(month.list)} people joined
                </p>
              </div>
              <BuilderGrid builders={month.list.slice(0, month.leaders)} columns={month.leaders} />
            </div>
            {month.list.length > month.leaders ? (
              <BuilderGrid builders={month.list.slice(month.leaders)} columns={month.columns} />
            ) : null}
          </div>
        </section>
      ))}

      <div className="el-shell">
        <p className="el-note el-builders-note">
          Updated {buildersUpdated}. Stars count the people who signed up through a builder, including payments we are still
          verifying. They are a thank-you, and they do not show income.
        </p>
      </div>

      <Closing
        title="A new year, a new board."
        body="Learn the program first. Then share it with one person it can help."
        href={`${base}/partners`}
        cta="See how to start"
      />
    </>
  );
}
