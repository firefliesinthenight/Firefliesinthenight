"use client";

import { useState, FormEvent } from "react";
import { usePathname } from "next/navigation";

type Status = "idle" | "sending" | "sent" | "error";

const inputClasses =
  "w-full rounded-full border border-night-600/60 bg-night-800/60 px-4 py-2.5 font-body text-sm text-cream-100 placeholder:text-cream-300/50 focus-visible:border-gold-400";

// "Get new songs by email" — one email field (name optional). Posts to
// /api/subscribe, which saves the sign-up and emails it to Ahmad.
export default function EmailSignup({
  heading = "New songs by email",
  blurb = "One short note when a new song or fireside talk is out. Nothing else.",
  compact = false,
}: {
  heading?: string;
  blurb?: string;
  compact?: boolean;
}) {
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real visitors never fill this hidden field; bots often do.
    if (data.get("company")) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    setErrorMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.get("name"), email: data.get("email"), source: pathname }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || "Something went wrong. Please try again.");
      }
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div className={compact ? "" : "rounded-xl border border-gold-400/30 bg-night-800/40 p-6 sm:p-8"}>
      <p className={`font-display text-cream-100 ${compact ? "text-base" : "text-2xl"}`}>{heading}</p>
      <p className="mt-1 font-body text-sm text-cream-300">{blurb}</p>

      {status === "sent" ? (
        <p className="mt-4 font-body text-sm text-gold-300">Thank you — you&apos;re on the list.</p>
      ) : (
        <form onSubmit={handleSubmit} className="relative mt-4 flex flex-col gap-3 sm:flex-row" noValidate>
          <div className="absolute left-[-9999px]" aria-hidden="true">
            <label htmlFor={`company-${heading}`}>Company</label>
            <input type="text" id={`company-${heading}`} name="company" tabIndex={-1} autoComplete="off" />
          </div>
          {!compact && (
            <input
              name="name"
              type="text"
              aria-label="First name (optional)"
              placeholder="First name (optional)"
              autoComplete="given-name"
              className={`${inputClasses} sm:max-w-[12rem]`}
            />
          )}
          <input
            name="email"
            type="email"
            required
            aria-label="Email address"
            placeholder="Your email"
            autoComplete="email"
            className={inputClasses}
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-gold-400 px-5 py-2.5 text-sm font-semibold text-night-950 transition-colors hover:bg-gold-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "sending" ? "Signing up…" : "Sign me up"}
          </button>
        </form>
      )}
      {status === "error" && (
        <p role="alert" className="mt-2 font-body text-sm text-red-300">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
