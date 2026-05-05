"use client";

export function NewsletterForm() {
  return (
    <form
      style={{ display: "flex", gap: "8px", flexShrink: 0 }}
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="email"
        placeholder="you@example.com"
        aria-label="Email address"
        style={{
          padding: "10px 16px",
          borderRadius: "8px",
          background: "var(--input-bg)",
          border: "1px solid var(--border)",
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
  );
}
