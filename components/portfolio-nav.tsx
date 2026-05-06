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
    <div style={{ display: "flex", flexDirection: "column", flex: 1, fontFamily: "var(--font-sans, system-ui, sans-serif)" }}>
      <nav style={{ display: "flex", flexDirection: "column", gap: "2px", flex: 1 }}>
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            style={{
              display: "block",
              padding: "7px 10px",
              borderRadius: "6px",
              fontSize: "11px",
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

    </div>
  );
}
