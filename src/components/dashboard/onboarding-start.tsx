"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  Camera,
  ClipboardList,
  Check,
  GraduationCap,
  Handshake,
  MessageCircle,
  PartyPopper,
  PlayCircle,
  UserRoundPen,
  UsersRound,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Steps a member can only finish outside our database (opening the community, saying hi there)
 * are remembered on this device. Server-known steps (photo, profile, webinar, support) arrive
 * already ticked through `done`.
 */
const STORE_KEY = "jdc-start-v1";
const INTRO_KEY = "jdc-start-intro-dismissed";
const EVENT = "jdc-start-change";

function readLocal(): string[] {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function markOnboardingStep(id: string) {
  try {
    const current = readLocal();
    if (!current.includes(id)) {
      window.localStorage.setItem(STORE_KEY, JSON.stringify([...current, id]));
      window.dispatchEvent(new Event(EVENT));
    }
  } catch {
    // Private mode or storage blocked: the step simply stays open.
  }
}

/** Drop on any page whose visit counts as finishing a step (e.g. University). */
export function OnboardingMark({ step }: { step: string }) {
  useEffect(() => {
    markOnboardingStep(step);
  }, [step]);
  return null;
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function useLocalSteps() {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(STORE_KEY) ?? "[]",
    () => "[]",
  );
  try {
    const parsed = JSON.parse(snapshot);
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

const ICONS = {
  questions: ClipboardList,
  photo: Camera,
  profile: UserRoundPen,
  university: GraduationCap,
  introduce: UsersRound,
  webinar: PlayCircle,
  support: MessageCircle,
  partner: Handshake,
} as const;

export type OnboardingStep = {
  id: keyof typeof ICONS;
  title: string;
  why: string;
  href: string;
  cta: string;
  /** Known done from the server (photo saved, profile complete, etc.). */
  done?: boolean;
  /** Clicking the button is enough to count it as done. */
  doneOnClick?: boolean;
};

export function OnboardingChecklist({
  firstName,
  steps,
}: {
  firstName: string;
  steps: OnboardingStep[];
}) {
  const local = useLocalSteps();
  const isDone = (step: OnboardingStep) => Boolean(step.done) || local.includes(step.id);
  const doneCount = steps.filter(isDone).length;
  const total = steps.length;
  const percent = total === 0 ? 100 : Math.round((doneCount / total) * 100);
  const next = steps.find((step) => !isDone(step));
  const allDone = !next;

  const radius = 34;
  const circumference = 2 * Math.PI * radius;

  return (
    <section className="ob-card" aria-labelledby="ob-title">
      <header className="ob-head">
        <div className="ob-ring" role="img" aria-label={`${doneCount} of ${total} steps done`}>
          <svg viewBox="0 0 80 80" aria-hidden>
            <circle cx="40" cy="40" r={radius} className="ob-ring-track" />
            <circle
              cx="40"
              cy="40"
              r={radius}
              className="ob-ring-fill"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - percent / 100)}
            />
          </svg>
          <span>
            {doneCount}
            <small>/{total}</small>
          </span>
        </div>
        <div className="ob-head-copy">
          <p className="ob-kicker">{allDone ? "All set" : "Your first steps"}</p>
          <h2 id="ob-title">
            {allDone ? `You're all set, ${firstName}!` : `Let's get you set up, ${firstName}.`}
          </h2>
          <p>
            {allDone
              ? "You finished every step. Keep showing up in the community and at the live sessions."
              : `${total - doneCount} quick ${total - doneCount === 1 ? "step" : "steps"} left. Each one takes about a minute.`}
          </p>
        </div>
        {next ? (
          <Link
            href={next.href}
            className="ob-next pressable"
            onClick={() => (next.doneOnClick ? markOnboardingStep(next.id) : undefined)}
          >
            Next: {next.cta}
            <ArrowRight size={16} aria-hidden />
          </Link>
        ) : (
          <span className="ob-next is-done" aria-hidden>
            <PartyPopper size={16} />
            Done
          </span>
        )}
      </header>

      <ol className="ob-steps">
        {steps.map((step, index) => {
          const done = isDone(step);
          const Icon = ICONS[step.id];
          const current = next?.id === step.id;
          return (
            <li key={step.id} className={cn("ob-step", done && "is-done", current && "is-current")}>
              <span className="ob-step-mark" aria-hidden>
                {done ? <Check size={16} strokeWidth={3} /> : index + 1}
              </span>
              <span className="ob-step-icon" aria-hidden>
                <Icon size={18} />
              </span>
              <span className="ob-step-copy">
                <strong>{step.title}</strong>
                <em>{step.why}</em>
              </span>
              <Link
                href={step.href}
                className={cn("ob-step-btn pressable", current && "is-primary")}
                onClick={() => (step.doneOnClick ? markOnboardingStep(step.id) : undefined)}
              >
                {done ? "Open" : step.cta}
              </Link>
              <span className="sr-only">{done ? "Done" : "Not done yet"}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

const INTRO_SLIDES = [
  {
    title: "Learn",
    copy: "Courses, Mastermind sessions and replays from Coach Jayson Dela Cruz, all in University.",
    icon: GraduationCap,
  },
  {
    title: "Connect",
    copy: "A private community of builders. Ask questions, share wins, and grow with people who show up.",
    icon: UsersRound,
  },
  {
    title: "Earn",
    copy: "Share JDC Elite Society with people you care about and earn a commission, paid every Friday.",
    icon: Handshake,
  },
];

function subscribeIntro(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

export function OnboardingIntro({ firstName }: { firstName: string }) {
  const dismissed = useSyncExternalStore(
    subscribeIntro,
    () => window.localStorage.getItem(INTRO_KEY) === "1",
    () => true,
  );
  const [closing, setClosing] = useState(false);

  if (dismissed) {
    return null;
  }

  const dismiss = () => {
    setClosing(true);
    window.setTimeout(() => {
      try {
        window.localStorage.setItem(INTRO_KEY, "1");
      } catch {
        // ignore
      }
      window.dispatchEvent(new Event(EVENT));
    }, 220);
  };

  return (
    <section className={cn("ob-intro", closing && "is-closing")} aria-labelledby="ob-intro-title">
      <button type="button" className="ob-intro-close pressable" onClick={dismiss}>
        <X size={16} aria-hidden />
        <span className="sr-only">Hide welcome</span>
      </button>
      <p className="ob-kicker">Welcome to the Elite</p>
      <h2 id="ob-intro-title">
        Hi {firstName}, this is your home in <span>JDC Elite Society.</span>
      </h2>
      <p className="ob-intro-lead">
        JDC Elite Society is part of Elite Life International. Here is what you can do here, in three words.
      </p>
      <div className="ob-intro-grid">
        {INTRO_SLIDES.map((slide, index) => {
          const Icon = slide.icon;
          return (
            <article key={slide.title} className="ob-intro-tile" style={{ animationDelay: `${120 + index * 110}ms` }}>
              <span className="ob-intro-icon" aria-hidden>
                <Icon size={22} />
              </span>
              <h3>{slide.title}</h3>
              <p>{slide.copy}</p>
            </article>
          );
        })}
      </div>
      <button type="button" className="ob-intro-cta pressable" onClick={dismiss}>
        Got it, show my first steps
      </button>
    </section>
  );
}
