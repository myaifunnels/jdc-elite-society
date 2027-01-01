import type { Metadata } from "next";
import Link from "next/link";

import { Closing, Intro, Questions, Steps } from "@/components/elite-life/parts";
import { inclusions, pageSections } from "@/data/elite-life";
import { SectionNav } from "@/components/shared/section-nav";
import { getEliteLifeBase } from "@/lib/elite-life-base";
import { eliteLifeUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "For brands",
  description: "Partner with Elite Life International for a trained sales community, media content, sales training, and events.",
  alternates: { canonical: `${eliteLifeUrl}/brands` },
};

const steps = [
  ["Apply", "Tell us about your brand, your product, and what you want to achieve."],
  ["We check", "We review your business papers, product permits, and ability to deliver."],
  ["We agree", "We set the scope and terms together in a written agreement."],
  ["We prepare", "We train partners on your product and create the content they will use."],
  ["We launch", "Partners start promoting, and you see the results with us."],
] as const;

const market = [
  ["Checked", "We verify the brand before it can list anything."],
  ["Chosen", "A trained partner picks products that fit their audience."],
  ["Promoted", "The partner shares the product with their own link."],
  ["Delivered", "The buyer pays JDC first. The brand ships the order."],
  ["Paid", "After the 7-day return window, everyone is paid on Friday."],
] as const;

const questions = [
  ["What does a partnership cost?", "It depends on the scope. We discuss it after we review your application, and everything is written in an agreement before you pay."],
  ["Which products do you accept?", "Real products and services with complete papers. Food, health, and beauty products need their FDA registration first."],
  ["Is the marketplace open now?", "Not yet. It is in development. Brands that partner with us today work with our community, media, training, and events."],
  ["Can a small brand apply?", "Yes. What matters is a good product, honest claims, and a team that can deliver orders on time."],
] as const;

export default async function BrandsPage() {
  const base = await getEliteLifeBase();
  return (
    <>
      <Intro title="Put trained people behind your brand.">
        <p className="el-lead">
          Ads stop when the budget stops. People who understand your product keep talking about it. We train those people and
          connect them to you.
        </p>
        <Link href={`${base}/apply?type=brand`} className="el-btn el-btn-gold">
          Apply as a brand
        </Link>
      </Intro>
      <SectionNav items={pageSections("/brands")} shell="el-shell" />

      <section id="included" className="el-section">
        <div className="el-shell">
          <h2 className="el-h2">Included in a one‑year partnership</h2>
          <ul className="el-included">
            {inclusions.map(([title, body]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="steps" className="el-section el-tint">
        <div className="el-shell">
          <h2 className="el-h2">From application to launch</h2>
          <Steps items={steps} />
        </div>
      </section>

      <section id="requirements" className="el-section">
        <div className="el-shell el-split">
          <h2 className="el-h2">What we ask from you</h2>
          <ul className="el-ticks">
            <li>A registered business</li>
            <li>Permits for what you sell</li>
            <li>A product you can deliver on time</li>
            <li>Claims you can prove</li>
            <li>Photos, videos, and product facts</li>
          </ul>
        </div>
      </section>

      <section id="marketplace" className="el-section el-tint">
        <div className="el-shell">
          <p className="el-status">In development</p>
          <h2 className="el-h2">Next: a marketplace for checked brands</h2>
          <p className="el-lead">This is how we plan to run it. Details can still change before it opens.</p>
          <Steps items={market} />
        </div>
      </section>

      <Questions items={questions} />
      <Closing
        title="Show us your brand."
        body="Send a few details. If it looks like a fit, we set a call to talk about scope."
        href={`${base}/apply?type=brand`}
        cta="Apply as a brand"
      />
    </>
  );
}
