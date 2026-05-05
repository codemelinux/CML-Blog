# UI Modernisation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Overhaul CodeMeLinux blog visuals from terminal/hacker aesthetic to a premium dark editorial style with chromatic rainbow palette, Inter typography, glass surfaces, dark/light mode, command palette, and scroll animations.

**Architecture:** CSS token system in `globals.css` drives all theming via `data-theme` attribute on `<html>`. Three new client components (`ThemeProvider`, `ScrollObserver`, `CommandPalette`) are mounted once in `layout.tsx`. All card components are rewritten in place; two new helpers are added to `lib/content.ts` for category-to-pillar mapping.

**Tech Stack:** Next.js 16 App Router, TypeScript, Tailwind CSS v4, `next/font/google` (Inter), React 19

---

## File Map

| File | Action | Responsibility |
|------|--------|----------------|
| `app/globals.css` | Rewrite | CSS token system, glass surface utilities, fade-up, tag, eyebrow, prose-tech |
| `app/layout.tsx` | Rewrite | Inter font, new nav, new footer, mount ThemeProvider + ScrollObserver |
| `app/page.tsx` | Rewrite | Hero, author strip, pillar cards, featured post, subscribe strip, discoveries |
| `app/blog/page.tsx` | Update | Section spacing, SectionHeading props |
| `app/notes/page.tsx` | Update | Section spacing, grid cols, SectionHeading props |
| `app/about/page.tsx` | Update | Glass surface, Inter headings |
| `app/blog/[slug]/page.tsx` | Update | Glass surface, Inter headings, remove `.display` class |
| `components/post-card.tsx` | Rewrite | Glass card, image watermark, time pill, coloured meta, card footer |
| `components/note-card.tsx` | Rewrite | Glass card, coloured tags, footer row |
| `components/section-heading.tsx` | Update | Inter heading, optional `newCount` prop |
| `components/rich-text.tsx` | Update | Remove `.prose-tech` prefix classes, use new CSS |
| `components/theme-provider.tsx` | Create | Client component: dark/light toggle, localStorage, no-flash script |
| `components/scroll-observer.tsx` | Create | Client component: IntersectionObserver for `.fade-up` elements |
| `components/command-palette.tsx` | Create | Client component: ⌘K modal, fuzzy search, keyboard navigation |
| `lib/content.ts` | Update | Add `getCategoryPillar()`, `getPostsByCategory()`, `getCategoryStats()` |

---

## Task 1: Rewrite `globals.css` — token system and glass utilities

**Files:**
- Modify: `app/globals.css`

- [ ] **Step 1: Replace the entire file with the new token system**

```css
@import "tailwindcss";

/* ── TOKENS ── */
:root {
  --mono: Consolas, 'Cascadia Mono', 'Courier New', monospace;
}

[data-theme="dark"] {
  --bg: #020205;
  --bg2: rgba(255, 255, 255, 0.025);
  --surface-from: rgba(255, 255, 255, 0.052);
  --surface-to: rgba(255, 255, 255, 0.014);
  --border: rgba(255, 255, 255, 0.08);
  --border2: rgba(255, 255, 255, 0.05);
  --gloss: 0 1px 0 rgba(255, 255, 255, 0.08) inset;
  --shadow: 0 20px 50px rgba(0, 0, 0, 0.5), 0 4px 16px rgba(0, 0, 0, 0.3);
  --shadow-lg: 0 40px 100px rgba(0, 0, 0, 0.6), 0 8px 32px rgba(0, 0, 0, 0.4);
  --text: #f0f0f0;
  --text2: #c8cdd4;
  --muted: #9ca3af;
  --sub: #666;
  --cyan: #00ffc8;
  --purple: #a855f7;
  --magenta: #ff4ecd;
  --grad: linear-gradient(90deg, #00ffc8, #a855f7, #ff4ecd);
  --modal-bg: rgba(2, 2, 5, 0.94);
  --input-bg: rgba(255, 255, 255, 0.04);
  --toggle-bg: rgba(255, 255, 255, 0.06);
}

[data-theme="light"] {
  --bg: #f8f8fc;
  --bg2: rgba(0, 0, 0, 0.025);
  --surface-from: rgba(255, 255, 255, 0.95);
  --surface-to: rgba(255, 255, 255, 0.85);
  --border: rgba(0, 0, 0, 0.08);
  --border2: rgba(0, 0, 0, 0.05);
  --gloss: 0 1px 0 rgba(255, 255, 255, 0.9) inset;
  --shadow: 0 8px 30px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.05);
  --shadow-lg: 0 24px 60px rgba(0, 0, 0, 0.12), 0 4px 16px rgba(0, 0, 0, 0.08);
  --text: #0f0f14;
  --text2: #2a2a35;
  --muted: #5a6070;
  --sub: #9aa0aa;
  --cyan: #007a5e;
  --purple: #6d28d9;
  --magenta: #be185d;
  --grad: linear-gradient(90deg, #007a5e, #6d28d9, #be185d);
  --modal-bg: rgba(248, 248, 252, 0.96);
  --input-bg: rgba(0, 0, 0, 0.03);
  --toggle-bg: rgba(0, 0, 0, 0.06);
}

/* ── RESET ── */
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-sans, system-ui, sans-serif);
  transition: background 0.3s, color 0.3s;
}
a { color: inherit; text-decoration: none; }
img { display: block; max-width: 100%; }
::selection { background: var(--cyan); color: var(--bg); }

/* Dark mode ambient glow */
[data-theme="dark"] body::before {
  content: '';
  position: fixed;
  top: -80px; left: -5%; right: -5%;
  height: 500px;
  background:
    radial-gradient(ellipse at 20% 0%, rgba(0, 255, 200, 0.09), transparent 52%),
    radial-gradient(ellipse at 80% 0%, rgba(168, 85, 247, 0.09), transparent 52%);
  pointer-events: none;
  z-index: 0;
  filter: blur(1px);
}

/* ── LAYOUT ── */
.shell {
  width: min(1100px, calc(100% - 2rem));
  margin: 0 auto;
}

/* ── GLASS SURFACE ── */
.glass {
  background: linear-gradient(145deg, var(--surface-from) 0%, var(--surface-to) 100%);
  border: 1px solid var(--border);
  box-shadow: var(--gloss), var(--shadow);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

/* ── TYPOGRAPHY ── */
.eyebrow {
  font-family: var(--mono);
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--sub);
}

/* ── TAGS ── */
.tag {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.125rem 0.5rem;
  border-radius: 5px;
  font-family: var(--mono);
  font-size: 0.625rem;
  font-weight: 700;
  border: 1px solid var(--border);
  background: var(--bg2);
  color: var(--sub);
}
.tag::before { content: '#'; }
.tag-cyan  { color: var(--cyan);    border-color: color-mix(in srgb, var(--cyan) 30%, transparent);    background: color-mix(in srgb, var(--cyan) 8%, transparent); }
.tag-purple{ color: var(--purple);  border-color: color-mix(in srgb, var(--purple) 30%, transparent);  background: color-mix(in srgb, var(--purple) 8%, transparent); }
.tag-magenta{ color: var(--magenta); border-color: color-mix(in srgb, var(--magenta) 30%, transparent); background: color-mix(in srgb, var(--magenta) 8%, transparent); }

/* ── GRADIENT TEXT ── */
.grad-text {
  background: var(--grad);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.grad-text-anim {
  background: linear-gradient(90deg, var(--cyan), var(--purple), var(--magenta), var(--cyan));
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradShift 4s linear infinite;
  white-space: nowrap;
  display: inline-block;
}
@keyframes gradShift { to { background-position: 200% center; } }

/* ── SCROLL ANIMATIONS ── */
.fade-up {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.55s ease, transform 0.55s ease;
}
.fade-up.visible { opacity: 1; transform: translateY(0); }
.fade-up:nth-child(2) { transition-delay: 0.08s; }
.fade-up:nth-child(3) { transition-delay: 0.16s; }

/* ── PROSE (article body) ── */
.prose-body {
  font-size: 1.0625rem;
  line-height: 1.85;
  color: var(--muted);
}
.prose-body h2,
.prose-body h3 {
  color: var(--text);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.03em;
}
.prose-body h2 { font-size: 1.75rem; margin-top: 2.5rem; }
.prose-body h3 { font-size: 1.375rem; margin-top: 2rem; }
.prose-body pre {
  overflow-x: auto;
  margin-top: 1.5rem;
  padding: 1.25rem;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: color-mix(in srgb, var(--bg) 80%, transparent);
  color: var(--text2);
  font-family: var(--mono);
  font-size: 0.875rem;
  line-height: 1.7;
}
.prose-body code { color: var(--cyan); font-family: var(--mono); font-size: 0.875em; }
.prose-body blockquote {
  margin: 1.5rem 0 0;
  padding: 1rem 1.25rem;
  border-left: 3px solid var(--purple);
  border-radius: 0 8px 8px 0;
  background: color-mix(in srgb, var(--purple) 8%, transparent);
  color: var(--muted);
}
.prose-body ul { margin-top: 1.5rem; padding-left: 1.25rem; }
.prose-body li::marker { color: var(--cyan); }
.prose-body p { margin-top: 1.5rem; }
```

- [ ] **Step 2: Verify Tailwind still compiles**

```bash
cd "c:/Users/ubenedict/Pictures/PythonProject/Ben's Blog"
npm run typecheck
```
Expected: no errors (CSS changes don't affect TypeScript).

- [ ] **Step 3: Commit**

```bash
git add app/globals.css
git commit -m "feat: rewrite globals.css with glass token system and chromatic palette"
```

---

## Task 2: Add Inter font via `next/font/google`

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1: Add Inter font import and apply CSS variable**

Replace the top of `app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
  display: "swap"
});
```

Then on the `<html>` element add the variable class:

```tsx
<html lang="en" data-theme="dark" className={inter.variable}>
```

And on `<body>` keep `className` clean — font is applied via CSS `var(--font-sans)`.

- [ ] **Step 2: Verify font variable loads**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: add Inter font via next/font with --font-sans CSS variable"
```

---

## Task 3: Create `ThemeProvider` client component

**Files:**
- Create: `components/theme-provider.tsx`

- [ ] **Step 1: Create the component**

```tsx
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
```

- [ ] **Step 2: Verify types**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/theme-provider.tsx
git commit -m "feat: add ThemeToggle and NoFlashScript client components"
```

---

## Task 4: Create `ScrollObserver` client component

**Files:**
- Create: `components/scroll-observer.tsx`

- [ ] **Step 1: Create the component**

```tsx
"use client";

import { useEffect } from "react";

export function ScrollObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll(".fade-up");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return null;
}
```

- [ ] **Step 2: Verify types**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/scroll-observer.tsx
git commit -m "feat: add ScrollObserver client component for fade-up animations"
```

---

## Task 5: Create `CommandPalette` client component

**Files:**
- Create: `components/command-palette.tsx`

- [ ] **Step 1: Create the component**

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Post, Note } from "@/lib/types";

type Item =
  | { kind: "post"; slug: string; title: string; category: string }
  | { kind: "note"; slug: string; title: string }
  | { kind: "nav"; href: string; label: string; sub: string };

const NAV_ITEMS: Item[] = [
  { kind: "nav", href: "/blog", label: "All Writing", sub: "Articles" },
  { kind: "nav", href: "/notes", label: "Discoveries", sub: "Notes" },
  { kind: "nav", href: "/about", label: "About", sub: "Site" }
];

function fuzzy(query: string, text: string) {
  return text.toLowerCase().includes(query.toLowerCase());
}

export function CommandPalette({
  posts,
  notes
}: {
  posts: Pick<Post, "slug" | "title" | "category">[];
  notes: Pick<Note, "slug" | "title">[];
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems: Item[] = [
    ...posts.map((p) => ({ kind: "post" as const, slug: p.slug, title: p.title, category: p.category })),
    ...notes.map((n) => ({ kind: "note" as const, slug: n.slug, title: n.title })),
    ...NAV_ITEMS
  ];

  const filtered = query
    ? allItems.filter((item) =>
        item.kind === "nav"
          ? fuzzy(query, item.label)
          : fuzzy(query, item.title)
      )
    : allItems;

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") { e.preventDefault(); setSelected((s) => Math.min(s + 1, filtered.length - 1)); }
    if (e.key === "ArrowUp")   { e.preventDefault(); setSelected((s) => Math.max(s - 1, 0)); }
  }

  function getHref(item: Item) {
    if (item.kind === "post") return `/blog/${item.slug}`;
    if (item.kind === "note") return `/notes/${item.slug}`;
    return item.href;
  }

  if (!open) return (
    <button
      onClick={() => setOpen(true)}
      style={{
        display: "flex", alignItems: "center", gap: "7px",
        padding: "6px 12px", borderRadius: "8px",
        background: "var(--input-bg)", border: "1px solid var(--border)",
        cursor: "pointer", boxShadow: "var(--gloss)",
        fontFamily: "inherit", color: "var(--sub)"
      }}
    >
      <span style={{ fontSize: "14px" }}>⌕</span>
      <span style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "12px", fontWeight: 500 }}>Search</span>
      <kbd style={{
        fontFamily: "var(--mono)", fontSize: "9px", color: "var(--sub)",
        background: "var(--bg2)", border: "1px solid var(--border)",
        padding: "1px 5px", borderRadius: "3px"
      }}>⌘K</kbd>
    </button>
  );

  return (
    <>
      <div
        onClick={() => setOpen(false)}
        style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
          zIndex: 200, backdropFilter: "blur(4px)",
          display: "flex", alignItems: "flex-start", justifyContent: "center",
          paddingTop: "120px"
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          onKeyDown={onKeyDown}
          style={{
            width: "min(560px, calc(100vw - 32px))",
            borderRadius: "16px",
            background: "var(--modal-bg)",
            border: "1px solid var(--border)",
            boxShadow: "0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px color-mix(in srgb, var(--purple) 20%, transparent)",
            overflow: "hidden"
          }}
        >
          {/* Search row */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "14px 16px", borderBottom: "1px solid var(--border)" }}>
            <span style={{ fontSize: "16px", color: "var(--sub)" }}>⌕</span>
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
              placeholder="Search articles, notes…"
              style={{
                flex: 1, background: "transparent", border: "none", outline: "none",
                fontFamily: "var(--font-sans, system-ui)", fontSize: "15px",
                fontWeight: 500, color: "var(--text)"
              }}
            />
            <kbd
              onClick={() => setOpen(false)}
              style={{
                fontFamily: "var(--mono)", fontSize: "10px", color: "var(--sub)",
                background: "var(--bg2)", border: "1px solid var(--border)",
                padding: "2px 7px", borderRadius: "4px", cursor: "pointer"
              }}
            >ESC</kbd>
          </div>

          {/* Results */}
          <div style={{ maxHeight: "360px", overflowY: "auto", padding: "6px 6px 8px" }}>
            {filtered.length === 0 && (
              <p style={{ padding: "16px", color: "var(--sub)", fontFamily: "var(--mono)", fontSize: "12px", textAlign: "center" }}>
                No results
              </p>
            )}
            {filtered.map((item, i) => (
              <Link
                key={getHref(item)}
                href={getHref(item)}
                onClick={() => setOpen(false)}
                style={{
                  display: "flex", alignItems: "center", gap: "12px",
                  padding: "10px 12px", borderRadius: "8px", margin: "2px 0",
                  background: selected === i ? "color-mix(in srgb, var(--purple) 12%, transparent)" : "transparent",
                  textDecoration: "none"
                }}
                onMouseEnter={() => setSelected(i)}
              >
                <span style={{ fontSize: "14px", width: "24px", textAlign: "center", flexShrink: 0 }}>
                  {item.kind === "post" ? "📄" : item.kind === "note" ? "⚡" : "→"}
                </span>
                <span style={{ flex: 1, fontSize: "13px", fontWeight: 500, color: "var(--text)" }}>
                  {item.kind === "nav" ? item.label : item.title}
                </span>
                <span style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "var(--sub)" }}>
                  {item.kind === "post" ? item.category : item.kind === "note" ? "Note" : item.sub}
                </span>
              </Link>
            ))}
          </div>

          {/* Footer hints */}
          <div style={{
            display: "flex", gap: "14px", padding: "10px 16px",
            borderTop: "1px solid var(--border)",
            background: "color-mix(in srgb, var(--bg) 60%, transparent)"
          }}>
            {[["↑↓", "Navigate"], ["↵", "Open"], ["ESC", "Close"]].map(([k, v]) => (
              <span key={k} style={{ display: "flex", alignItems: "center", gap: "5px", fontFamily: "var(--mono)", fontSize: "10px", color: "var(--sub)" }}>
                <kbd style={{ background: "var(--bg2)", border: "1px solid var(--border)", padding: "1px 5px", borderRadius: "3px" }}>{k}</kbd>
                {v}
              </span>
            ))}
          </div>
        </div>
      </div>
      {/* Keep the button visible under the overlay so layout doesn't shift */}
      <button style={{ visibility: "hidden", padding: "6px 12px" }}>⌕ Search</button>
    </>
  );
}
```

- [ ] **Step 2: Verify types**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/command-palette.tsx
git commit -m "feat: add CommandPalette client component with fuzzy search and keyboard nav"
```

---

## Task 6: Add category helpers to `lib/content.ts`

**Files:**
- Modify: `lib/content.ts`

- [ ] **Step 1: Add `getCategoryPillar` and `getCategoryStats` at the bottom of the file**

```ts
export type Pillar = "code" | "intelligence" | "systems";

export function getCategoryPillar(category: string): Pillar {
  const lower = category.toLowerCase();
  if (lower.includes("ai") || lower.includes("intelligence") || lower.includes("machine")) return "intelligence";
  if (lower.includes("system") || lower.includes("linux") || lower.includes("debug") || lower.includes("kernel")) return "systems";
  return "code";
}

export function getPostsByCategory(pillar: Pillar): Post[] {
  return posts.filter((p) => getCategoryPillar(p.category) === pillar);
}

export function getCategoryStats(): Record<Pillar, { count: number; latest: Post | undefined }> {
  const pillars: Pillar[] = ["code", "intelligence", "systems"];
  return Object.fromEntries(
    pillars.map((p) => {
      const items = getPostsByCategory(p);
      return [p, { count: items.length, latest: items[0] }];
    })
  ) as Record<Pillar, { count: number; latest: Post | undefined }>;
}
```

- [ ] **Step 2: Verify types**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add lib/content.ts
git commit -m "feat: add getCategoryPillar, getPostsByCategory, getCategoryStats helpers"
```

---

## Task 7: Rewrite `layout.tsx` — nav, footer, providers

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1: Replace the full file**

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { getLatestPosts, getLatestNotes } from "@/lib/content";
import { NoFlashScript, ThemeToggle } from "@/components/theme-provider";
import { ScrollObserver } from "@/components/scroll-observer";
import { CommandPalette } from "@/components/command-palette";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.title}` },
  description: siteConfig.description,
  icons: { icon: "/brand/codemelinux-mark.svg" },
  openGraph: { title: siteConfig.title, description: siteConfig.description, type: "website" },
  twitter: { card: "summary_large_image", title: siteConfig.title, description: siteConfig.description }
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Writing" },
  { href: "/notes", label: "Discoveries" },
  { href: "/about", label: "About" }
];

const footerNav = {
  Writing: [
    { href: "/blog", label: "All Articles" },
    { href: "/blog?category=code", label: "Code" },
    { href: "/blog?category=intelligence", label: "Intelligence" },
    { href: "/blog?category=systems", label: "Systems" }
  ],
  Explore: [
    { href: "/notes", label: "Discoveries" },
    { href: "/tags", label: "Tags" },
    { href: "/about", label: "About" }
  ],
  Connect: [
    { href: siteConfig.socials.github, label: "GitHub" },
    { href: siteConfig.socials.x, label: "X / Twitter" },
    { href: siteConfig.socials.linkedin, label: "LinkedIn" },
    { href: `mailto:${siteConfig.email}`, label: siteConfig.email }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const posts = getLatestPosts();
  const notes = getLatestNotes();

  return (
    <html lang="en" data-theme="dark" className={inter.variable}>
      <head>
        <NoFlashScript />
      </head>
      <body>
        <ScrollObserver />
        <div className="shell" style={{ paddingTop: "20px", paddingBottom: "64px" }}>

          {/* NAV */}
          <header
            className="glass"
            style={{
              position: "sticky", top: "16px", zIndex: 50,
              borderRadius: "14px", padding: "11px 20px",
              display: "flex", justifyContent: "space-between", alignItems: "center",
              marginBottom: "36px"
            }}
          >
            <Link href="/" style={{ fontFamily: "var(--mono)", fontSize: "16px", fontWeight: 800, color: "var(--text)", textDecoration: "none" }}>
              code<span className="grad-text">me</span>linux
            </Link>

            <nav style={{ display: "flex", gap: "2px" }}>
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    fontFamily: "var(--font-sans, system-ui)", fontSize: "13px", fontWeight: 600,
                    color: "var(--muted)", padding: "6px 13px", borderRadius: "7px",
                    border: "1px solid transparent", textDecoration: "none",
                    transition: "all 0.15s"
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <CommandPalette
                posts={posts.map((p) => ({ slug: p.slug, title: p.title, category: p.category }))}
                notes={notes.map((n) => ({ slug: n.slug, title: n.title }))}
              />
              <a
                href="/feed.xml"
                title="RSS Feed"
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center",
                  width: "32px", height: "32px", borderRadius: "8px",
                  background: "var(--input-bg)", border: "1px solid var(--border)",
                  color: "var(--sub)", fontSize: "13px", textDecoration: "none",
                  transition: "all 0.15s"
                }}
              >
                ◉
              </a>
              <ThemeToggle />
            </div>
          </header>

          {/* PAGE CONTENT */}
          <main>{children}</main>

          {/* FOOTER */}
          <footer
            className="glass"
            style={{ marginTop: "64px", borderRadius: "16px", padding: "40px 40px 28px" }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: "40px", marginBottom: "32px" }}>
              {/* Brand column */}
              <div>
                <span style={{ fontFamily: "var(--mono)", fontSize: "18px", fontWeight: 800, color: "var(--text)", display: "block", marginBottom: "10px" }}>
                  code<span className="grad-text">me</span>linux
                </span>
                <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: 1.7, maxWidth: "220px", marginBottom: "14px" }}>
                  Field notes across code, intelligence, and systems.
                </p>
                <div style={{ display: "flex", gap: "8px" }}>
                  {[
                    { label: "GH", href: siteConfig.socials.github },
                    { label: "X", href: siteConfig.socials.x },
                    { label: "LI", href: siteConfig.socials.linkedin }
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      style={{
                        display: "inline-flex", alignItems: "center", justifyContent: "center",
                        width: "30px", height: "30px", borderRadius: "7px",
                        background: "var(--bg2)", border: "1px solid var(--border)",
                        fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 700,
                        color: "var(--sub)", textDecoration: "none"
                      }}
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Nav columns */}
              {Object.entries(footerNav).map(([heading, links]) => (
                <div key={heading}>
                  <h4 style={{ fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 700, color: "var(--sub)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "14px" }}>
                    {heading}
                  </h4>
                  <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "9px" }}>
                    {links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} style={{ fontSize: "13px", color: "var(--muted)", textDecoration: "none" }}>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom bar */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "20px", borderTop: "1px solid var(--border)" }}>
              <p style={{ fontSize: "12px", color: "var(--sub)" }}>
                © {new Date().getFullYear()} CodeMeLinux · Built with Next.js, Sanity, Vercel
              </p>
              <a
                href="/feed.xml"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "6px",
                  fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 700,
                  color: "var(--magenta)",
                  background: "color-mix(in srgb, var(--magenta) 8%, transparent)",
                  border: "1px solid color-mix(in srgb, var(--magenta) 25%, transparent)",
                  padding: "4px 10px", borderRadius: "5px", textDecoration: "none"
                }}
              >
                ◉ RSS Feed
              </a>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Verify types and build**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: rewrite layout with new nav, footer, ThemeToggle, CommandPalette, ScrollObserver"
```

---

## Task 8: Rewrite `PostCard` component

**Files:**
- Modify: `components/post-card.tsx`

- [ ] **Step 1: Replace the full file**

```tsx
import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/types";
import { getCategoryPillar } from "@/lib/content";

const PILLAR_STYLES = {
  code:         { color: "var(--cyan)",    watermark: ">_",  imgGrad: "rgba(0,255,200,0.14), rgba(0,255,200,0.03)" },
  intelligence: { color: "var(--purple)",  watermark: "∿",   imgGrad: "rgba(168,85,247,0.14), rgba(168,85,247,0.03)" },
  systems:      { color: "var(--magenta)", watermark: "#",   imgGrad: "rgba(255,78,205,0.14), rgba(255,78,205,0.03)" }
} as const;

const TAG_CLASS = { code: "tag-cyan", intelligence: "tag-purple", systems: "tag-magenta" } as const;

export function PostCard({ post }: { post: Post }) {
  const pillar = getCategoryPillar(post.category);
  const { color, watermark, imgGrad } = PILLAR_STYLES[pillar];
  const tagClass = TAG_CLASS[pillar];

  const date = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric"
  });

  return (
    <article
      className="glass fade-up"
      style={{ borderRadius: "16px", overflow: "hidden", transition: "transform 0.2s, box-shadow 0.2s" }}
    >
      {/* Image */}
      <div style={{ height: "148px", position: "relative", overflow: "hidden", borderBottom: "1px solid var(--border2)", background: `linear-gradient(135deg, ${imgGrad}, rgba(2,2,5,0.85))` }}>
        {post.coverImage && (
          <Image src={post.coverImage} alt={post.title} fill className="object-cover" style={{ opacity: 0.3 }} />
        )}
        <div style={{ position: "absolute", bottom: "10px", right: "14px", fontFamily: "var(--mono)", fontSize: "28px", fontWeight: 900, opacity: 0.12, color, lineHeight: 1 }}>
          {watermark}
        </div>
        <span style={{
          position: "absolute", top: "10px", right: "10px",
          fontFamily: "var(--mono)", fontSize: "9px", fontWeight: 700, color: "#ccc",
          background: "rgba(0,0,0,0.55)", border: "1px solid rgba(255,255,255,0.1)",
          padding: "3px 8px", borderRadius: "20px", backdropFilter: "blur(8px)"
        }}>
          {post.readingTime}
        </span>
      </div>

      {/* Body */}
      <div style={{ padding: "20px" }}>
        <div style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "var(--sub)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ color, textShadow: `0 0 8px color-mix(in srgb, ${color} 40%, transparent)` }}>{post.category}</span>
          <span>·</span>
          <span>{date}</span>
        </div>

        <h3 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "15px", fontWeight: 700, color: "var(--text)", lineHeight: 1.3, marginBottom: "8px", letterSpacing: "-0.02em" }}>
          {post.title}
        </h3>

        <p style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "13px", color: "var(--muted)", lineHeight: 1.65, marginBottom: "14px" }}>
          {post.excerpt}
        </p>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
            {post.tags.slice(0, 2).map((tag) => (
              <Link key={tag.slug} href={`/tags/${tag.slug}`} className={`tag ${tagClass}`}>
                {tag.label}
              </Link>
            ))}
          </div>
          <Link
            href={`/blog/${post.slug}`}
            style={{ fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, color: "var(--purple)", flexShrink: 0, marginLeft: "8px" }}
          >
            Read →
          </Link>
        </div>
      </div>
    </article>
  );
}
```

- [ ] **Step 2: Verify types**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/post-card.tsx
git commit -m "feat: rewrite PostCard with glass surface, category watermark, and coloured meta"
```

---

## Task 9: Rewrite `NoteCard` component

**Files:**
- Modify: `components/note-card.tsx`

- [ ] **Step 1: Replace the full file**

```tsx
import Link from "next/link";
import type { Note } from "@/lib/types";

export function NoteCard({ note }: { note: Note }) {
  const date = new Date(note.publishedAt).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric"
  });

  return (
    <article
      className="glass fade-up"
      style={{ borderRadius: "16px", padding: "22px", transition: "transform 0.2s, border-color 0.2s" }}
    >
      <div style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "var(--sub)", letterSpacing: "0.1em", marginBottom: "10px" }}>
        {date}
      </div>

      <h3 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "15px", fontWeight: 700, color: "var(--text)", lineHeight: 1.3, marginBottom: "8px", letterSpacing: "-0.02em" }}>
        {note.title}
      </h3>

      <p style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "13px", color: "var(--muted)", lineHeight: 1.65, marginBottom: "14px" }}>
        {note.excerpt}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "14px" }}>
        {note.tags.map((tag) => (
          <Link key={tag.slug} href={`/tags/${tag.slug}`} className="tag">
            {tag.label}
          </Link>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link
          href={`/notes/${note.slug}`}
          style={{ fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, color: "var(--cyan)" }}
        >
          Open note →
        </Link>
        <span style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "var(--sub)", cursor: "pointer" }}>
          ⎋ Share
        </span>
      </div>
    </article>
  );
}
```

- [ ] **Step 2: Verify types**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/note-card.tsx
git commit -m "feat: rewrite NoteCard with glass surface and footer row"
```

---

## Task 10: Update `SectionHeading` component

**Files:**
- Modify: `components/section-heading.tsx`

- [ ] **Step 1: Replace the full file**

```tsx
type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  newCount?: number;
  viewAllHref?: string;
  viewAllLabel?: string;
};

export function SectionHeading({ eyebrow, title, description, newCount, viewAllHref, viewAllLabel }: SectionHeadingProps) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "24px" }}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "28px", fontWeight: 800, color: "var(--text)", lineHeight: 1.2, letterSpacing: "-0.03em", marginTop: "10px" }}>
          {title}
        </h2>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "6px", flexWrap: "wrap" }}>
          <p style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "14px", color: "var(--muted)", lineHeight: 1.75, maxWidth: "520px" }}>
            {description}
          </p>
          {newCount !== undefined && newCount > 0 && (
            <span style={{
              display: "inline-flex", alignItems: "center", gap: "5px",
              fontFamily: "var(--mono)", fontSize: "9px", fontWeight: 700,
              color: "var(--cyan)",
              background: "color-mix(in srgb, var(--cyan) 8%, transparent)",
              border: "1px solid color-mix(in srgb, var(--cyan) 20%, transparent)",
              padding: "3px 8px", borderRadius: "4px", letterSpacing: "0.08em", whiteSpace: "nowrap"
            }}>
              <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--cyan)", boxShadow: "0 0 6px var(--cyan)", display: "inline-block" }} />
              {newCount} new this month
            </span>
          )}
        </div>
      </div>
      {viewAllHref && (
        <a
          href={viewAllHref}
          style={{
            fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700,
            color: "var(--purple)", letterSpacing: "0.06em", whiteSpace: "nowrap",
            paddingBottom: "4px",
            borderBottom: "1px solid color-mix(in srgb, var(--purple) 35%, transparent)",
            textDecoration: "none", flexShrink: 0, marginLeft: "24px"
          }}
        >
          {viewAllLabel ?? "View all →"}
        </a>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Verify types**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/section-heading.tsx
git commit -m "feat: update SectionHeading with Inter heading, activity badge, view-all link"
```

---

## Task 11: Update `rich-text.tsx` — new prose class

**Files:**
- Modify: `components/rich-text.tsx`

- [ ] **Step 1: Replace `prose-tech` with `prose-body` throughout the file**

```tsx
export function RichText({ content }: { content: string }) {
  const blocks = content.split("\n\n");

  return (
    <div className="prose-body">
      {blocks.map((block, index) => {
        if (block.startsWith("### ")) {
          return <h3 key={index}>{block.slice(4)}</h3>;
        }
        if (block.startsWith("## ")) {
          return <h2 key={index}>{block.slice(3)}</h2>;
        }
        if (block.startsWith("```ts\n")) {
          return (
            <pre key={index}>
              {block.slice(6, block.endsWith("\n```") ? -4 : undefined)}
            </pre>
          );
        }
        if (block.startsWith("> ")) {
          return <blockquote key={index}>{block.slice(2)}</blockquote>;
        }
        if (block.startsWith("- ")) {
          const items = block.split("\n").filter((l) => l.startsWith("- ")).map((l) => l.slice(2));
          return <ul key={index}>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>;
        }
        return <p key={index}>{block}</p>;
      })}
    </div>
  );
}
```

- [ ] **Step 2: Verify types**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/rich-text.tsx
git commit -m "feat: update RichText to use prose-body CSS class"
```

---

## Task 12: Rewrite `app/page.tsx` — homepage

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Replace the full file**

```tsx
import Link from "next/link";
import { PostCard } from "@/components/post-card";
import { NoteCard } from "@/components/note-card";
import { SectionHeading } from "@/components/section-heading";
import { getFeaturedPost, getLatestNotes, getLatestPosts, getCategoryStats } from "@/lib/content";
import { siteConfig } from "@/lib/site";

const PILLAR_CONFIG = [
  { key: "code"         as const, label: "Code",         watermark: ">_", desc: "Readable implementations, tooling, and developer workflows." },
  { key: "intelligence" as const, label: "Intelligence", watermark: "∿",  desc: "AI engineering notes without losing systems discipline."     },
  { key: "systems"      as const, label: "Systems",      watermark: "#",  desc: "Linux, debugging, observability, and production behavior."   }
] as const;

const PILLAR_COLORS = {
  code:         { color: "var(--cyan)",    borderGrad: "linear-gradient(90deg, var(--cyan), color-mix(in srgb, var(--cyan) 15%, transparent))" },
  intelligence: { color: "var(--purple)",  borderGrad: "linear-gradient(90deg, var(--purple), color-mix(in srgb, var(--purple) 15%, transparent))" },
  systems:      { color: "var(--magenta)", borderGrad: "linear-gradient(90deg, var(--magenta), color-mix(in srgb, var(--magenta) 15%, transparent))" }
} as const;

export default function HomePage() {
  const featured = getFeaturedPost();
  const latestPosts = getLatestPosts(3);
  const latestNotes = getLatestNotes(3);
  const stats = getCategoryStats();

  return (
    <div>

      {/* ── HERO ── */}
      <section
        className="glass fade-up visible"
        style={{
          borderRadius: "20px", padding: "52px 56px", marginBottom: "12px",
          position: "relative", overflow: "hidden"
        }}
      >
        {/* Rainbow shimmer bottom edge */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1.5px", background: "linear-gradient(90deg, transparent, var(--cyan) 25%, var(--purple) 55%, var(--magenta) 80%, transparent)", opacity: 0.6 }} />
        {/* Ambient top-left glow */}
        <div style={{ position: "absolute", top: 0, left: 0, width: "55%", height: "55%", background: "radial-gradient(ellipse at 0% 0%, color-mix(in srgb, var(--cyan) 6%, transparent), transparent 70%)", pointerEvents: "none" }} />

        <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: "56px", alignItems: "center", position: "relative" }}>
          <div>
            {/* Pill badge */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "5px 12px 5px 8px", borderRadius: "20px", background: "var(--bg2)", border: "1px solid var(--border)", boxShadow: "var(--gloss)", marginBottom: "20px" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--cyan)", boxShadow: "0 0 8px var(--cyan)", flexShrink: 0, display: "inline-block" }} />
              <span style={{ fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 700, color: "var(--muted)", letterSpacing: "0.12em", textTransform: "uppercase" }}>CodeMeLinux</span>
            </div>

            <h1 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "52px", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.04em", color: "var(--text)", marginBottom: "20px" }}>
              tracks the work between<br />
              <span className="grad-text-anim">terminal output</span><br />
              and engineering judgment.
            </h1>

            <p style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "15px", color: "var(--muted)", lineHeight: 1.8, maxWidth: "440px", marginBottom: "28px" }}>
              {siteConfig.tagline}. A tech blog for Linux-first debugging,
              practical AI systems, code walkthroughs, and the operational notes
              that make software less mysterious.
            </p>

            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              {/* Primary CTA */}
              <div style={{ padding: "1.5px", borderRadius: "10px", background: "var(--grad)", boxShadow: "0 0 24px color-mix(in srgb, var(--purple) 32%, transparent)", display: "inline-block" }}>
                <Link href="/blog" style={{ display: "block", padding: "11px 24px", borderRadius: "8px", background: "var(--bg)", fontFamily: "var(--mono)", fontSize: "12px", fontWeight: 700, color: "var(--text)", letterSpacing: "0.06em", textDecoration: "none" }}>
                  Explore writing →
                </Link>
              </div>
              <Link href="/notes" style={{ fontFamily: "var(--mono)", fontSize: "12px", fontWeight: 700, color: "var(--purple)", padding: "11px 4px", letterSpacing: "0.06em", textDecoration: "none" }}>
                Read discoveries →
              </Link>
            </div>
          </div>

          {/* Terminal panel */}
          <div style={{ borderRadius: "14px", overflow: "hidden", background: "color-mix(in srgb, var(--bg) 70%, transparent)", border: "1px solid var(--border)", boxShadow: "var(--gloss), var(--shadow-lg)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", padding: "10px 14px", background: "var(--bg2)", borderBottom: "1px solid var(--border)" }}>
              {[["#ff5f57","r"],["#febc2e","y"],["#28c840","g"]].map(([bg, k]) => (
                <span key={k} style={{ width: "10px", height: "10px", borderRadius: "50%", background: bg, display: "inline-block" }} />
              ))}
              <span style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "var(--sub)", marginLeft: "auto" }}>codemelinux — focus.sh</span>
            </div>
            <div style={{ padding: "18px 18px 20px", fontFamily: "var(--mono)", fontSize: "11.5px", lineHeight: 1.9 }}>
              <span style={{ color: "var(--cyan)" }}>codemelinux@kernel:~$ </span>
              <span style={{ color: "var(--text2)" }}>./publish --focus</span><br />
              <span style={{ color: "var(--sub)" }}># what this blog ships:</span><br /><br />
              {[
                <><span style={{ color: "var(--purple)" }}>inputs</span>:</>,
                <>{"  — Linux debugging traces"}</>,
                <>{"  — "}<span style={{ color: "var(--magenta)" }}>AI engineering</span>{" experiments"}</>,
                <>{"  — production lessons"}</>,
                <>{"  — code-first explanations"}</>,
              ].map((line, i) => <span key={i} style={{ color: "var(--muted)", paddingLeft: "14px", display: "block" }}>{line}</span>)}
              <br />
              {[
                <><span style={{ color: "var(--purple)" }}>outputs</span>:</>,
                <>{"  — essays with working examples"}</>,
                <>{"  — "}<span style={{ color: "var(--cyan)" }}>short discoveries</span></>,
                <>{"  — systems notes worth revisiting"}</>,
              ].map((line, i) => <span key={i} style={{ color: "var(--muted)", paddingLeft: "14px", display: "block" }}>{line}</span>)}
              <br />
              <span style={{ color: "var(--cyan)" }}>▸ </span>
              <span style={{ display: "inline-block", width: "7px", height: "13px", background: "var(--cyan)", opacity: 0.8, verticalAlign: "middle", animation: "blink 1.1s step-end infinite" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── AUTHOR STRIP ── */}
      <section
        className="glass fade-up"
        style={{ borderRadius: "14px", padding: "18px 24px", marginBottom: "40px", display: "flex", alignItems: "center", gap: "20px" }}
      >
        {/* Avatar */}
        <div style={{ width: "52px", height: "52px", borderRadius: "50%", padding: "2px", background: "var(--grad)", boxShadow: "0 0 20px color-mix(in srgb, var(--purple) 30%, transparent)", flexShrink: 0 }}>
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--mono)", fontSize: "20px", fontWeight: 800, color: "var(--text)" }}>
            B
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "15px", fontWeight: 700, color: "var(--text)", letterSpacing: "-0.01em" }}>
            Ben · Software Engineer
          </div>
          <div style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "13px", color: "var(--muted)", marginTop: "3px", lineHeight: 1.5 }}>
            Writing about Linux internals, AI systems, and the engineering decisions that make software reliable in production.
          </div>
          <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
            {[
              { label: "GitHub", href: siteConfig.socials.github },
              { label: "X / Twitter", href: siteConfig.socials.x },
              { label: "LinkedIn", href: siteConfig.socials.linkedin }
            ].map((s) => (
              <a key={s.label} href={s.href} style={{ fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 700, color: "var(--sub)", padding: "3px 8px", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--bg2)", letterSpacing: "0.06em", textDecoration: "none" }}>
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: "20px", paddingLeft: "20px", borderLeft: "1px solid var(--border)" }}>
          {[
            { num: getLatestPosts().length, label: "Articles" },
            { num: getLatestNotes().length, label: "Notes" },
            { num: 3, label: "Yrs publishing" }
          ].map(({ num, label }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "22px", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)" }}>{num}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: "9px", color: "var(--sub)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "2px" }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PILLAR CARDS ── */}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "64px" }}>
        {PILLAR_CONFIG.map(({ key, label, watermark, desc }) => {
          const { color, borderGrad } = PILLAR_COLORS[key];
          const stat = stats[key];
          return (
            <article
              key={key}
              className="glass fade-up"
              style={{ borderRadius: "14px", padding: "20px 20px 16px", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}
            >
              {/* Coloured top border */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: borderGrad, borderRadius: "14px 14px 0 0" }} />
              {/* Ambient corner glow */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: `radial-gradient(circle at 20% 0%, color-mix(in srgb, ${color} 5%, transparent), transparent 60%)`, pointerEvents: "none", borderRadius: "14px" }} />
              {/* Watermark */}
              <span style={{ position: "absolute", bottom: "-8px", right: "14px", fontFamily: "var(--mono)", fontSize: "72px", fontWeight: 900, lineHeight: 1, opacity: 0.07, color, pointerEvents: "none" }}>{watermark}</span>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px", position: "relative" }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color }}>{label}</span>
                <span style={{ fontFamily: "var(--mono)", fontSize: "9px", fontWeight: 700, padding: "2px 7px", borderRadius: "4px", color, background: `color-mix(in srgb, ${color} 10%, transparent)`, border: `1px solid color-mix(in srgb, ${color} 20%, transparent)` }}>
                  {stat.count} articles
                </span>
              </div>

              <p style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "13px", color: "var(--muted)", lineHeight: 1.65, position: "relative", flex: 1, marginBottom: "16px" }}>{desc}</p>

              {stat.latest && (
                <div style={{ position: "relative", borderTop: "1px solid var(--border)", paddingTop: "12px" }}>
                  <div style={{ fontFamily: "var(--mono)", fontSize: "9px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--sub)", marginBottom: "5px" }}>Latest</div>
                  <div style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "12px", fontWeight: 600, color: "var(--text2)", lineHeight: 1.4, marginBottom: "8px" }}>{stat.latest.title}</div>
                  <Link href={`/blog/${stat.latest.slug}`} style={{ fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 700, color, letterSpacing: "0.06em", textDecoration: "none" }}>
                    Browse {label} →
                  </Link>
                </div>
              )}
            </article>
          );
        })}
      </section>

      {/* ── LATEST WRITING ── */}
      <section style={{ marginBottom: "64px" }}>
        <SectionHeading
          eyebrow="Latest Writing"
          title="Deep dives for code, intelligence, and systems."
          description="Polished work on Linux debugging, AI implementation, and architecture decisions."
          newCount={2}
          viewAllHref="/blog"
          viewAllLabel="View all writing →"
        />

        {/* Featured post */}
        <article
          className="glass fade-up"
          style={{ borderRadius: "18px", overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 1fr", marginBottom: "14px" }}
        >
          <div style={{ minHeight: "280px", position: "relative", background: "linear-gradient(135deg, color-mix(in srgb, var(--purple) 18%, transparent), color-mix(in srgb, var(--cyan) 8%, transparent) 50%, color-mix(in srgb, var(--magenta) 10%, transparent))", borderRight: "1px solid var(--border)", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "140px", height: "140px", borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--purple) 25%, transparent), color-mix(in srgb, var(--cyan) 10%, transparent), transparent 70%)", filter: "blur(20px)" }} />
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "180px", height: "180px", borderRadius: "50%", border: "1px solid color-mix(in srgb, var(--purple) 20%, transparent)" }} />
            <span style={{ position: "absolute", bottom: "16px", left: "16px", fontFamily: "var(--mono)", fontSize: "9px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--purple)" }}>Featured</span>
          </div>
          <div style={{ padding: "32px 30px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "var(--sub)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "14px", display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                <span style={{ background: "color-mix(in srgb, var(--purple) 12%, transparent)", color: "var(--purple)", border: "1px solid color-mix(in srgb, var(--purple) 25%, transparent)", padding: "3px 8px", borderRadius: "5px", fontSize: "9px", fontWeight: 700 }}>✦ Featured</span>
                <span style={{ color: "var(--purple)" }}>{featured.category}</span>
                <span>·</span>
                <span>{featured.readingTime}</span>
                <span>·</span>
                <span>{new Date(featured.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
              </div>
              <h2 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "26px", fontWeight: 800, color: "var(--text)", lineHeight: 1.2, letterSpacing: "-0.03em", marginBottom: "14px" }}>{featured.title}</h2>
              <p style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "14px", color: "var(--muted)", lineHeight: 1.75, marginBottom: "20px" }}>{featured.excerpt}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "24px" }}>
                {featured.tags.map((tag) => (
                  <Link key={tag.slug} href={`/tags/${tag.slug}`} className="tag tag-purple">{tag.label}</Link>
                ))}
              </div>
            </div>
            <Link href={`/blog/${featured.slug}`} style={{ fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, color: "var(--purple)", textDecoration: "none" }}>
              Read featured article →
            </Link>
          </div>
        </article>

        {/* Post grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
          {latestPosts.map((post) => <PostCard key={post.slug} post={post} />)}
        </div>
      </section>

      {/* ── SUBSCRIBE STRIP ── */}
      <section
        className="fade-up"
        style={{
          borderRadius: "18px", padding: "36px 40px", marginBottom: "64px",
          position: "relative", overflow: "hidden",
          background: "linear-gradient(145deg, color-mix(in srgb, var(--purple) 7%, transparent), color-mix(in srgb, var(--cyan) 4%, transparent), color-mix(in srgb, var(--magenta) 6%, transparent))",
          border: "1px solid color-mix(in srgb, var(--purple) 18%, transparent)",
          boxShadow: "var(--gloss), var(--shadow)"
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1.5px", background: "var(--grad)", opacity: 0.5 }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
          <div>
            <h3 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "20px", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: "6px" }}>Get new articles in your inbox.</h3>
            <p style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "13px", color: "var(--muted)", lineHeight: 1.65, maxWidth: "400px" }}>No noise — only new essays and discoveries, sent when they ship. Unsubscribe any time.</p>
          </div>
          <form style={{ display: "flex", gap: "8px", flexShrink: 0 }} onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="you@example.com"
              style={{ padding: "10px 16px", borderRadius: "8px", background: "var(--input-bg)", border: "1px solid var(--border)", color: "var(--text)", fontFamily: "var(--font-sans, system-ui)", fontSize: "13px", width: "220px", outline: "none" }}
            />
            <div style={{ padding: "1.5px", borderRadius: "9px", background: "var(--grad)", boxShadow: "0 0 18px color-mix(in srgb, var(--purple) 28%, transparent)" }}>
              <button type="submit" style={{ display: "block", padding: "10px 20px", borderRadius: "7px", background: "var(--bg)", fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, color: "var(--text)", letterSpacing: "0.06em", border: "none", cursor: "pointer", whiteSpace: "nowrap" }}>
                Subscribe →
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* ── DISCOVERIES ── */}
      <section style={{ marginBottom: "64px" }}>
        <SectionHeading
          eyebrow="Discoveries"
          title="A terminal log for smaller findings."
          description="Short notes for sharp observations that deserve saving before they become full essays."
          newCount={3}
          viewAllHref="/notes"
          viewAllLabel="View all notes →"
        />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
          {latestNotes.map((note) => <NoteCard key={note.slug} note={note} />)}
        </div>
      </section>

    </div>
  );
}
```

- [ ] **Step 2: Verify types**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: rewrite homepage with hero, author strip, pillar cards, featured post, subscribe strip"
```

---

## Task 13: Update `app/blog/page.tsx`

**Files:**
- Modify: `app/blog/page.tsx`

- [ ] **Step 1: Replace the full file**

```tsx
import type { Metadata } from "next";
import { PostCard } from "@/components/post-card";
import { SectionHeading } from "@/components/section-heading";
import { getLatestPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  description: "Systems debugging, AI engineering, Linux tooling, and technical deep dives."
};

export default function BlogPage() {
  const posts = getLatestPosts();

  return (
    <div style={{ marginBottom: "64px" }}>
      <SectionHeading
        eyebrow="All Writing"
        title="Systems essays with terminal-level detail."
        description="Polished work on Linux debugging, AI implementation, developer tools, and the architecture decisions behind reliable software."
        viewAllHref="/notes"
        viewAllLabel="Read discoveries →"
      />
      <div style={{ display: "grid", gap: "14px", gridTemplateColumns: "repeat(2, 1fr)" }}>
        {posts.map((post) => <PostCard key={post.slug} post={post} />)}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify types**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/blog/page.tsx
git commit -m "feat: update blog listing page with new spacing and SectionHeading"
```

---

## Task 14: Update `app/notes/page.tsx`

**Files:**
- Modify: `app/notes/page.tsx`

- [ ] **Step 1: Replace the full file**

```tsx
import type { Metadata } from "next";
import { NoteCard } from "@/components/note-card";
import { SectionHeading } from "@/components/section-heading";
import { getLatestNotes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Discoveries",
  description: "Short CodeMeLinux notes from debugging, AI engineering, and Linux systems work."
};

export default function NotesPage() {
  const notes = getLatestNotes();

  return (
    <div style={{ marginBottom: "64px" }}>
      <SectionHeading
        eyebrow="Discoveries"
        title="Short field notes from the terminal."
        description="Smaller findings, command-level observations, and AI engineering notes that are worth keeping close."
        viewAllHref="/blog"
        viewAllLabel="Read full articles →"
      />
      <div style={{ display: "grid", gap: "14px", gridTemplateColumns: "repeat(3, 1fr)" }}>
        {notes.map((note) => <NoteCard key={note.slug} note={note} />)}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify types**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/notes/page.tsx
git commit -m "feat: update notes listing page with 3-column grid and new SectionHeading"
```

---

## Task 15: Update `app/about/page.tsx`

**Files:**
- Modify: `app/about/page.tsx`

- [ ] **Step 1: Replace the full file**

```tsx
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
              style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "14px", fontWeight: 500, color: "var(--muted)", textDecoration: "none", transition: "color 0.15s" }}
            >
              {label}
            </Link>
          ))}
        </div>
      </aside>
    </div>
  );
}
```

- [ ] **Step 2: Verify types**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/about/page.tsx
git commit -m "feat: update about page with glass surface and Inter headings"
```

---

## Task 16: Update `app/blog/[slug]/page.tsx`

**Files:**
- Modify: `app/blog/[slug]/page.tsx`

- [ ] **Step 1: Replace the full file**

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText } from "@/components/rich-text";
import { getLatestPosts, getPostBySlug } from "@/lib/content";

export function generateStaticParams() {
  return getLatestPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const post = getPostBySlug(slug);
    return post ? { title: post.title, description: post.excerpt } : { title: "Post Not Found" };
  });
}

function extractHeadings(content: string) {
  return content
    .split("\n\n")
    .filter((b) => b.startsWith("## ") || b.startsWith("### "))
    .map((b) => ({ level: b.startsWith("### ") ? 3 : 2, text: b.startsWith("### ") ? b.slice(4).trim() : b.slice(3).trim() }));
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const headings = extractHeadings(post.content);
  const date = new Date(post.publishedAt).toLocaleDateString("en-US", { dateStyle: "long" });

  return (
    <div style={{ display: "grid", gap: "24px", gridTemplateColumns: "1fr 260px" }}>
      <article className="glass" style={{ borderRadius: "16px", padding: "40px 48px" }}>
        <p className="eyebrow">{post.category}</p>
        <h1 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.1, color: "var(--text)", marginTop: "16px", marginBottom: "20px" }}>
          {post.title}
        </h1>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", fontFamily: "var(--mono)", fontSize: "12px", color: "var(--sub)", marginBottom: "16px" }}>
          <time>{date}</time>
          <span>/</span>
          <span>{post.readingTime}</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "40px" }}>
          {post.tags.map((tag) => (
            <Link key={tag.slug} href={`/tags/${tag.slug}`} className="tag">{tag.label}</Link>
          ))}
        </div>
        <RichText content={post.content} />
      </article>

      <aside style={{ display: "flex", flexDirection: "column", gap: "12px", position: "sticky", top: "80px", alignSelf: "start" }}>
        {headings.length > 0 && (
          <div className="glass" style={{ borderRadius: "12px", padding: "20px" }}>
            <p className="eyebrow">On this page</p>
            <ul style={{ listStyle: "none", padding: 0, marginTop: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {headings.map((h, i) => (
                <li key={i} style={{ fontSize: h.level === 3 ? "11px" : "13px", color: "var(--muted)", lineHeight: 1.4, paddingLeft: h.level === 3 ? "12px" : "0" }}>
                  {h.text}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="glass" style={{ borderRadius: "12px", padding: "20px" }}>
          <p className="eyebrow">CodeMeLinux</p>
          <p style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "13px", color: "var(--muted)", lineHeight: 1.7, marginTop: "12px" }}>
            Field notes for systems debugging, AI engineering, Linux tooling, and code-first explanations.
          </p>
        </div>
      </aside>
    </div>
  );
}
```

- [ ] **Step 2: Verify types**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/blog/[slug]/page.tsx
git commit -m "feat: update blog detail page with glass surface and Inter heading"
```

---

## Task 17: Add `blink` keyframe for terminal cursor

**Files:**
- Modify: `app/globals.css`

- [ ] **Step 1: Append the blink animation to the end of `globals.css`**

```css
@keyframes blink {
  0%, 100% { opacity: 0.8; }
  50%       { opacity: 0; }
}
```

- [ ] **Step 2: Commit**

```bash
git add app/globals.css
git commit -m "fix: add blink keyframe for terminal cursor animation"
```

---

## Task 18: Final build verification

**Files:** none

- [ ] **Step 1: Run full typecheck**

```bash
cd "c:/Users/ubenedict/Pictures/PythonProject/Ben's Blog"
npm run typecheck
```
Expected: `0 errors`.

- [ ] **Step 2: Run production build**

```bash
npm run build
```
Expected: build completes with no errors. Note any warnings about missing images (cover images from Unsplash are runtime fetches — not build errors).

- [ ] **Step 3: Start dev server and smoke-test**

```bash
npm run dev
```
Visit:
- `http://localhost:3000` — homepage: hero, author strip, pillars, featured post, subscribe, discoveries
- `http://localhost:3000/blog` — post grid with new cards
- `http://localhost:3000/blog/reading-linux-failures-from-the-terminal-up` — article detail
- `http://localhost:3000/notes` — note grid
- `http://localhost:3000/about` — about page
- Press `⌘K` / `Ctrl+K` — command palette opens
- Toggle 🌙 / ☀️ — theme switches and persists on refresh
- Scroll down — cards fade up into view

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: complete UI modernisation — chromatic palette, Inter typography, glass surfaces, dark/light mode, command palette"
```

---

## Self-Review

**Spec coverage check:**

| Spec section | Covered by task |
|---|---|
| Colour tokens dark + light | Task 1 |
| Inter font | Task 2 |
| ThemeProvider + no-flash | Task 3 |
| ScrollObserver | Task 4 |
| CommandPalette | Task 5 |
| Category helpers | Task 6 |
| Nav (search, RSS, toggle, wordmark) | Task 7 |
| Footer 4-column | Task 7 |
| Hero (badge, animated grad, terminal panel) | Task 12 |
| Author strip | Task 12 |
| Pillar cards (watermark, latest, browse) | Task 12 |
| Featured post | Task 12 |
| Subscribe strip | Task 12 |
| Discoveries section | Task 12 |
| PostCard redesign | Task 8 |
| NoteCard redesign | Task 9 |
| SectionHeading update | Task 10 |
| RichText / prose-body | Task 11 |
| Blog listing page | Task 13 |
| Notes listing page | Task 14 |
| About page | Task 15 |
| Blog detail page | Task 16 |
| Mobile breakpoints | Not in tasks — implement as follow-up after smoke test. Add `@media (max-width: 768px)` rules to `globals.css` for nav stacking, hero single-column, grid single-column. |
| Blink animation | Task 17 |
| Build verification | Task 18 |

**Note on mobile breakpoints:** The plan covers desktop layout. Add responsive CSS to `globals.css` after the smoke test in Task 18 as a separate commit — it does not affect TypeScript types and can be iterated independently.
