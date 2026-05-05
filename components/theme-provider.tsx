"use client";

import { useEffect } from "react";

export function ThemeToggle() {
  useEffect(() => {
    const saved = localStorage.getItem("theme") ?? "dark";
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  function setTheme(theme: "dark" | "light") {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        background: "var(--toggle-bg)",
        border: "1px solid var(--border)",
        borderRadius: "8px",
        padding: "3px",
        gap: "0"
      }}
    >
      {(["dark", "light"] as const).map((t) => (
        <button
          key={t}
          onClick={() => setTheme(t)}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            fontSize: "13px",
            padding: "4px 8px",
            borderRadius: "5px",
            lineHeight: 1
          }}
          aria-label={`Switch to ${t} mode`}
        >
          {t === "dark" ? "🌙" : "☀️"}
        </button>
      ))}
    </div>
  );
}

export function NoFlashScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(){var t=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',t);})();`
      }}
    />
  );
}
