// Developer: Benedict O.
"use client";

import { useEffect, useRef, useState } from "react";

// Copies the current page URL to the clipboard and briefly confirms it, falling back to the native share sheet where available
export function ShareButton({ label = "Share" }: { label?: string }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clears the "Copied" confirmation timer on unmount so it cannot set state on a gone component
  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  // Shares via the native sheet on supported devices, otherwise copies the link
  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url });
        return;
      } catch {
        // User dismissed the sheet or it failed — fall through to copying the link
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard permission denied; leave the button unchanged rather than erroring visibly
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={label}
      style={{
        fontFamily: "var(--mono)", fontSize: "11px", color: copied ? "var(--cyan)" : "var(--sub)",
        background: "none", border: "none", cursor: "pointer", padding: 0
      }}
    >
      {copied ? "✓ Copied" : "⎋ Share"}
    </button>
  );
}
