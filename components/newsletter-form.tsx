// Developer: Benedict O.
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { siteConfig } from "@/lib/site";

// Newsletter signup: there is no mailing-list provider wired up yet, so submitting opens the
// visitor's mail app with a pre-filled message to the site inbox instead of silently doing nothing
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "invalid" | "sent">("idle");

  // Validates the address, then hands off to the mail app with a subscribe message ready to send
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
    <div style={{ flexShrink: 0 }}>
      <form style={{ display: "flex", gap: "8px" }} onSubmit={handleSubmit} noValidate>
        <input
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }}
          placeholder="you@example.com"
          aria-label="Email address"
          aria-invalid={status === "invalid"}
          style={{
            padding: "10px 16px",
            borderRadius: "8px",
            background: "var(--input-bg)",
            border: `1px solid ${status === "invalid" ? "var(--magenta)" : "var(--border)"}`,
            color: "var(--text)",
            fontFamily: "var(--font-sans, system-ui)",
            fontSize: "13px",
            width: "220px",
            outline: "none",
          }}
        />
        <div
          style={{
            padding: "1.5px",
            borderRadius: "9px",
            background: "var(--grad)",
            boxShadow: "0 0 18px color-mix(in srgb, var(--purple) 28%, transparent)",
          }}
        >
          <button
            type="submit"
            style={{
              display: "block",
              padding: "10px 20px",
              borderRadius: "7px",
              background: "var(--bg)",
              fontFamily: "var(--mono)",
              fontSize: "11px",
              fontWeight: 700,
              color: "var(--text)",
              letterSpacing: "0.06em",
              border: "none",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            Subscribe →
          </button>
        </div>
      </form>
      {status === "invalid" && (
        <p role="alert" style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "var(--magenta)", marginTop: "8px" }}>
          That email address doesn&apos;t look right — check it and try again.
        </p>
      )}
      {status === "sent" && (
        <p role="status" style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "var(--cyan)", marginTop: "8px" }}>
          Your mail app should open — send the message to confirm your subscription.
        </p>
      )}
    </div>
  );
}
