# Pages Dropdown Nav + Category Landing Pages — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rename "Writing" in the navbar to "Pages" with a click-triggered dropdown (Linux / AI Intelli / Code), each linking to a dedicated top-level landing page that filters posts by content pillar.

**Architecture:** Extend `SiteNavLinks` to accept an optional `children` array on `NavItem`; when present, render a click-toggled dropdown instead of a plain link. Three new Next.js page files handle `/linux`, `/ai-intelli`, `/code` using the existing `getPostsByCategory` content helper.

**Tech Stack:** Next.js 16 App Router, TypeScript, React 19, inline styles (no Tailwind on these components), `lib/content.ts` content layer.

---

## File Map

| Action | File | Responsibility |
|---|---|---|
| Modify | `components/site-nav-links.tsx` | Add dropdown support to `NavItem` type and render logic |
| Modify | `app/layout.tsx` | Replace Writing nav item with Pages dropdown config |
| Create | `app/linux/page.tsx` | Linux & Systems landing page |
| Create | `app/ai-intelli/page.tsx` | AI & Intelligence landing page |
| Create | `app/code/page.tsx` | Code landing page |

---

## Task 1: Extend SiteNavLinks with dropdown support

**Files:**
- Modify: `components/site-nav-links.tsx`

- [ ] **Step 1: Replace the file contents with the dropdown-capable version**

Open `components/site-nav-links.tsx` and replace the entire file with:

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";

type NavItem = {
  href?: string;
  label: string;
  children?: { href: string; label: string }[];
};

export function SiteNavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenLabel(null);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenLabel(null);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      className="site-nav-links"
      style={{ display: "flex", gap: "2px", position: "relative" }}
      aria-label="Primary navigation"
    >
      {items.map((item) => {
        if (item.children) {
          const isActive = item.children.some(
            (child) => pathname === child.href || pathname.startsWith(`${child.href}/`)
          );
          const isOpen = openLabel === item.label;

          return (
            <div key={item.label} style={{ position: "relative" }}>
              <button
                onClick={() => setOpenLabel(isOpen ? null : item.label)}
                aria-haspopup="true"
                aria-expanded={isOpen}
                style={{
                  fontFamily: "var(--font-sans, system-ui)",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: isActive ? "var(--text)" : "var(--nav-text)",
                  padding: "6px 13px",
                  borderRadius: "7px",
                  border: isActive
                    ? "1px solid color-mix(in srgb, var(--cyan) 28%, transparent)"
                    : "1px solid transparent",
                  background: isActive
                    ? "linear-gradient(145deg, color-mix(in srgb, var(--cyan) 10%, transparent), color-mix(in srgb, var(--purple) 8%, transparent))"
                    : "transparent",
                  boxShadow: isActive ? "var(--gloss)" : "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  transition: "all 0.15s",
                }}
              >
                {item.label}
                <span
                  style={{
                    fontSize: "9px",
                    opacity: 0.6,
                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.15s",
                    display: "inline-block",
                  }}
                >
                  ▾
                </span>
              </button>

              {isOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "calc(100% + 8px)",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "var(--bg)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    padding: "6px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                    minWidth: "140px",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 2px 8px rgba(0,0,0,0.2)",
                    backdropFilter: "blur(12px)",
                    zIndex: 100,
                  }}
                >
                  {item.children.map((child) => {
                    const childActive =
                      pathname === child.href || pathname.startsWith(`${child.href}/`);
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setOpenLabel(null)}
                        style={{
                          fontFamily: "var(--font-sans, system-ui)",
                          fontSize: "13px",
                          fontWeight: 600,
                          color: childActive ? "var(--text)" : "var(--nav-text)",
                          padding: "7px 12px",
                          borderRadius: "6px",
                          border: childActive
                            ? "1px solid color-mix(in srgb, var(--cyan) 28%, transparent)"
                            : "1px solid transparent",
                          background: childActive
                            ? "linear-gradient(145deg, color-mix(in srgb, var(--cyan) 10%, transparent), color-mix(in srgb, var(--purple) 8%, transparent))"
                            : "transparent",
                          textDecoration: "none",
                          display: "block",
                          transition: "all 0.15s",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        }

        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href!}
            aria-current={isActive ? "page" : undefined}
            style={{
              fontFamily: "var(--font-sans, system-ui)",
              fontSize: "13px",
              fontWeight: 600,
              color: isActive ? "var(--text)" : "var(--nav-text)",
              padding: "6px 13px",
              borderRadius: "7px",
              border: isActive
                ? "1px solid color-mix(in srgb, var(--cyan) 28%, transparent)"
                : "1px solid transparent",
              background: isActive
                ? "linear-gradient(145deg, color-mix(in srgb, var(--cyan) 10%, transparent), color-mix(in srgb, var(--purple) 8%, transparent))"
                : "transparent",
              boxShadow: isActive ? "var(--gloss)" : "none",
              textDecoration: "none",
              transition: "all 0.15s",
            }}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
```

- [ ] **Step 2: Typecheck**

```bash
npm run typecheck
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/site-nav-links.tsx
git commit -m "feat: extend SiteNavLinks to support dropdown nav items"
```

---

## Task 2: Wire Pages dropdown into the layout

**Files:**
- Modify: `app/layout.tsx` lines 28–33

- [ ] **Step 1: Replace the navItems array**

In `app/layout.tsx`, find:

```ts
const navItems = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Writing" },
  { href: "/notes", label: "Discoveries" },
  { href: "/about", label: "About" }
];
```

Replace with:

```ts
const navItems = [
  { href: "/", label: "Home" },
  {
    label: "Pages",
    children: [
      { href: "/linux",     label: "Linux"     },
      { href: "/ai-intelli", label: "AI Intelli" },
      { href: "/code",      label: "Code"      },
    ],
  },
  { href: "/notes", label: "Discoveries" },
  { href: "/about", label: "About" },
];
```

- [ ] **Step 2: Typecheck**

```bash
npm run typecheck
```

Expected: no errors.

- [ ] **Step 3: Smoke-test in the browser**

```bash
npm run dev
```

Open `http://localhost:3000`. Confirm:
- "Writing" is gone; "Pages" appears in the navbar
- Clicking "Pages" opens a dropdown with Linux, AI Intelli, Code
- Clicking outside or pressing Escape closes the dropdown
- The other nav items (Home, Discoveries, About) still work

- [ ] **Step 4: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: replace Writing nav item with Pages dropdown"
```

---

## Task 3: Create the three category landing pages

**Files:**
- Create: `app/linux/page.tsx`
- Create: `app/ai-intelli/page.tsx`
- Create: `app/code/page.tsx`

Each page calls `getPostsByCategory(pillar)` and renders a hero + post grid. The only differences are the pillar value, accent colour, title, and description.

- [ ] **Step 1: Create `app/linux/page.tsx`**

```tsx
import type { Metadata } from "next";
import { PostCard } from "@/components/post-card";
import { getPostsByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Linux & Systems",
  description: "Deep dives into Linux internals, debugging workflows, and the OS-layer knowledge that makes production problems legible.",
};

export default async function LinuxPage() {
  const posts = await getPostsByCategory("systems");

  return (
    <div style={{ marginBottom: "64px" }}>
      <div
        style={{
          marginBottom: "48px",
          paddingBottom: "40px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <p
          className="eyebrow"
          style={{ color: "var(--magenta)", fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}
        >
          Linux &amp; Systems
        </p>
        <h1
          style={{
            fontFamily: "var(--font-sans, system-ui)",
            fontSize: "36px",
            fontWeight: 800,
            color: "var(--text)",
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
            marginTop: "10px",
            marginBottom: "14px",
          }}
        >
          Terminal-level systems thinking.
        </h1>
        <p
          style={{
            fontFamily: "var(--font-sans, system-ui)",
            fontSize: "15px",
            color: "var(--muted)",
            lineHeight: 1.75,
            maxWidth: "580px",
          }}
        >
          Deep dives into Linux internals, debugging workflows, and the OS-layer
          knowledge that makes production problems legible.
        </p>
      </div>

      {posts.length === 0 ? (
        <p
          style={{
            fontFamily: "var(--font-sans, system-ui)",
            fontSize: "14px",
            color: "var(--muted)",
            textAlign: "center",
            padding: "64px 0",
          }}
        >
          No posts here yet — check back soon.
        </p>
      ) : (
        <div
          className="post-grid post-grid-2"
          style={{ display: "grid", gap: "14px", gridTemplateColumns: "repeat(2, 1fr)" }}
        >
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Create `app/ai-intelli/page.tsx`**

```tsx
import type { Metadata } from "next";
import { PostCard } from "@/components/post-card";
import { getPostsByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "AI & Intelligence",
  description: "LLM features, AI systems design, and the engineering decisions that make machine intelligence reliable in production.",
};

export default async function AiIntelliPage() {
  const posts = await getPostsByCategory("intelligence");

  return (
    <div style={{ marginBottom: "64px" }}>
      <div
        style={{
          marginBottom: "48px",
          paddingBottom: "40px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <p
          className="eyebrow"
          style={{ color: "var(--purple)", fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}
        >
          AI &amp; Intelligence
        </p>
        <h1
          style={{
            fontFamily: "var(--font-sans, system-ui)",
            fontSize: "36px",
            fontWeight: 800,
            color: "var(--text)",
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
            marginTop: "10px",
            marginBottom: "14px",
          }}
        >
          Engineering AI systems that hold up.
        </h1>
        <p
          style={{
            fontFamily: "var(--font-sans, system-ui)",
            fontSize: "15px",
            color: "var(--muted)",
            lineHeight: 1.75,
            maxWidth: "580px",
          }}
        >
          LLM features, AI systems design, and the engineering decisions that make
          machine intelligence reliable in production.
        </p>
      </div>

      {posts.length === 0 ? (
        <p
          style={{
            fontFamily: "var(--font-sans, system-ui)",
            fontSize: "14px",
            color: "var(--muted)",
            textAlign: "center",
            padding: "64px 0",
          }}
        >
          No posts here yet — check back soon.
        </p>
      ) : (
        <div
          className="post-grid post-grid-2"
          style={{ display: "grid", gap: "14px", gridTemplateColumns: "repeat(2, 1fr)" }}
        >
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 3: Create `app/code/page.tsx`**

```tsx
import type { Metadata } from "next";
import { PostCard } from "@/components/post-card";
import { getPostsByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Code",
  description: "Developer tooling, small scripts, and the craft decisions that make software easier to build and maintain.",
};

export default async function CodePage() {
  const posts = await getPostsByCategory("code");

  return (
    <div style={{ marginBottom: "64px" }}>
      <div
        style={{
          marginBottom: "48px",
          paddingBottom: "40px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <p
          className="eyebrow"
          style={{ color: "var(--cyan)", fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}
        >
          Code
        </p>
        <h1
          style={{
            fontFamily: "var(--font-sans, system-ui)",
            fontSize: "36px",
            fontWeight: 800,
            color: "var(--text)",
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
            marginTop: "10px",
            marginBottom: "14px",
          }}
        >
          Software craft, from the inside out.
        </h1>
        <p
          style={{
            fontFamily: "var(--font-sans, system-ui)",
            fontSize: "15px",
            color: "var(--muted)",
            lineHeight: 1.75,
            maxWidth: "580px",
          }}
        >
          Developer tooling, small scripts, and the craft decisions that make
          software easier to build and maintain.
        </p>
      </div>

      {posts.length === 0 ? (
        <p
          style={{
            fontFamily: "var(--font-sans, system-ui)",
            fontSize: "14px",
            color: "var(--muted)",
            textAlign: "center",
            padding: "64px 0",
          }}
        >
          No posts here yet — check back soon.
        </p>
      ) : (
        <div
          className="post-grid post-grid-2"
          style={{ display: "grid", gap: "14px", gridTemplateColumns: "repeat(2, 1fr)" }}
        >
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 4: Typecheck all three pages**

```bash
npm run typecheck
```

Expected: no errors.

- [ ] **Step 5: Verify in the browser**

With `npm run dev` running, open each URL and confirm:

| URL | Expected |
|---|---|
| `http://localhost:3000/linux` | "Linux & Systems" hero, magenta eyebrow, posts filtered to systems pillar |
| `http://localhost:3000/ai-intelli` | "AI & Intelligence" hero, purple eyebrow, posts filtered to intelligence pillar |
| `http://localhost:3000/code` | "Code" hero, cyan eyebrow, posts filtered to code pillar |

Also confirm: clicking a dropdown item closes the dropdown and highlights "Pages" as active.

- [ ] **Step 6: Commit**

```bash
git add app/linux/page.tsx app/ai-intelli/page.tsx app/code/page.tsx
git commit -m "feat: add Linux, AI Intelli, and Code category landing pages"
```

---

## Task 4: Final build verification

- [ ] **Step 1: Run production build**

```bash
npm run build
```

Expected: build completes with no errors. Three new routes appear in the output:
- `/linux`
- `/ai-intelli`
- `/code`

- [ ] **Step 2: Commit any fixes if build revealed issues**

If `npm run build` surfaced type or render errors, fix them, then:

```bash
git add -A
git commit -m "fix: resolve build errors from Pages dropdown and landing pages"
```
