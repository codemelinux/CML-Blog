# Portfolio About Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the static `/about` page with a full portfolio (Hero, Skills, Projects, Education, Recent Writing, Contact) using the existing blog design system.

**Architecture:** Two-column layout — 200px sticky sidebar with `PortfolioNav` (client component, IntersectionObserver-based active tracking) on the left, scrollable content sections on the right. The page is a server component that calls `getLatestPosts(3)` for the Writing section. All styling uses existing CSS tokens and classes (`.glass`, `.tag-*`, `.eyebrow`, `.fade-up`, `var(--grad)`) — no new CSS files.

**Tech Stack:** Next.js 16 App Router, TypeScript, existing CSS design system (`globals.css`), `getLatestPosts` from `lib/content.ts`.

---

## File Map

| File | Action | Responsibility |
|---|---|---|
| `components/portfolio-nav.tsx` | **Create** | Sticky sidebar nav — IntersectionObserver active-section tracking + CV download button |
| `app/about/page.tsx` | **Rewrite** | Portfolio page — two-column shell + all six content sections |

---

### Task 1: Create `PortfolioNav` client component

**Files:**
- Create: `components/portfolio-nav.tsx`

- [ ] **Step 1: Create the file**

```tsx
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
```

- [ ] **Step 2: Type-check**

```bash
cd "c:/Users/ubenedict/Pictures/PythonProject/Ben's Blog" && npm run typecheck
```

Expected: no errors related to `portfolio-nav.tsx`.

- [ ] **Step 3: Commit**

```bash
git add components/portfolio-nav.tsx
git commit -m "feat: add PortfolioNav client component with IntersectionObserver active tracking"
```

---

### Task 2: Page shell + Hero section

**Files:**
- Rewrite: `app/about/page.tsx`

- [ ] **Step 1: Replace the file entirely**

```tsx
// app/about/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { getLatestPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { PortfolioNav } from "@/components/portfolio-nav";

export const metadata: Metadata = {
  title: "About",
  description:
    "Benedict Odumegwu Ugbaja — Forward-Deployed AI Engineer. Portfolio, projects, skills, and contact.",
};

const NAV_SECTIONS = [
  { id: "hero",      label: "Hero"      },
  { id: "skills",    label: "Skills"    },
  { id: "projects",  label: "Projects"  },
  { id: "education", label: "Education" },
  { id: "writing",   label: "Writing"   },
  { id: "contact",   label: "Contact"   },
];

const PROJECTS = [
  {
    name: "Chorister TimeTable",
    desc: "Choir planning app — service rosters, shared song library, prayer assignments, and performance ratings.",
    stack: ["FastAPI", "PostgreSQL", "JavaScript", "HTML/CSS"],
    github: "https://github.com/codemelinux/Chorister-TimeTable-",
    live: null,
  },
  {
    name: "JeyLux",
    desc: "Travel blog platform with custom admin panel — publish destination stories without a CMS dependency.",
    stack: ["Next.js", "React", "TipTap", "Vercel KV"],
    github: "https://github.com/codemelinux/JeyLux",
    live: "https://jey-lux.vercel.app",
  },
  {
    name: "LLM Personal GPT",
    desc: "End-to-end GPT-style model training and inference framework with data preprocessing and desktop GUI.",
    stack: ["Python", "PyTorch", "HuggingFace", "Tkinter"],
    github: "https://github.com/codemelinux/LLM-Personal-GPT",
    live: null,
  },
  {
    name: "ChoreApp",
    desc: "Web-based office chore assignment system with interactive calendar view and team management.",
    stack: ["FastAPI", "SQLite", "Bootstrap", "FullCalendar"],
    github: "https://github.com/codemelinux/ChoreApp",
    live: null,
  },
] as const;

const EDUCATION = [
  {
    degree: "Postgraduate Certificate in Software Engineering",
    school: "HELP University, Kuala Lumpur",
    period: "Mar 2019 – Aug 2019",
    note: "CGPA 3.10",
  },
  {
    degree: "Bachelor of Information Technology (Hons)",
    school: "HELP University, Kuala Lumpur",
    period: "Jan 2014 – Dec 2018",
    note: null,
  },
] as const;

const SKILLS = [
  {
    label: "Languages",
    cls: "tag-cyan",
    tags: ["Python", "JavaScript", "TypeScript", "PHP", "Java", "R", "HTML5 / CSS3"],
  },
  {
    label: "AI / Data",
    cls: "tag-purple",
    tags: [
      "PyTorch", "HuggingFace", "RAG Pipelines", "LLM Production",
      "Prompt Orchestration", "Pandas", "NumPy",
      "Cloud (AWS / GCP)", "Codex Agentic Coding", "Agents & Automated Tasks",
    ],
  },
  {
    label: "Frameworks & Tools",
    cls: "tag-magenta",
    tags: ["FastAPI", "ReactJS", "Next.js", "Android SDK", "Firebase / Firestore", "Linux", "Android Studio"],
  },
] as const;

export default async function AboutPage() {
  const latestPosts = await getLatestPosts(3);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: "40px", alignItems: "start" }}>

      {/* ── SIDEBAR ── */}
      <aside style={{
        position: "sticky", top: "96px",
        height: "calc(100vh - 120px)", overflow: "auto",
        display: "flex", flexDirection: "column",
      }}>
        <div style={{ marginBottom: "16px" }}>
          <div style={{
            fontFamily: "var(--mono)", fontSize: "13px",
            fontWeight: 800, color: "var(--text)", marginBottom: "4px",
          }}>
            Benedict U.
          </div>
          <div className="eyebrow" style={{ color: "var(--cyan)" }}>AI Engineer</div>
        </div>
        <PortfolioNav sections={NAV_SECTIONS} />
      </aside>

      {/* ── CONTENT ── */}
      <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: "24px" }}>

        {/* HERO */}
        <section id="hero" className="glass fade-up visible visible-static" style={{ borderRadius: "16px", padding: "36px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: "var(--grad)" }} />

          <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "20px" }}>
            <div style={{
              width: "60px", height: "60px", borderRadius: "50%",
              background: "var(--grad)", display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: "24px", fontWeight: 900,
              color: "#000", flexShrink: 0,
            }}>B</div>
            <div>
              <h1 style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "6px" }}>
                <span className="grad-text-anim">Benedict Odumegwu Ugbaja</span>
              </h1>
              <div style={{ fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, color: "var(--cyan)", letterSpacing: "0.06em" }}>
                Forward-Deployed AI Engineer · Kuala Lumpur, Malaysia
              </div>
            </div>
          </div>

          <p style={{ fontSize: "15px", color: "var(--muted)", lineHeight: 1.75, marginBottom: "24px", maxWidth: "580px" }}>
            Backend engineer and AI systems builder with a strong foundation in Python, Linux, and LLM integration.
            Experienced in debugging complex systems, API integrations, and building production-grade tools with growing focus on RAG pipelines and enterprise AI.
          </p>

          <div style={{ display: "flex", gap: "10px", marginBottom: "24px" }}>
            <a
              href="#projects"
              style={{
                padding: "9px 22px", borderRadius: "8px",
                background: "var(--grad)", color: "#000",
                fontSize: "12px", fontWeight: 700,
                fontFamily: "var(--mono)", letterSpacing: "0.04em",
                textDecoration: "none", display: "inline-block",
              }}
            >
              View Projects
            </a>
            <a
              href="/brand/Benedict_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "9px 22px", borderRadius: "8px",
                background: "var(--bg2)", color: "var(--muted)",
                border: "1px solid var(--border)",
                fontSize: "12px", fontWeight: 700,
                fontFamily: "var(--mono)", letterSpacing: "0.04em",
                textDecoration: "none", display: "inline-block",
              }}
            >
              ↓ Download CV
            </a>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", paddingTop: "20px", borderTop: "1px solid var(--border)" }}>
            <span className="tag tag-cyan">🐧 Linux-first</span>
            <span className="tag tag-purple">🤖 LLM Systems</span>
            <span className="tag tag-cyan">⚙ Backend Engineering</span>
            <span className="tag tag-purple">🔗 RAG Pipelines</span>
            <span className="tag tag-magenta">📱 Android Dev</span>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="glass fade-up" style={{ borderRadius: "16px", padding: "28px 32px" }}>
          <p className="eyebrow" style={{ marginBottom: "20px" }}>Skills</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {SKILLS.map(({ label, tags, cls }) => (
              <div key={label}>
                <p className="eyebrow" style={{ marginBottom: "8px" }}>{label}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {tags.map((t) => <span key={t} className={`tag ${cls}`}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="fade-up">
          <p className="eyebrow" style={{ marginBottom: "16px" }}>Projects</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            {PROJECTS.map((p) => (
              <article key={p.name} className="glass" style={{ borderRadius: "14px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ height: "2px", background: "var(--grad)", flexShrink: 0 }} />
                <div style={{ padding: "20px", display: "flex", flexDirection: "column", flex: 1 }}>
                  <h3 style={{ fontSize: "14px", fontWeight: 800, color: "var(--text)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
                    {p.name}
                  </h3>
                  <p style={{ fontSize: "12px", color: "var(--muted)", lineHeight: 1.65, marginBottom: "12px", flex: 1 }}>
                    {p.desc}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "14px" }}>
                    {p.stack.map((s) => <span key={s} className="tag tag-cyan">{s}</span>)}
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="tag tag-purple" style={{ textDecoration: "none" }}>
                      GitHub →
                    </a>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="tag tag-cyan" style={{ textDecoration: "none" }}>
                        Live ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="fade-up">
          <p className="eyebrow" style={{ marginBottom: "16px" }}>Education</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            {EDUCATION.map(({ degree, school, period, note }) => (
              <div key={degree} className="glass" style={{ borderRadius: "14px", padding: "20px" }}>
                <p style={{ fontSize: "13px", fontWeight: 700, color: "var(--text)", marginBottom: "6px", lineHeight: 1.3 }}>
                  {degree}
                </p>
                <p style={{ fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 700, color: "var(--cyan)", marginBottom: "4px" }}>
                  {school}
                </p>
                <p style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "var(--sub)" }}>
                  {period}{note ? ` · ${note}` : ""}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* RECENT WRITING */}
        <section id="writing" className="glass fade-up" style={{ borderRadius: "16px", padding: "28px 32px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <p className="eyebrow">Recent Writing</p>
            <Link href="/blog" style={{ fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 700, color: "var(--purple)", textDecoration: "none" }}>
              View all →
            </Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {latestPosts.map((post, i) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                style={{
                  display: "flex", alignItems: "flex-start", gap: "14px",
                  padding: "14px 0",
                  borderBottom: i < latestPosts.length - 1 ? "1px solid var(--border)" : "none",
                  textDecoration: "none",
                }}
              >
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--grad)", marginTop: "6px", flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: "13px", fontWeight: 700, color: "var(--text)", marginBottom: "4px", lineHeight: 1.3 }}>
                    {post.title}
                  </p>
                  <p style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "var(--sub)" }}>
                    {post.category} · {post.readingTime}
                  </p>
                </div>
                <span style={{ fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, color: "var(--purple)", flexShrink: 0 }}>
                  Read →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="fade-up" style={{ paddingBottom: "16px" }}>
          <p className="eyebrow" style={{ marginBottom: "16px" }}>Contact</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            {(
              [
                { icon: "✉", label: "Email",    value: "benblue47@gmail.com",       href: "mailto:benblue47@gmail.com" },
                { icon: "⌥", label: "GitHub",   value: "github.com/codemelinux",    href: siteConfig.socials.github },
                { icon: "◈", label: "LinkedIn", value: "linkedin.com/in/benedict-u", href: siteConfig.socials.linkedin },
                { icon: "◉", label: "Location", value: "Kuala Lumpur, Malaysia",     href: null },
              ] as const
            ).map(({ icon, label, value, href }) => {
              const inner = (
                <div className="glass" style={{ borderRadius: "12px", padding: "16px", display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "34px", height: "34px", borderRadius: "8px",
                    background: "color-mix(in srgb, var(--purple) 10%, transparent)",
                    border: "1px solid color-mix(in srgb, var(--purple) 20%, transparent)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "14px", flexShrink: 0,
                  }}>{icon}</div>
                  <div>
                    <p className="eyebrow" style={{ marginBottom: "2px" }}>{label}</p>
                    <p style={{ fontSize: "12px", fontWeight: 600, color: "var(--text2)" }}>{value}</p>
                  </div>
                </div>
              );
              return href ? (
                <a key={label} href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                  {inner}
                </a>
              ) : (
                <div key={label}>{inner}</div>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
}
```

- [ ] **Step 2: Type-check**

```bash
cd "c:/Users/ubenedict/Pictures/PythonProject/Ben's Blog" && npm run typecheck
```

Expected: no errors.

- [ ] **Step 3: Open browser and verify visually**

Navigate to `http://localhost:3000/about`. Confirm:
- Two-column layout renders (sidebar left, content right)
- Hero section shows name with gradient animation, bio, two buttons, badges
- Sidebar shows "Benedict U. / AI ENGINEER" and all 6 nav links
- CV download button appears at the bottom of the sidebar

- [ ] **Step 4: Commit**

```bash
git add app/about/page.tsx
git commit -m "feat: replace about page with full portfolio — hero, skills, projects, education, writing, contact"
```

---

### Task 3: Verify all sections and active nav tracking

- [ ] **Step 1: Scroll through all sections**

At `http://localhost:3000/about`, scroll slowly from top to bottom. Confirm:
- Skills section: three chip groups (Languages / AI & Data / Frameworks & Tools) all visible
- Projects section: 2×2 card grid, gradient top border on each card, GitHub links + JeyLux Live link
- Education section: two glass cards side by side
- Writing section: three post rows with gradient dots, Read → links work
- Contact section: 2×2 glass grid with email, GitHub, LinkedIn, Location

- [ ] **Step 2: Verify sidebar active tracking**

As you scroll through each section, confirm the corresponding sidebar link changes to purple with a subtle background highlight.

- [ ] **Step 3: Verify CV download**

Click "↓ Download CV" in both the hero and the sidebar. Both should open `/brand/Benedict_CV.pdf` in a new tab.

- [ ] **Step 4: Verify "View Projects" smooth scroll**

Click "View Projects" in the hero. Page should smooth-scroll to the Projects section.

- [ ] **Step 5: Verify theme switching**

Toggle dark/light mode using the nav theme button. Confirm all sections adapt correctly — glass surfaces, text colours, tag colours all switch via CSS vars.

- [ ] **Step 6: Final commit**

```bash
git add -A
git commit -m "feat: portfolio about page complete — all sections verified"
```
