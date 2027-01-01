import type { Metadata } from "next";
import Link from "next/link";

import { BuilderNames, Marks, PosterGrid } from "@/components/elite-life/builders";
import { Closing, Intro } from "@/components/elite-life/parts";
import { PosterVideo } from "@/components/elite-life/poster-video";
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

/** `posters` = folder with each builder's own poster, when that month has them. */
const months = [
  { id: "december", name: "December", list: rankBuilders("2026-12"), size: [1080, 1350], posters: true, note: "The year closed with new names on the board." },
  { id: "november", name: "November", list: rankBuilders("2026-11"), size: [1280, 1920], posters: true, note: "The biggest month of the year." },
  { id: "october", name: "October", list: rankBuilders("2026-10"), size: [1080, 1350], posters: false, note: "The first four. They started before anyone else did." },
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
        <div className="el-shell el-feature">
          <PosterVideo
            src="/media/elite-builders/year-2026.mp4"
            poster="/media/elite-builders/year-2026.webp"
            width={1280}
            height={1920}
            label="Elite Builders of the Year 2026"
          />
          <div>
            <h2 className="el-h2">All-time Elite Builders</h2>
            <p className="el-lead">
              {allTime.length} builders welcomed {totalJoined(allTime)} people from October to December 2026.
            </p>
            <BuilderNames builders={allTime} />
          </div>
        </div>
      </section>

      {months.map((month, index) => (
        <section key={month.id} id={month.id} className={`el-section${index % 2 ? "" : " el-tint"}`}>
          <div className={`el-shell el-feature${index % 2 ? "" : " is-flipped"}`}>
            <PosterVideo
              src={`/media/elite-builders/${month.id}-2026.mp4`}
              poster={`/media/elite-builders/${month.id}-2026.webp`}
              width={month.size[0]}
              height={month.size[1]}
              label={`${month.name} 2026 Elite Builders`}
            />
            <div>
              <h2 className="el-h2">{month.name} 2026</h2>
              <p className="el-lead">{month.note}</p>
              <p className="el-month-total">
                {month.list.length} builders, {totalJoined(month.list)} people joined
              </p>
              <BuilderNames builders={month.list} />
            </div>
          </div>
          {month.posters ? (
            <div className="el-shell">
              <PosterGrid builders={month.list} month={month.id} name={`${month.name} 2026`} openHref={index === 0 ? `${base}/partners` : undefined} />
            </div>
          ) : null}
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
