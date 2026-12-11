"use client";

import { useState } from "react";
import Link from "next/link";
import { buttonClass, cn } from "@/lib/utils";
import type { ContactInput } from "@/types/content";

type FormStatus = "idle" | "submitting" | "success" | "error";
type FieldErrors = Partial<Record<keyof ContactInput, string>>;

const fieldBase =
  "w-full rounded-control border bg-ink px-3 py-2.5 text-sm text-platinum placeholder:text-muted/60 transition-colors focus:border-emerald";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    setErrors({});
    setMessage("");

    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      organization: String(data.get("organization") ?? ""),
      enquiryType: String(data.get("enquiryType") ?? "other"),
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "on",
      website: String(data.get("website") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok) {
        setStatus("error");
        setMessage(
          result.error ??
            "Something went wrong. Please try again or email us directly.",
        );
        if (result.fieldErrors) setErrors(result.fieldErrors);
        return;
      }

      setStatus("success");
      setMessage(
        result.message ?? "Thank you — your message has been received.",
      );
      form.reset();
    } catch {
      setStatus("error");
      setMessage(
        "We could not reach the server. Please try again or email us directly.",
      );
    }
  }

  const disabled = status === "submitting";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Name"
          name="name"
          autoComplete="name"
          required
          error={errors.name}
        />
        <Field
          label="Work email"
          name="email"
          type="email"
          autoComplete="email"
          required
          error={errors.email}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Organization"
          name="organization"
          autoComplete="organization"
          hint="Optional"
          error={errors.organization}
        />
        <div>
          <label
            htmlFor="enquiryType"
            className="mb-2 block font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted"
          >
            Enquiry type
          </label>
          <select
            id="enquiryType"
            name="enquiryType"
            defaultValue="collaboration"
            className={cn(fieldBase, "border-steel")}
          >
            <option value="recruitment">Recruitment</option>
            <option value="industrial">Industrial project</option>
            <option value="research">Research collaboration</option>
            <option value="collaboration">Join the collective</option>
            <option value="other">Something else</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder="Tell us what you are working on and what you need."
          className={cn(
            fieldBase,
            errors.message ? "border-red-400/70" : "border-steel",
          )}
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-xs text-red-300">
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot for basic bot filtering; hidden from users and assistive tech. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-muted">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 h-4 w-4 rounded-[0.2rem] border-steel bg-ink accent-emerald"
          />
          <span>
            I agree that my details may be used to respond to this enquiry, as
            described in the <Link href="/privacy" className="text-emerald underline underline-offset-4">privacy notice</Link>.
          </span>
        </label>
        {errors.consent ? (
          <p id="consent-error" className="mt-2 text-xs text-red-300">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={disabled}
          className={cn(buttonClass("primary"), disabled && "opacity-60")}
        >
          {disabled ? "Sending…" : "Send message"}
        </button>
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">
          Or email hello@animephiliac.com
        </p>
      </div>

      {status !== "idle" && status !== "submitting" ? (
        <div
          role="status"
          aria-live="polite"
          className={cn(
            "rounded-control border px-4 py-3 text-sm",
            status === "success"
              ? "border-emerald/40 bg-emerald/10 text-emerald"
              : "border-red-400/40 bg-red-400/10 text-red-200",
          )}
        >
          {message}
        </div>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required,
  hint,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  hint?: string;
  error?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted"
      >
        {label}
        {hint ? (
          <span className="ml-2 normal-case tracking-normal text-muted/60">
            ({hint})
          </span>
        ) : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(fieldBase, error ? "border-red-400/70" : "border-steel")}
      />
      {error ? (
        <p id={`${name}-error`} className="mt-2 text-xs text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}
