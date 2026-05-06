// components/portfolio-nav.tsx
"use client";

import { useEffect, useState } from "react";

type Section = { id: string; label: string };

export function PortfolioNav({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-25% 0px -65% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [sections]);

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
      <nav style={{ display: "flex", flexDirection: "column", gap: "2px", flex: 1 }}>
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            style={{
              display: "block",
              padding: "7px 12px",
              borderRadius: "8px",
              fontSize: "13px",
              fontWeight: 600,
              textDecoration: "none",
              border: "1px solid transparent",
              transition: "all 0.15s",
              color: active === id ? "var(--purple)" : "var(--muted)",
              background: active === id
                ? "color-mix(in srgb, var(--purple) 8%, transparent)"
                : "transparent",
              borderColor: active === id
                ? "color-mix(in srgb, var(--purple) 20%, transparent)"
                : "transparent",
            }}
          >
            {label}
          </a>
        ))}
      </nav>

      <a
        href="/brand/Benedict_CV.pdf"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "block",
          marginTop: "20px",
          padding: "9px 12px",
          borderRadius: "8px",
          fontSize: "11px",
          fontWeight: 700,
          fontFamily: "var(--mono)",
          textAlign: "center",
          textDecoration: "none",
          color: "#000",
          background: "var(--grad)",
          letterSpacing: "0.04em",
        }}
      >
        ↓ Download CV
      </a>
    </div>
  );
}
