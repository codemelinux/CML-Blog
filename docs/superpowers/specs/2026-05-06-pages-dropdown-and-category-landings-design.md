# Design: Pages Dropdown Nav + Category Landing Pages

**Date:** 2026-05-06  
**Status:** Approved

---

## Overview

Rename the "Writing" navbar item to "Pages" and turn it into a click-triggered dropdown with three subcategories — Linux, AI Intelli, and Code — each linking to a dedicated top-level landing page that filters posts by content pillar.

---

## Nav Changes

### `NavItem` type (in `components/site-nav-links.tsx`)

Extend to support optional dropdown children:

```ts
type NavItem = {
  href?: string;
  label: string;
  children?: { href: string; label: string }[];
};
```

When `children` is present, render a dropdown button instead of a `<Link>`. When `href` is absent (Pages), clicking the label only toggles the dropdown.

### `navItems` (in `app/layout.tsx`)

Replace:
```ts
{ href: "/blog", label: "Writing" }
```
With:
```ts
{
  label: "Pages",
  children: [
    { href: "/linux",     label: "Linux"     },
    { href: "/ai-intelli", label: "AI Intelli" },
    { href: "/code",      label: "Code"      },
  ]
}
```

### Dropdown behaviour

- **Trigger:** click on "Pages" label (chevron indicator)
- **Close:** click outside, press Escape, or navigate to a child link
- **Active state:** "Pages" item highlights when the current path starts with `/linux`, `/ai-intelli`, or `/code`
- **Accessibility:** `aria-haspopup="true"`, `aria-expanded`, focus-trap-free (dropdown items are normal tab stops)
- **Styling:** matches existing nav pill styles; dropdown panel uses `glass` + existing CSS variables (`--bg`, `--border`, `--cyan`, `--purple`)

---

## Category Landing Pages

Three new pages at the top level, each following the same structure:

| Route | File | Pillar | Heading |
|---|---|---|---|
| `/linux` | `app/linux/page.tsx` | `"systems"` | Linux & Systems |
| `/ai-intelli` | `app/ai-intelli/page.tsx` | `"intelligence"` | AI & Intelligence |
| `/code` | `app/code/page.tsx` | `"code"` | Code |

### Page structure (each)

1. **Hero section** — large category title, one-line tagline, accent color matching the pillar
2. **Post grid** — calls `getPostsByCategory(pillar)` from `lib/content.ts`; renders existing `PostCard` components
3. **Empty state** — short message if no posts match yet
4. **SEO metadata** — `export const metadata` with category-specific title/description

### Pillar → accent colour mapping

| Pillar | Primary accent |
|---|---|
| systems (Linux) | `var(--cyan)` |
| intelligence (AI) | `var(--purple)` |
| code (Code) | `var(--magenta)` |

---

## Files Changed / Created

| Action | File |
|---|---|
| Modified | `components/site-nav-links.tsx` |
| Modified | `app/layout.tsx` |
| Created | `app/linux/page.tsx` |
| Created | `app/ai-intelli/page.tsx` |
| Created | `app/code/page.tsx` |

No new dependencies. No changes to `lib/content.ts` — `getPostsByCategory` already covers all three pillars.

---

## Out of Scope

- Mobile hamburger / responsive nav (existing nav already collapses via CSS)
- Hover-based dropdown (click only, consistent with touch devices)
- Nested sub-subcategories
- Changes to `/blog` page or other existing routes
