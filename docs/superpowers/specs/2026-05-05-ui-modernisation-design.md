# UI Modernisation Design — CodeMeLinux Blog

**Date:** 2026-05-05  
**Status:** Approved  
**Scope:** Full site visual overhaul — globals, layout, components, homepage

---

## 1. Design Direction

**Modern Dark Editorial with Chromatic Rainbow Palette.**

Replace the current terminal/hacker aesthetic (grid overlays, grain texture, stacked gradients, all-monospace fonts) with a premium dark editorial style inspired by Linear, Vercel, and Resend. Keep the developer identity through selective use of monospace and a three-colour neon palette.

---

## 2. Colour System

### Dark mode (default)
| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#020205` | Page background |
| `--cyan` | `#00ffc8` | Code category, active states, open-note links |
| `--purple` | `#a855f7` | Intelligence category, primary CTAs, read links |
| `--magenta` | `#ff4ecd` | Systems category, RSS, share elements |
| `--grad` | `linear-gradient(90deg, #00ffc8, #a855f7, #ff4ecd)` | Wordmark "me", badge borders, CTA buttons |
| `--text` | `#f0f0f0` | Primary text |
| `--muted` | `#9ca3af` | Body copy, descriptions, excerpts |
| `--sub` | `#666` | Dates, meta separators, secondary labels |
| `--border` | `rgba(255,255,255,0.08)` | All card/surface borders |
| `--surface` | `linear-gradient(145deg, rgba(255,255,255,0.052), rgba(255,255,255,0.014))` | Card backgrounds |
| `--gloss` | `0 1px 0 rgba(255,255,255,0.08) inset` | Top-edge gloss on all surfaces |
| `--shadow` | `0 20px 50px rgba(0,0,0,0.5), 0 4px 16px rgba(0,0,0,0.3)` | Card depth shadow |

### Light mode overrides
| Token | Dark | Light |
|-------|------|-------|
| `--bg` | `#020205` | `#f8f8fc` |
| `--cyan` | `#00ffc8` | `#007a5e` (deep teal) |
| `--purple` | `#a855f7` | `#6d28d9` (rich violet) |
| `--magenta` | `#ff4ecd` | `#be185d` (deep rose) |
| `--grad` | cyan→purple→magenta | `#007a5e → #6d28d9 → #be185d` |
| `--text` | `#f0f0f0` | `#0f0f14` |
| `--muted` | `#9ca3af` | `#5a6070` |
| `--surface` | dark glass | `rgba(255,255,255,0.92)` |
| `--shadow` | deep black | soft grey `0 8px 30px rgba(0,0,0,0.08)` |

---

## 3. Typography

| Role | Font | Weight | Notes |
|------|------|--------|-------|
| Headings (h1–h3) | Inter | 700–900 | Tight letter-spacing: `−0.03em` to `−0.04em` |
| Body / descriptions | Inter | 400–500 | Line-height `1.75` |
| Nav links | Inter | 600 | `13px`, no letter-spacing |
| Wordmark | Consolas | 800 | Brand identity, preserved |
| Eyebrows / tags / CTAs | Consolas | 700 | `10–12px`, `0.12–0.16em` letter-spacing |
| Code blocks / terminal | Consolas | 400–700 | All in-code contexts |

**Remove:** `.display` class pointing to Consolas for headings. All `h1`/`h2`/`h3` move to Inter.  
**Load via:** `next/font/google` — `Inter` with weights `400,500,600,700,800,900`.

---

## 4. Background & Noise Removal

**Remove entirely:**
- `body::before` — grid overlay (`linear-gradient` repeating lines)
- `body::after` — scan-line effect
- `.grain` div and class
- `.terminal-panel::before` — inner grid on hero panel

**Replace with:**
- Single ambient glow: `radial-gradient` at top-left (cyan, 9% opacity) + top-right (purple, 9% opacity), `blur(1px)`, fixed position
- Dark mode only — light mode has no background decoration

---

## 5. Glass Surface System

All cards, nav, hero, footer use the same glass surface pattern:

```css
background: linear-gradient(145deg, rgba(255,255,255,0.052) 0%, rgba(255,255,255,0.014) 100%);
border: 1px solid rgba(255,255,255,0.08);
box-shadow:
  0 1px 0 rgba(255,255,255,0.08) inset,  /* top gloss */
  0 20px 50px rgba(0,0,0,0.5),
  0 4px 16px rgba(0,0,0,0.3);
backdrop-filter: blur(20px);
border-radius: 14–20px;
```

Light mode surfaces use `rgba(255,255,255,0.92)` background with softer shadows.

---

## 6. Navigation (`app/layout.tsx`)

**Structure:** `wordmark | nav links | search + RSS + theme toggle`

- **Wordmark:** Consolas 800, `code<me>linux` where `me` has gradient `cyan→purple`
- **Nav links:** Inter 600 13px, colour `var(--muted)`. Hover → `var(--text)` + subtle bg. Active → `var(--text)` bold + cyan dot `::after`
- **Search button:** Inter 500 12px label + Consolas `⌘K` kbd badge. Opens command palette on click.
- **RSS icon:** `◉` glyph, magenta hover
- **Theme toggle:** pill with 🌙 / ☀️ options. Sets `data-theme` on `<html>`. Persisted to `localStorage`.
- **Position:** `sticky top-4 z-20`, glass surface

---

## 7. Homepage Sections (`app/page.tsx`)

### 7a. Hero
- **Badge:** pill with glowing cyan dot + "CODEMELINUX" in Consolas
- **H1:** Inter 900 52px, line-breaks controlled: *"tracks the work between"* / *"terminal output"* / *"and engineering judgment."*
- **"terminal output":** `white-space: nowrap` animated gradient (200% shift, 4s loop)
- **Subtext:** Inter 15px `var(--muted)`, line-height 1.8
- **CTAs:** gradient-border primary button + ghost secondary in purple
- **Right column:** macOS-style terminal panel (dark glass, traffic-light dots, blinking cursor) showing blog mission as live output
- **Bottom edge:** 1.5px rainbow shimmer line
- **Layout:** `grid 1.05fr 0.95fr`, collapses to single column on mobile (terminal panel hidden)

### 7b. Author Strip
- Avatar: gradient border circle with "B" initial
- Name + one-line bio
- Social links: GitHub, X, LinkedIn, RSS (Consolas mono pills)
- Stats: Articles / Notes / Years publishing (right-aligned, separated by border)

### 7c. Pillar Cards (Code / Intelligence / Systems)
- 3-column grid, `gap: 12px`
- Each card: 2px coloured top border + ambient radial glow in corner
- **Top row:** category label (Consolas, coloured) + article count badge
- **Description:** Inter 13px muted
- **Watermark:** large faded character bottom-right (`>_` / `∿` / `#`), opacity 0.07, rises to 0.12 on hover
- **Latest teaser:** divider line + "Latest" eyebrow + most recent post title (Inter 12px)
- **Browse link:** `Browse [Category] →` in category colour, arrow animates on hover

### 7d. Latest Writing Section
- Section header: eyebrow + Inter 800 title + description + "2 new this month" badge (right: "View all →")
- **Featured card:** 2-column (image left / content right). Left: gradient orb + rings visual. Right: Featured badge, category, date, h2, excerpt, tags, read link + share icon.
- **Post grid:** 3 columns. Each card: coloured gradient image with category watermark + reading time pill, body with category/date meta, h3, excerpt, tags, read link.

### 7e. Subscribe Strip
- Rainbow gradient top border
- Left: heading + description. Right: email input + gradient CTA button.

### 7f. Discoveries Section
- Same header pattern as Writing
- 3-column note card grid: date, h3, excerpt, tags, open link + share icon

### 7g. Footer
- 4-column grid: brand (wordmark + bio + social icons) + Writing nav + Explore nav + Connect nav
- Bottom bar: copyright + RSS pill in magenta

---

## 8. Components

### `PostCard` (`components/post-card.tsx`)
- Glass surface, 16px border-radius
- Image area: 140px, coloured gradient per category, category watermark + reading time pill overlay
- Meta: category (coloured, glowing text-shadow) + date separator
- H3: Inter 700, `−0.02em` letter-spacing
- Tags: Consolas 10px, coloured per category with matching border/bg
- Footer row: tags left + "Read →" right, arrow animates on card hover

### `NoteCard` (`components/note-card.tsx`)
- Glass surface, 16px border-radius, no image
- Date (Consolas), h3 (Inter 700), excerpt, tags, footer row: "Open note →" (cyan) + share icon

### `SectionHeading` (`components/section-heading.tsx`)
- Eyebrow: Consolas 10px `var(--sub)`
- Title: Inter 800 28px `−0.03em`
- Description: Inter 14px `var(--muted)`
- Activity badge slot: "N new this month" in cyan

---

## 9. Global Utilities (`app/globals.css`)

```css
.glass { /* surface pattern — see section 5 */ }
.grad-text { /* animated or static rainbow gradient text */ }
.eyebrow { font-family: var(--mono); font-size: 10px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--sub); }
.tag { /* category-coloured pill with # prefix */ }
.fade-up { opacity: 0; transform: translateY(24px); transition: opacity 0.55s ease, transform 0.55s ease; }
.fade-up.visible { opacity: 1; transform: translateY(0); }
```

**Remove:** `.terminal-panel`, `.wordmark`, `.wordmark-me`, `.prose-tech h2::before` / `h3::before` (the `./` prefix), `.terminal-link::before` (the `>_ ` prefix), `.grain`.

---

## 10. Scroll Animations

`IntersectionObserver` with `threshold: 0.12` applied to all `.fade-up` elements. Observer initialised in a `useEffect` in a `ScrollObserver` client component mounted once in `layout.tsx`. Cards stagger via `transition-delay` on nth-child.

---

## 11. Theme Persistence

```ts
// On mount: read localStorage, set data-theme on <html>
// On toggle: set data-theme + write to localStorage
// SSR-safe: default dark, hydrate on client
```

Implemented as a small `ThemeProvider` client component in `layout.tsx`. No flash: inline script in `<head>` reads localStorage and sets `data-theme` before React hydrates.

---

## 12. Command Palette

- Triggered by `⌘K` / `Ctrl+K` or clicking the search button
- Modal: 560px wide, glass surface, rainbow gradient `box-shadow` ring
- Search input at top, fuzzy-filters posts and notes by title/tag
- Keyboard navigation: `↑↓` move selection, `↵` navigates, `Esc` closes
- Sections: "Recent articles", "Navigation" (Writing, Discoveries, About, RSS)
- Implemented as a client component, data sourced from `getLatestPosts()` + `getLatestNotes()`

---

## 13. Mobile Breakpoints

At `max-width: 768px`:
- Nav: stacks, links wrap to second row, search/toggle stay top-right
- Hero: single column, terminal panel hidden
- Pillars: single column stack
- Featured card: image stacks above content
- Post / note grids: single column
- Subscribe strip: vertical stack
- Footer columns: 2-column grid

---

## 14. Files Changed

| File | Change |
|------|--------|
| `app/globals.css` | Full rewrite — new token system, remove noise layers, glass utilities, fade-up, tag, eyebrow |
| `app/layout.tsx` | New nav (search, RSS, theme toggle), new footer (4-col), ThemeProvider, ScrollObserver |
| `app/page.tsx` | New hero (pill badge, terminal panel), author strip, pillar cards v2, featured post, subscribe strip |
| `app/blog/page.tsx` | Section heading update, post grid spacing |
| `app/notes/page.tsx` | Section heading update, note grid spacing |
| `app/about/page.tsx` | Glass surface, Inter headings |
| `components/post-card.tsx` | Full redesign — image watermark, time pill, coloured meta, card footer |
| `components/note-card.tsx` | Glass surface, footer row with share |
| `components/section-heading.tsx` | Inter heading, activity badge prop |
| `components/theme-provider.tsx` | New — client component for dark/light toggle |
| `components/scroll-observer.tsx` | New — IntersectionObserver for fade-up animations |
| `components/command-palette.tsx` | New — ⌘K search modal |
