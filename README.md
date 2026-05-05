# CodeMeLinux

A terminal-styled tech blog built with **Next.js App Router**, **Sanity CMS**, and **Tailwind CSS**, deployed on Vercel.

CodeMeLinux focuses on code, intelligence, and systems: Linux-first debugging, practical AI engineering, developer tools, and production field notes.

## Stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **CMS**: Sanity v5 with embedded Studio at `/studio`
- **Styling**: Tailwind CSS v4
- **Deployment**: Vercel

## Project Structure

```txt
app/
  page.tsx                    # Home: brand hero, mission panel, latest writing, notes strip
  layout.tsx                  # Root layout with CodeMeLinux metadata and navigation
  blog/
    page.tsx                  # All posts listing
    [slug]/page.tsx           # Individual post page
  notes/
    page.tsx                  # Notes / discoveries feed
    [slug]/page.tsx           # Individual note page
  tags/[tag]/page.tsx         # Tag archive
  about/page.tsx              # About page
  studio/[[...tool]]/page.tsx # Embedded Sanity Studio
  api/draft-mode/
    enable/route.ts           # Draft preview enable
    disable/route.ts          # Draft preview disable
  opengraph-image.tsx         # Dynamic OG image
  sitemap.ts                  # Auto-generated sitemap
  robots.ts                   # robots.txt

components/
  post-card.tsx
  note-card.tsx
  rich-text.tsx
  section-heading.tsx
  studio-shell.tsx

lib/
  sanity.ts
  content.ts                  # Local CodeMeLinux sample content
  types.ts
  site.ts

public/brand/
  codemelinux-logo.svg
  codemelinux-mark.svg
```

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy the example env file and fill in your Sanity credentials:
   ```bash
   cp .env.example .env.local
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

5. Open [http://localhost:3000/studio](http://localhost:3000/studio) to access the CMS when Sanity credentials are configured.

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Your Sanity project ID |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset name |
| `SANITY_API_TOKEN` | Read token for draft/preview mode |

The site currently ships with local sample content so it renders without a live Sanity connection.

## Scripts

```bash
npm run dev        # Start dev server
npm run build      # Production build
npm run start      # Serve production build locally
npm run lint       # ESLint
npm run typecheck  # TypeScript check
```
