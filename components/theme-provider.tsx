"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [currentTheme, setCurrentTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = (localStorage.getItem("theme") ?? "dark") as "dark" | "light";
    setCurrentTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  function setTheme(theme: "dark" | "light") {
    setCurrentTheme(theme);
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
          aria-pressed={t === currentTheme}
          aria-label={`Switch to ${t} mode`}
          style={{
            background: t === currentTheme ? "var(--bg2)" : "transparent",
            color: t === currentTheme ? "var(--text)" : "var(--sub)",
            border: "none",
            cursor: "pointer",
            fontSize: "13px",
            padding: "4px 8px",
            borderRadius: "5px",
            lineHeight: 1,
            transition: "background 0.15s"
          }}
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
