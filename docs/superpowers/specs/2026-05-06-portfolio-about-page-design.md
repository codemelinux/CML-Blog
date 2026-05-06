# Portfolio / About Page — Design Spec
**Date:** 2026-05-06
**Status:** Approved by user

---

## Goal

Replace the static `/about` page with a full portfolio that showcases Benedict's identity, skills, projects, experience, and education — styled to match the existing blog design system exactly.

---

## Layout

Two-column grid inside `app/about/page.tsx`:

```
[ 200px sticky sidebar ] [ flex-1 scrollable content ]
```

- **Sidebar**: `position: sticky; top: 96px; height: calc(100vh - 120px); overflow-y: auto`
  - Name + role
  - Section anchor links (Hero, Skills, Projects, Education, Writing, Contact)
  - Download CV button at the bottom linking to `/brand/Benedict_CV.pdf`
- **Content**: all sections stack vertically, full width

Two files total. `app/about/page.tsx` is a server component (calls `getLatestPosts(3)` for the Writing section). The sticky sidebar nav needs scroll tracking, so it extracts into a small `components/portfolio-nav.tsx` client component — everything else stays in the page file.

---

## Design System Adherence

All styling follows existing tokens and classes — no new CSS:

| Element | How it maps |
|---|---|
| Cards / section containers | `.glass` className |
| Section labels | `.eyebrow` className (monospace, uppercase, `--sub`) |
| Skill / stack chips | `.tag`, `.tag-cyan`, `.tag-purple`, `.tag-magenta` |
| Gradient text (name) | `.grad-text-anim` |
| Scroll animations | `.fade-up` + `visible-static` where needed |
| Accent colours | `var(--cyan)`, `var(--purple)`, `var(--magenta)`, `var(--grad)` |
| Font: labels/eyebrows | `var(--mono)` |
| Font: headings/body | `var(--font-sans, system-ui)` |
| Borders | `1px solid var(--border)` |
| Muted text | `var(--muted)`, `var(--sub)` |
| Gradient top border on cards | `background: var(--grad)` 2px strip |

---

## Sections (top to bottom)

### 1. Hero
- Avatar circle with gradient background + "B" initial
- Name: `Benedict Odumegwu Ugbaja` with `.grad-text-anim`
- Role: `Forward-Deployed AI Engineer · Kuala Lumpur, Malaysia`
- Bio (from CV summary): 2-sentence version
- Two buttons: `View Projects` (smooth scroll to #projects) + `↓ Download CV` (link to `/brand/Benedict_CV.pdf`)
- Badges row: `🐧 Linux-first`, `🤖 LLM Systems`, `⚙ Backend Engineering`, `🔗 RAG Pipelines`, `📱 Android Dev` — use `.tag` variants

### 2. Skills
Three labelled groups using `.eyebrow` + `.tag` chips:
- **Languages**: Python, JavaScript, TypeScript, PHP, Java, R, HTML5/CSS3
- **AI / Data**: PyTorch, HuggingFace, RAG Pipelines, LLM Production, Prompt Orchestration, Pandas, NumPy, Cloud (AWS/GCP), Codex Agentic Coding, Agents & Automated Tasks
- **Frameworks & Tools**: FastAPI, ReactJS, Next.js, Android SDK, Firebase/Firestore, Linux, Android Studio

### 3. Projects
2-column grid of `glass` cards. Each card:
- 2px top gradient border strip (`var(--grad)`)
- Project name (bold, `--text`)
- Description (1 sentence, `--muted`)
- Stack chips (`.tag-cyan` or `.tag-purple`)
- Links: GitHub button + optional Live button

Projects:
| Name | Description | Stack | Links |
|---|---|---|---|
| Chorister TimeTable | Choir planning — rosters, songs, prayer assignments, ratings | FastAPI, PostgreSQL, JS/HTML/CSS | GitHub |
| JeyLux | Travel blog platform with custom admin panel | Next.js, React, TipTap, Vercel KV | GitHub + jey-lux.vercel.app |
| LLM Personal GPT | GPT model training & inference framework with GUI | Python, PyTorch, HuggingFace, Tkinter | GitHub |
| ChoreApp | Office chore assignment with calendar & team management | FastAPI, SQLite, Bootstrap, FullCalendar | GitHub |

### 4. Education
2-column grid of `glass` cards:
1. Postgraduate Certificate in Software Engineering — HELP University, KL | Mar 2019–Aug 2019 · CGPA 3.10
2. Bachelor of Information Technology (Hons) — HELP University, KL | Jan 2014–Dec 2018

### 6. Recent Writing
Calls `getLatestPosts(3)` (already available). Renders 3 post entries as simple rows: gradient dot + title + meta (category · date · reading time) + `Read →` link to `/blog/[slug]`. Matches existing `PostCard` visual language but in a compact list format.

### 7. Contact
2×2 grid of `glass` items: Email, GitHub, LinkedIn, Location.
- Email: `benblue47@gmail.com`
- GitHub: `github.com/codemelinux`
- LinkedIn: from `siteConfig.socials.linkedin`
- Location: `Kuala Lumpur, Malaysia`

---

## Sidebar Nav

Section anchor links scroll smoothly to each section. Active state: `color: var(--purple)`, subtle background. Implemented with a `"use client"` component (`PortfolioNav`) that listens to scroll via `IntersectionObserver` to highlight the current section.

CV download button at the bottom: gradient border pill, links to `/brand/Benedict_CV.pdf` with `target="_blank"`.

---

## Files Changed

| File | Change |
|---|---|
| `app/about/page.tsx` | Full rewrite — portfolio layout |
| `components/portfolio-nav.tsx` | New — client component for sticky sidebar active-link tracking |

---

## Out of Scope

- No new CSS files
- No Sanity integration for portfolio data (hardcoded)
- No contact form (just mailto link)
- Mobile responsive layout (sidebar collapses to top nav) is a follow-up
