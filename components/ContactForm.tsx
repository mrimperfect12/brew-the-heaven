"use client";

import { useState } from "react";

type FormState = "idle" | "sending" | "sent" | "error";

type FieldErrors = {
  name?: string;
  phone?: string;
  email?: string;
  date?: string;
};

const eventTypes = [
  "Table for two",
  "Group table (4–8)",
  "Birthday or celebration",
  "Private event or meetup",
] as const;

const PHONE_LABEL = "+91 87557 00409";

export function ContactForm({ accessKey }: { accessKey: string }) {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  function validate(form: HTMLFormElement): FieldErrors {
    const data = new FormData(form);
    const next: FieldErrors = {};
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").replace(/[^\d]/g, "");
    const email = String(data.get("email") ?? "").trim();
    const date = String(data.get("date") ?? "");

    if (name.length < 2) next.name = "Please type your name.";
    if (phone.length < 10) next.phone = "Enter a phone number with at least 10 digits.";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      next.email = "Check the email address.";
    if (date) {
      const chosen = new Date(`${date}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) next.date = "Choose today or a later date.";
    }

    return next;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const found = validate(form);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setState("idle");
      setMessage("Please check the highlighted fields.");
      return;
    }

    if (!accessKey) {
      setState("error");
      setMessage(
        `The booking form is not connected yet. Please call or WhatsApp ${PHONE_LABEL} and we will confirm your table right away.`,
      );
      return;
    }

    const data = new FormData(form);
    data.append("access_key", accessKey);
    data.append("subject", "Table booking request — Brew The Heaven website");
    data.append("from_name", "Brew The Heaven Website");

    setState("sending");
    setMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = (await response.json()) as { success?: boolean };

      if (response.ok && result.success) {
        setState("sent");
        setMessage(
          "Thank you. Your request reached our Ashiyana team. We reply on WhatsApp within cafe hours, 11 AM to 11 PM.",
        );
        form.reset();
        setErrors({});
      } else {
        setState("error");
        setMessage(
          `We could not send the form. Please call or WhatsApp ${PHONE_LABEL} instead.`,
        );
      }
    } catch {
      setState("error");
      setMessage(
        `Network error. Please call or WhatsApp ${PHONE_LABEL} and we will book your table directly.`,
      );
    }
  }

  const errorText = (key: keyof FieldErrors) =>
    errors[key] ? (
      <span id={`${key}-error`} className="mt-1.5 block text-xs text-burgundy">
        {errors[key]}
      </span>
    ) : null;

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
            Your name <span className="text-burgundy">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Ananya Sharma"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="field"
          />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
            Phone or WhatsApp <span className="text-burgundy">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className="field"
          />
          {errorText("phone")}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="field"
        />
        {errorText("email")}
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="date" className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
            Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "date-error" : undefined}
            className="field"
          />
          {errorText("date")}
        </div>
        <div>
          <label htmlFor="time" className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
            Time
          </label>
          <input
            id="time"
            name="time"
            type="time"
            min="11:00"
            max="22:30"
            className="field"
          />
        </div>
        <div>
          <label htmlFor="guests" className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
            Guests
          </label>
          <select id="guests" name="guests" defaultValue="2" className="field">
            {[1, 2, 3, 4, 5, 6, 8, 10, 12, 20].map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
          What is the visit for?
        </legend>
        <div className="flex flex-wrap gap-2">
          {eventTypes.map((type, index) => (
            <label
              key={type}
              className="cursor-pointer rounded-full border border-espresso/15 bg-white/50 px-4 py-2 text-[11px] font-medium text-espresso/70 transition has-[:checked]:border-burgundy/40 has-[:checked]:bg-burgundy/10 has-[:checked]:text-burgundy"
            >
              <input
                type="radio"
                name="occasion"
                value={type}
                defaultChecked={index === 0}
                className="sr-only"
              />
              {type}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="message" className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
          Anything we should know?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Birthday cake, high chair, quiet corner for laptop work…"
          className="field"
        />
      </div>

      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <button
        type="submit"
        disabled={state === "sending"}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
      >
        {state === "sending" ? "Sending request…" : "Request My Table"}
      </button>

      <p aria-live="polite" className="min-h-[1.5rem] text-sm leading-relaxed">
        {state === "sent" ? (
          <span className="text-sage">{message}</span>
        ) : state === "error" ? (
          <span className="text-burgundy">{message}</span>
        ) : (
          <span className="text-muted/80">{message || "We reply within cafe hours. For same-day bookings, WhatsApp is fastest."}</span>
        )}
      </p>
    </form>
  );
}
