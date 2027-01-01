"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { AspectWheel } from "@/components/coach/aspect-wheel";
import { answers, aspects, type AspectId } from "@/data/coach-site";

// One question per aspect, then the second round, so the person thinks about the whole life each time.
const questions = [0, 1].flatMap((round) => aspects.map((aspect) => ({ aspect, text: aspect.questions[round] })));

export function LifeCheck() {
  const [step, setStep] = useState(0);
  const [given, setGiven] = useState<(number | undefined)[]>(() => questions.map(() => undefined));
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [step]);

  function go(next: number) {
    moved.current = true;
    setStep(next);
  }

  function restart() {
    setGiven(questions.map(() => undefined));
    go(0);
  }

  const done = step >= questions.length;

  if (!done) {
    const question = questions[step];
    const value = given[step];
    return (
      <section className="cj-check" aria-label="Five Aspects check">
        <div className="cj-check-top">
          <p>
            Question {step + 1} of {questions.length}
          </p>
          <p>{question.aspect.name}</p>
        </div>
        <div className="cj-check-bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${(step + 1) / questions.length})` }} />
        </div>
        <h2 ref={headingRef} tabIndex={-1} id="cj-question">
          {question.text}
        </h2>
        <div role="radiogroup" aria-labelledby="cj-question" className="cj-options" key={step}>
          {answers.map((answer) => (
            <label key={answer.value}>
              <input
                type="radio"
                name={`q${step}`}
                value={answer.value}
                checked={value === answer.value}
                onChange={() => setGiven((current) => current.map((item, i) => (i === step ? answer.value : item)))}
              />
              <span>{answer.label}</span>
            </label>
          ))}
        </div>
        <div className="cj-check-nav">
          <button type="button" className="cj-btn cj-btn-ghost" disabled={step === 0} onClick={() => go(step - 1)}>
            Back
          </button>
          <button type="button" className="cj-btn cj-btn-primary" disabled={!value} onClick={() => go(step + 1)}>
            {step === questions.length - 1 ? "See my result" : "Next"}
          </button>
        </div>
      </section>
    );
  }

  const count = aspects.length;
  const points = Object.fromEntries(
    aspects.map((aspect, i) => [aspect.id, (given[i] ?? 1) + (given[i + count] ?? 1)]),
  ) as Record<AspectId, number>;
  // Two answers of 1 to 4 each: 2 is empty, 8 is full.
  const scores = Object.fromEntries(aspects.map((a) => [a.id, (points[a.id] - 2) / 6])) as Record<AspectId, number>;
  const ranked = [...aspects].sort((a, b) => points[a.id] - points[b.id]);
  const focus = ranked[0];
  const strongest = ranked[ranked.length - 1];
  const level = points[focus.id] === points[strongest.id];

  return (
    <section className="cj-result" aria-labelledby="cj-result-title">
      <div className="cj-result-wheel">
        <AspectWheel
          scores={scores}
          focus={focus.id}
          label={aspects.map((a) => `${a.name} ${points[a.id]} out of 8`).join(", ")}
        />
        <dl className="cj-result-scores">
          {aspects.map((a) => (
            <div key={a.id}>
              <dt>{a.name}</dt>
              <dd>{points[a.id]} / 8</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h2 ref={headingRef} tabIndex={-1} id="cj-result-title" className="cj-h2">
          Start with your {focus.name.toLowerCase()} life.
        </h2>
        <p className="cj-lead">
          {level
            ? "Your five aspects are level right now. Pick one and raise it first. I would begin here."
            : `This is the lowest part of your wheel today. Your ${strongest.name.toLowerCase()} side is your strongest, so use it to carry this one.`}
        </p>
        <div className="cj-result-step">
          <h3>Your step for this week</h3>
          <p>{focus.nextStep}</p>
        </div>
        <div className="cj-actions">
          <Link href={`/contact?focus=${focus.id}`} className="cj-btn cj-btn-primary">
            Talk to me about this
          </Link>
          <Link href="/programs" className="cj-btn cj-btn-ghost">
            See the programs
          </Link>
        </div>
        <p className="cj-note">
          This is a reflection tool, not medical or financial advice. Your answers stay on this screen. I don&apos;t
          save them.{" "}
          <button type="button" onClick={restart}>
            Start again
          </button>
        </p>
      </div>
    </section>
  );
}
