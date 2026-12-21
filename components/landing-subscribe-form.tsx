// Developer: Benedict O.
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { siteConfig } from "@/lib/site";

// Renders the landing subscribe form: validates the address, then hands off to the visitor's mail app with a pre-filled subscribe message
export function LandingSubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "invalid" | "sent">("idle");

  // Validates the address, then opens the mail app addressed to the site inbox instead of silently doing nothing
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    // Minimal sanity check: one @, a dot in the domain, no spaces
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("invalid");
      return;
    }
    const subject = encodeURIComponent("Subscribe to CodeMeLinux");
    const body = encodeURIComponent(`Please subscribe ${trimmed} to new CodeMeLinux articles.`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <div className="w-full md:w-auto">
      <form action="#" method="get" onSubmit={handleSubmit} noValidate className="flex flex-col gap-2.5 sm:flex-row">
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }}
          placeholder="you@domain.com"
          aria-label="Email address"
          aria-invalid={status === "invalid"}
          className="min-w-[240px] rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-ref-neon focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-full bg-ref-neon px-6 py-2.5 text-sm font-semibold text-ref-black transition-colors hover:bg-ref-neon-hover"
        >
          Subscribe
        </button>
      </form>
      {status === "invalid" && (
        <p role="alert" className="mt-2 font-mono text-xs text-ref-neon">
          That email address doesn&apos;t look right — check it and try again
        </p>
      )}
      {status === "sent" && (
        <p role="status" className="mt-2 font-mono text-xs text-white/70">
          Your mail app should open — send the message to confirm your subscription
        </p>
      )}
    </div>
  );
}
