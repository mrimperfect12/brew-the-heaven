"use client";

import { useState } from "react";

type FormState = "idle" | "sending" | "sent" | "error";

const eventTypes = [
  "Table for two",
  "Group table (4–8)",
  "Birthday or celebration",
  "Private event or meetup",
] as const;

export function ContactForm({ accessKey }: { accessKey: string }) {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (!accessKey) {
      setState("error");
      setMessage(
        "The booking form is not connected yet. Please call or WhatsApp +91 87557 00409 and we will confirm your table right away.",
      );
      return;
    }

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
      } else {
        setState("error");
        setMessage(
          "We could not send the form. Please call or WhatsApp +91 87557 00409 instead.",
        );
      }
    } catch {
      setState("error");
      setMessage(
        "Network error. Please call or WhatsApp +91 87557 00409 and we will book your table directly.",
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-[#FAF6F0]">
            Your name <span className="text-[#D88C5A]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Ananya Sharma"
            className="min-h-[44px] w-full rounded-xl border border-[#C8D1BE]/20 bg-[#141914]/60 px-4 py-3 text-sm text-[#FAF6F0] placeholder:text-[#B8C0B0]/50 focus:border-[#D88C5A]/60 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium text-[#FAF6F0]">
            Phone or WhatsApp <span className="text-[#D88C5A]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            className="min-h-[44px] w-full rounded-xl border border-[#C8D1BE]/20 bg-[#141914]/60 px-4 py-3 text-sm text-[#FAF6F0] placeholder:text-[#B8C0B0]/50 focus:border-[#D88C5A]/60 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#FAF6F0]">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className="min-h-[44px] w-full rounded-xl border border-[#C8D1BE]/20 bg-[#141914]/60 px-4 py-3 text-sm text-[#FAF6F0] placeholder:text-[#B8C0B0]/50 focus:border-[#D88C5A]/60 focus:outline-none"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="date" className="mb-2 block text-sm font-medium text-[#FAF6F0]">
            Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            className="min-h-[44px] w-full rounded-xl border border-[#C8D1BE]/20 bg-[#141914]/60 px-4 py-3 text-sm text-[#FAF6F0] focus:border-[#D88C5A]/60 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="time" className="mb-2 block text-sm font-medium text-[#FAF6F0]">
            Time
          </label>
          <input
            id="time"
            name="time"
            type="time"
            min="11:00"
            max="22:30"
            className="min-h-[44px] w-full rounded-xl border border-[#C8D1BE]/20 bg-[#141914]/60 px-4 py-3 text-sm text-[#FAF6F0] focus:border-[#D88C5A]/60 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="guests" className="mb-2 block text-sm font-medium text-[#FAF6F0]">
            Guests
          </label>
          <select
            id="guests"
            name="guests"
            defaultValue="2"
            className="min-h-[44px] w-full rounded-xl border border-[#C8D1BE]/20 bg-[#141914]/60 px-4 py-3 text-sm text-[#FAF6F0] focus:border-[#D88C5A]/60 focus:outline-none"
          >
            {[1, 2, 3, 4, 5, 6, 8, 10, 12, 20].map((count) => (
              <option key={count} value={count} className="bg-[#141914]">
                {count} {count === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 block text-sm font-medium text-[#FAF6F0]">
          What is the visit for?
        </legend>
        <div className="flex flex-wrap gap-2">
          {eventTypes.map((type, index) => (
            <label
              key={type}
              className="cursor-pointer rounded-full border border-[#C8D1BE]/20 px-4 py-2 text-xs text-[#C8D1BE] transition has-[:checked]:border-[#D88C5A]/60 has-[:checked]:bg-[#D88C5A]/10 has-[:checked]:text-[#D88C5A]"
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
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-[#FAF6F0]">
          Anything we should know?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Birthday cake, high chair, quiet corner for laptop work…"
          className="w-full rounded-xl border border-[#C8D1BE]/20 bg-[#141914]/60 px-4 py-3 text-sm text-[#FAF6F0] placeholder:text-[#B8C0B0]/50 focus:border-[#D88C5A]/60 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={state === "sending"}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
      >
        {state === "sending" ? "Sending request…" : "Request My Table"}
      </button>

      <p aria-live="polite" className="min-h-[1.5rem] text-sm leading-relaxed">
        {state === "sent" ? (
          <span className="text-[#C8D1BE]">{message}</span>
        ) : state === "error" ? (
          <span className="text-[#D88C5A]">{message}</span>
        ) : (
          <span className="text-[#B8C0B0]/70">
            We reply within cafe hours. For same-day bookings, WhatsApp is fastest.
          </span>
        )}
      </p>
    </form>
  );
}
