import type { Metadata } from "next";
import Image from "next/image";

import {
  ClosingCta,
  CoachPage,
  EliteLifeLink,
  NonNegotiables,
  PageIntro,
} from "@/components/coach/coach-sections";
import { VideoCard } from "@/components/shared/video-card";

export const metadata: Metadata = {
  title: "About",
  description:
    "Jayson Dela Cruz, known as Coach JDC, has spent almost 18 years in sales and leadership. Read why he now coaches the whole person.",
  alternates: { canonical: "/about" },
};

const chapters = [
  {
    title: "I started in sales.",
    body: "Almost 18 years ago I entered network marketing. I learned how to talk to people, how to hear no, and how to keep showing up.",
  },
  {
    title: "I learned to lead.",
    body: "For about seven years I was the number one leader in my organization. I saw the same thing again and again: skills open the door, but character decides who stays.",
  },
  {
    title: "I changed what I build.",
    body: "I stopped asking how big the team could get. I started asking who people were becoming. That question became JDC Elite Society and the Five Aspects of Life. Today that community is part of Elite Life International.",
  },
  {
    title: "I coach the whole person.",
    body: "Today my wife, Coach Katrina, and I help Filipinos here and abroad grow in mind, body, finances, faith, and emotions. The goal is to build something that outlives us.",
  },
];

export default function AboutPage() {
  return (
    <CoachPage>
      <PageIntro
        title="I coach the person, not the highlight reel."
        image="/coach/couch.webp"
        imageAlt="Coach JDC sitting on a couch, smiling"
        imagePosition="50% 20%"
      >
        <p className="cj-lead">
          I&apos;m Jayson Dela Cruz. Most people call me Coach JDC. I work with Filipinos who already work hard and are ready to
          build a life that lasts after the job ends.
        </p>
      </PageIntro>

      <section className="cj-section cj-chapters">
        <div className="container-shell cj-chapters-grid">
          <h2 className="cj-h2">How I got here</h2>
          <ol>
            {chapters.map((chapter) => (
              <li key={chapter.title}>
                <h3>{chapter.title}</h3>
                <p>{chapter.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cj-section cj-film">
        <div className="container-shell">
          <VideoCard
            src="/coach/message.mp4"
            poster="/coach/film.webp"
            title="Jayson Dela Cruz, the film"
            length="1:23"
            sizes="(min-width: 1200px) 1120px, 100vw"
          />
        </div>
      </section>

      <NonNegotiables />

      <section className="cj-section cj-me">
        <div className="container-shell cj-me-grid">
          <div className="cj-me-photo">
            <Image src="/coach/stage.webp" alt="Coach JDC in a suit at an event" fill sizes="(min-width: 960px) 46vw, 100vw" />
          </div>
          <div>
            <h2 className="cj-h2">I will not do the work for you.</h2>
            <p className="cj-lead">
              I also won&apos;t let you hide from it. I mix mindset work with skills you can use in real life, and I keep asking
              what you did this week.
            </p>
          </div>
        </div>
      </section>

      <ClosingCta />
      <EliteLifeLink />
    </CoachPage>
  );
}
