import type { Metadata } from "next";

import { CoachPage } from "@/components/coach/coach-sections";
import { ContactForm } from "@/components/shared/contact-form";
import { aspects, contactTopics } from "@/data/coach-site";

export const metadata: Metadata = {
  title: "Talk to me",
  description: "Send Coach JDC a message. Tell him where you are now and what you want to change.",
  alternates: { canonical: "/contact" },
};

type ContactPageProps = {
  searchParams: Promise<{ program?: string; focus?: string; topic?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { program, focus, topic } = await searchParams;
  const aspect = aspects.find((item) => item.id === focus);
  const defaultTopic =
    topic === "coaching"
      ? "Group or 1-on-1 coaching"
      : aspect
        ? "Coaching for myself"
        : contactTopics.find((item) => item === program);

  return (
    <CoachPage>
      <div className="container-shell cj-contact">
        <div className="cj-contact-copy">
          <h1 className="cj-h1">Tell me where you are.</h1>
          <p className="cj-lead">
            You don&apos;t need to impress me. Write it like you would say it to a friend.
          </p>
          <h2>What happens next</h2>
          <ol>
            <li>My team and I read your message.</li>
            <li>We reply by email or mobile with an honest next step.</li>
            <li>If a program fits you, we help you start. If it doesn&apos;t, we tell you.</li>
          </ol>
          <h2>Prefer to call or email?</h2>
          <p>
            <a href="tel:+639569448114">+63 956 944 8114</a>
            <br />
            <a href="mailto:team@mail.coachjdc.org">team@mail.coachjdc.org</a>
          </p>
        </div>
        <ContactForm
          site="coach"
          prefix="cj"
          topics={contactTopics}
          defaultTopic={defaultTopic}
          defaultMessage={aspect ? `I took the Five Aspects Check. I want to start with my ${aspect.name.toLowerCase()} life. ` : ""}
          copy={{
            topicLabel: "What do you want to talk about?",
            messageLabel: "Where are you now, and what do you want to change?",
            messageHint: "Two or three sentences is enough.",
            submit: "Send my message",
            doneTitle: "I got your message.",
            doneBody: "Thank you for being honest. My team and I will read it and reply by email or mobile.",
          }}
        />
      </div>
    </CoachPage>
  );
}
