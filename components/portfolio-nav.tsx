// Developer: Benedict O.
"use client";

import { useEffect, useState } from "react";

type Section = { id: string; label: string };

// Renders the About sidebar section links, highlighting whichever section is currently in view
export function PortfolioNav({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  // Side effect: observes each About section and marks it active while it crosses the middle band of the viewport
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
    <nav aria-label="About sections" className="flex flex-col gap-1">
      {sections.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "true" : undefined}
          className={active === id
            ? "rounded-lg bg-ref-ice px-3 py-2 text-sm font-bold text-ref-black transition-colors"
            : "rounded-lg px-3 py-2 text-sm font-medium text-ref-muted transition-colors hover:text-ref-black"}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
