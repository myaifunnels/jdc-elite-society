import type { Metadata } from "next";

import { ContactForm } from "@/components/shared/contact-form";
import { applyTopics, partnershipUrl } from "@/data/elite-life";
import { eliteLifeUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Apply",
  description: "Apply as a brand, strategic partner, or collaborator with Elite Life International.",
  alternates: { canonical: `${eliteLifeUrl}/apply` },
};

export default async function ApplyPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  return (
    <div className="el-shell el-apply">
      <div>
        <h1 className="el-h1">Let&apos;s see if we fit.</h1>
        <p className="el-lead">It takes about two minutes. You don&apos;t need a presentation yet.</p>
        <h2>After you apply</h2>
        <ol>
          <li>Our team reviews your details.</li>
          <li>We reply by email or mobile.</li>
          <li>If there is a fit, we set a call and talk about scope.</li>
        </ol>
        <p className="el-note">
          Want to share JDC Elite Society and earn on verified sales?{" "}
          <a href={partnershipUrl}>Join the Partnership Program</a> instead.
        </p>
      </div>
      <ContactForm
        site="elite-life"
        prefix="el"
        topics={applyTopics}
        defaultTopic={type === "brand" ? applyTopics[0] : undefined}
        withCompany
        copy={{
          topicLabel: "What brings you here?",
          messageLabel: "Tell us about your brand or idea",
          messageHint: "What do you offer, and what do you want from a partnership?",
          submit: "Send application",
          doneTitle: "We received your application.",
          doneBody: "Thank you. Our team will review it and reply by email or mobile.",
        }}
      />
    </div>
  );
}
