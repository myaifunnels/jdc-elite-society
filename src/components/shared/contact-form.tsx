"use client";

import { useEffect, useId, useRef, useState } from "react";

import { contactSchema, type ContactInput } from "@/lib/validations";

type Field = "name" | "email" | "phone" | "topic" | "company" | "website" | "message";
type Errors = Partial<Record<Field, string>>;

export type ContactFormCopy = {
  topicLabel: string;
  messageLabel: string;
  messageHint: string;
  submit: string;
  doneTitle: string;
  doneBody: string;
};

const order: Field[] = ["topic", "name", "email", "phone", "company", "website", "message"];

/** One-column form shared by both sites. `prefix` picks the site's styles (`cj` or `el`). */
export function ContactForm({
  site,
  prefix,
  topics,
  defaultTopic,
  defaultMessage = "",
  withCompany = false,
  copy,
}: {
  site: ContactInput["site"];
  prefix: "cj" | "el";
  topics: string[];
  defaultTopic?: string;
  defaultMessage?: string;
  withCompany?: boolean;
  copy: ContactFormCopy;
}) {
  const id = useId();
  const doneRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  useEffect(() => {
    if (state === "done") doneRef.current?.focus();
  }, [state]);

  function read(form: HTMLFormElement) {
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "");
    return {
      site,
      name: text("name"),
      email: text("email").trim(),
      phone: text("phone"),
      topic: text("topic"),
      company: text("company"),
      website: text("website"),
      message: text("message"),
      fax: text("fax"),
    };
  }

  function check(values: ContactInput): Errors {
    const result = contactSchema.safeParse(values);
    if (result.success) return {};
    const fields = result.error.flatten().fieldErrors as Partial<Record<Field, string[]>>;
    return Object.fromEntries(Object.entries(fields).map(([key, list]) => [key, list?.[0] ?? ""])) as Errors;
  }

  function onBlur(event: React.FocusEvent<HTMLFormElement>) {
    const field = order.find((name) => name === (event.target as unknown as HTMLInputElement).name);
    if (!field) return;
    // Only speak up once something was typed, so tabbing through the form is not noisy.
    const values = read(event.currentTarget);
    if (!values[field].trim()) return;
    setErrors((current) => ({ ...current, [field]: check(values)[field] }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = read(form);
    const found = check(values);
    setErrors(found);
    setServerError("");
    const first = order.find((field) => found[field]);
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error ?? "");
      }
      setState("done");
    } catch (error) {
      const known = error instanceof Error && error.message && !/fetch/i.test(error.message) ? error.message : "";
      setServerError(known || "Your message did not go through. Check your connection and send it again.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className={`${prefix}-form ${prefix}-form-done`}>
        <h2>{copy.doneTitle}</h2>
        <p>{copy.doneBody}</p>
      </div>
    );
  }

  function field(
    name: Field,
    label: string,
    render: (props: {
      id: string;
      name: Field;
      "aria-invalid": boolean;
      "aria-describedby": string | undefined;
    }) => React.ReactNode,
    hint?: string,
    optional = false,
  ) {
    const error = errors[name];
    const describedBy = [hint ? `${id}-${name}-hint` : "", error ? `${id}-${name}-error` : ""].filter(Boolean).join(" ");
    return (
      <div className={`${prefix}-field${error ? " has-error" : ""}`}>
        <label htmlFor={`${id}-${name}`}>
          {label}
          {optional ? <span> (optional)</span> : null}
        </label>
        {hint ? (
          <p id={`${id}-${name}-hint`} className={`${prefix}-hint`}>
            {hint}
          </p>
        ) : null}
        {render({
          id: `${id}-${name}`,
          name,
          "aria-invalid": Boolean(error),
          "aria-describedby": describedBy || undefined,
        })}
        {error ? (
          <p id={`${id}-${name}-error`} className={`${prefix}-error`}>
            {error}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} onBlur={onBlur} noValidate className={`${prefix}-form`}>
      {field("topic", copy.topicLabel, (props) => (
        <select {...props} defaultValue={defaultTopic && topics.includes(defaultTopic) ? defaultTopic : ""}>
          <option value="" disabled>
            Choose one
          </option>
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      ))}
      {field("name", "Your name", (props) => (
        <input {...props} type="text" autoComplete="name" />
      ))}
      {field("email", "Email", (props) => (
        <input {...props} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} />
      ))}
      {field(
        "phone",
        "Mobile number",
        (props) => (
          <input {...props} type="tel" inputMode="tel" autoComplete="tel" />
        ),
        "Include the country code if you are outside the Philippines.",
      )}
      {withCompany
        ? field("company", "Brand or company name", (props) => (
            <input {...props} type="text" autoComplete="organization" />
          ), undefined, true)
        : null}
      {withCompany
        ? field("website", "Website or social page", (props) => (
            <input {...props} type="text" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} />
          ), undefined, true)
        : null}
      {field(
        "message",
        copy.messageLabel,
        (props) => (
          <textarea {...props} rows={5} defaultValue={defaultMessage} />
        ),
        copy.messageHint,
      )}
      <div className={`${prefix}-fax`} aria-hidden="true">
        <label htmlFor={`${id}-fax`}>Leave this empty</label>
        <input id={`${id}-fax`} name="fax" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {serverError ? (
        <p role="alert" className={`${prefix}-error`}>
          {serverError}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={state === "sending"}
        className={`${prefix}-btn ${prefix}-btn-primary`}
        // Keep focus in the field until the click lands: a blur here can add or remove an error line and move the button.
        onMouseDown={(event) => event.preventDefault()}
      >
        {state === "sending" ? "Sending…" : copy.submit}
      </button>
      <p className={`${prefix}-hint`}>
        Your details are only used to reply to you.{" "}
        <a href="https://coachjdc.org/privacy">Privacy policy</a>
      </p>
    </form>
  );
}
