"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { ArrowLeft, ArrowRight, Check, PartyPopper } from "lucide-react";

import { submitOnboardingAnswers } from "@/app/dashboard/start/actions";
import { ONBOARDING_QUESTIONS, answerLabel, type OnboardingAnswers } from "@/lib/onboarding-questions";
import { cn } from "@/lib/utils";

export function OnboardingQuiz({
  firstName,
  initial,
  saved,
}: {
  firstName: string;
  initial?: OnboardingAnswers | null;
  /** Already answered: show a compact summary with an "Edit answers" button. */
  saved: boolean;
}) {
  const router = useRouter();
  const [editing, setEditing] = useState(!saved);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<OnboardingAnswers>(initial ?? {});
  const [error, setError] = useState("");
  const [justSaved, setJustSaved] = useState(false);
  const [pending, startTransition] = useTransition();

  const total = ONBOARDING_QUESTIONS.length;
  const question = ONBOARDING_QUESTIONS[index];
  const value = answers[question.id] ?? "";
  const canContinue = question.optional || Boolean(value.trim());
  const last = index === total - 1;

  const choose = (id: string) => {
    setAnswers((current) => ({ ...current, [question.id]: id }));
    setError("");
    if (!last) {
      window.setTimeout(() => setIndex((current) => Math.min(current + 1, total - 1)), 220);
    }
  };

  const submit = () => {
    startTransition(async () => {
      const result = await submitOnboardingAnswers(answers);
      if (!result.ok) {
        setError(result.message ?? "Something went wrong.");
        return;
      }
      setJustSaved(true);
      setEditing(false);
      router.refresh();
    });
  };

  if (!editing) {
    return (
      <section className="oq-card is-summary" aria-labelledby="oq-summary-title">
        <div className="oq-summary-head">
          <span className="oq-summary-icon" aria-hidden>
            {justSaved ? <PartyPopper size={20} /> : <Check size={20} strokeWidth={3} />}
          </span>
          <div>
            <p className="ob-kicker">About you</p>
            <h2 id="oq-summary-title">
              {justSaved ? `Thanks, ${firstName}! Your coach can see this now.` : "Your answers"}
            </h2>
          </div>
          <button
            type="button"
            className="ob-step-btn pressable"
            onClick={() => {
              setIndex(0);
              setEditing(true);
            }}
          >
            Edit answers
          </button>
        </div>
        <dl className="oq-summary">
          {ONBOARDING_QUESTIONS.filter((item) => answers[item.id]).map((item) => (
            <div key={item.id}>
              <dt>{item.title}</dt>
              <dd>{answerLabel(item.id, answers[item.id])}</dd>
            </div>
          ))}
        </dl>
      </section>
    );
  }

  return (
    <section className="oq-card" aria-labelledby="oq-title">
      <header className="oq-head">
        <p className="ob-kicker">
          About you · {index + 1} of {total}
        </p>
        <div className="oq-dots" aria-hidden>
          {ONBOARDING_QUESTIONS.map((item, dot) => (
            <span
              key={item.id}
              className={cn(dot < index && "is-done", dot === index && "is-current", answers[item.id] && "is-answered")}
            />
          ))}
        </div>
      </header>

      <div key={question.id} className="oq-body">
        <h2 id="oq-title">{question.title}</h2>
        {question.hint ? <p className="oq-hint">{question.hint}</p> : null}

        {question.kind === "single" ? (
          <div className="oq-options" role="radiogroup" aria-labelledby="oq-title">
            {question.options?.map((option) => {
              const selected = value === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={cn("oq-option pressable", selected && "is-selected")}
                  onClick={() => choose(option.id)}
                >
                  {option.emoji ? (
                    <span className="oq-emoji" aria-hidden>
                      {option.emoji}
                    </span>
                  ) : null}
                  <span>{option.label}</span>
                  {selected ? <Check size={16} strokeWidth={3} className="oq-check" aria-hidden /> : null}
                </button>
              );
            })}
          </div>
        ) : (
          <textarea
            className="oq-text"
            rows={3}
            maxLength={280}
            placeholder="Example: Get my first 3 directs and finish ESBI."
            value={value}
            onChange={(event) => setAnswers((current) => ({ ...current, [question.id]: event.target.value }))}
          />
        )}
      </div>

      {error ? (
        <p className="oq-error" role="alert">
          {error}
        </p>
      ) : null}

      <footer className="oq-foot">
        <button
          type="button"
          className="ob-step-btn pressable"
          onClick={() => setIndex((current) => Math.max(0, current - 1))}
          disabled={index === 0}
        >
          <ArrowLeft size={15} aria-hidden />
          Back
        </button>
        {last ? (
          <button type="button" className="ob-next pressable" onClick={submit} disabled={pending}>
            {pending ? "Saving…" : value.trim() ? "Finish" : "Skip and finish"}
            <Check size={16} aria-hidden />
          </button>
        ) : (
          <button
            type="button"
            className="ob-next pressable"
            onClick={() => setIndex((current) => current + 1)}
            disabled={!canContinue}
          >
            Next
            <ArrowRight size={16} aria-hidden />
          </button>
        )}
      </footer>
    </section>
  );
}
