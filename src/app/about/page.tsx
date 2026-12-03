import type { Metadata } from "next";
import Image from "next/image";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ClosingCta, HowIWork, NonNegotiables } from "@/components/sections/home-sections";
import { siteContent } from "@/data/site-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Coach Jayson Dela Cruz works with OFWs, employees, and first-time entrepreneurs who need a real plan — not another pep talk.",
};

export default async function AboutPage() {
  return (
    <div className="min-h-screen jx-page">
      <SiteHeader overlay />
      <main>
        <section className="jx-page-hero">
          <Image src="/media/program-mindset.jpg" alt="" fill priority sizes="100vw" className="jx-page-hero-bg" />
          <div className="jx-page-hero-scrim" aria-hidden="true" />
          <div className="container-shell jx-page-hero-inner">
            <p className="jx-kicker">About Coach JDC · {siteContent.mentorEyebrow}</p>
            <h1 className="jx-display">{siteContent.mentorHeading}</h1>
            <p className="jx-lead">{siteContent.mentorBody}</p>
            <ul className="jx-checks">
              {siteContent.mentorPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </section>
        <NonNegotiables />
        <HowIWork />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}
