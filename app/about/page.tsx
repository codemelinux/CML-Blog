import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "About CodeMeLinux and the purpose behind the tech blog."
};

export default function AboutPage() {
  return (
    <div style={{ display: "grid", gap: "12px", gridTemplateColumns: "0.68fr 0.32fr" }}>
      <section
        className="glass"
        style={{ borderRadius: "16px", padding: "40px 48px" }}
      >
        <h1 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.1, color: "var(--text)", marginBottom: "32px" }}>
          CodeMeLinux is a lab notebook for code, intelligence, and systems.
        </h1>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {[
            "This site publishes technical essays and field notes for engineers who like to understand what is happening underneath the abstraction.",
            "The focus is Linux-first debugging, AI engineering that behaves like a real system, and developer tools that make hard work repeatable.",
            "The public site is built on Next.js with a Sanity-ready authoring workflow, so long-form articles and short discoveries can grow from the same publishing system."
          ].map((text, i) => (
            <p key={i} style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "16px", lineHeight: 1.8, color: "var(--muted)" }}>{text}</p>
          ))}
        </div>
      </section>

      <aside
        className="glass"
        style={{ borderRadius: "16px", padding: "28px", alignSelf: "start" }}
      >
        <p className="eyebrow">Connect</p>
        <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
          {[
            { label: "GitHub", href: siteConfig.socials.github },
            { label: "LinkedIn", href: siteConfig.socials.linkedin },
            { label: "X / Twitter", href: siteConfig.socials.x },
            { label: siteConfig.email, href: `mailto:${siteConfig.email}` }
          ].map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "14px", fontWeight: 500, color: "var(--muted)", textDecoration: "none" }}
            >
              {label}
            </Link>
          ))}
        </div>
      </aside>
    </div>
  );
}
