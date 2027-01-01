/** The visible Coach JDC programs, in the order people take them. Menu, finder, and program pages all read this list. */

import { eliteLifeHref } from "@/lib/site";

export type ProgramEntry = {
  id: string;
  title: string;
  stage: string;
  /** One line for menus. */
  short: string;
  summary: string;
  /** What someone says when this is the right program for them. */
  says: string;
  href: string;
  cta: string;
  image: string;
  comingSoon?: boolean;
  tracks?: { href: string; label: string }[];
};

export const programList: ProgramEntry[] = [
  {
    id: "jdc-elite-society",
    title: "JDC Elite Society",
    stage: "Start here",
    short: "A private community for better habits and a stronger mindset.",
    summary:
      "A private growth community for OFWs, employees, and aspiring entrepreneurs ready to build better habits, develop their potential, and move forward with purpose. I founded it, and it is now part of Elite Life International.",
    says: "I want better habits and people who push me.",
    href: `${eliteLifeHref}/society`,
    cta: "Explore JDC Elite Society",
    image: "/showcase/thumbs/elite-society.webp",
  },
  {
    id: "jdc-mastermind",
    title: "JDC Mastermind",
    stage: "Build on it",
    short: "Business and leadership lessons in two seasons.",
    summary:
      "Learn practical business principles, develop your mindset, and grow through real-world lessons from my own career.",
    says: "I want to learn business and how to lead.",
    href: "/building",
    cta: "Explore JDC Mastermind",
    image: "/showcase/thumbs/foundation.webp",
    tracks: [
      { href: "/building", label: "Building Season" },
      { href: "/duplication", label: "Duplication Season" },
    ],
  },
  {
    id: "coaching",
    title: "Group and 1-on-1 coaching",
    stage: "Coming soon",
    short: "Guided coaching with me, online or face to face.",
    summary:
      "Guided coaching with me, in a small group or one to one, online or face to face. Tell me you are interested and I will message you when it opens.",
    says: "I want Coach JDC to work with me directly.",
    href: "/contact?topic=coaching",
    cta: "Tell me you're interested",
    image: "/showcase/thumbs/coaching.webp",
    comingSoon: true,
    tracks: [
      { href: "/programs/group-coaching", label: "Group coaching" },
      { href: "/programs/1-on-1-coaching", label: "1-on-1 coaching" },
    ],
  },
];
