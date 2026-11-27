"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui";

export default function NewsletterSignup() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setBusy(true);
    setMessage("");
    const form = new FormData(formElement);
    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), website: form.get("website"), consent: form.get("consent") === "on" }),
      });
      const result = await response.json();
      setMessage(response.ok ? result.message : result.error || "We could not complete your signup. Please try again.");
      if (response.ok) formElement.reset();
    } catch {
      setMessage("We could not complete your signup. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="newsletter-title" className="grid gap-5 overflow-hidden rounded-3xl bg-primary px-6 py-7 text-white shadow-xl sm:grid-cols-[1fr_1fr] sm:items-center sm:px-9 sm:py-9">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 font-label-sm text-label-sm uppercase tracking-wide text-primary-fixed"><Icon name="mail" className="text-[16px]" />J4AI updates</span>
        <h2 id="newsletter-title" className="mt-3 font-display-serif text-3xl leading-tight sm:text-4xl">Stay in the loop</h2>
        <p className="mt-2 max-w-lg font-body-sm text-body-sm text-white/85">Get occasional Pad A Girl campaign news, stories from the field, and new impact reports in your inbox.</p>
      </div>
      <form onSubmit={subscribe} className="flex flex-col gap-3">
        <label className="sr-only" htmlFor="newsletter-email">Email address</label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input id="newsletter-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="Your email address" className="min-h-12 min-w-0 flex-1 rounded-xl border border-white/30 bg-white px-4 font-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-secondary-fixed" />
          <button type="submit" disabled={busy} className="btn-secondary !min-h-12 !px-5 disabled:cursor-wait disabled:opacity-70">{busy ? "Joining…" : "Subscribe"}<Icon name="arrow_forward" className="text-[18px]" /></button>
        </div>
        <label className="flex items-start gap-2 font-label-sm text-label-sm text-white/85">
          <input name="consent" type="checkbox" required className="mt-0.5 accent-[#f4b400]" />
          <span>I agree to receive occasional J4AI campaign updates by email. I can ask to be removed from the list at any time.</span>
        </label>
        <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true"><label htmlFor="newsletter-website">Leave this field empty</label><input id="newsletter-website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
        <p aria-live="polite" className="min-h-5 font-label-sm text-label-sm text-white">{message}</p>
      </form>
    </section>
  );
}
