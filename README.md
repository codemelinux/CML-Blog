# CML Blog

CodeMeLinux / CML Blog is a personal engineering blog and portfolio built with **Next.js App Router**, **Sanity CMS**, **TypeScript**, and **Tailwind CSS**.

The site focuses on code, intelligence, and systems: Linux-first debugging, practical AI engineering, developer tooling, production field notes, and portfolio work by Benedict O. Ugbaja.

## Features

- Premium dark/light UI with glass surfaces, gradient accents, and active navbar states
- Portfolio-style About page with skills, projects, experience, education, writing, and contact sections
- Blog and notes feeds backed by Sanity, with local seed-content fallback
- Embedded Sanity Studio at `/admin`
- Draft preview routes for Sanity content
- Dynamic sitemap, robots file, and Open Graph image
- Command palette, theme toggle, scroll animations, and social brand icons

## Stack

- **Framework**: Next.js 16 App Router
- **Language**: TypeScript
- **CMS**: Sanity v5
- **Styling**: Tailwind CSS v4 plus CSS custom properties
- **Deployment target**: Vercel

## Project Structure

```txt
app/
  page.tsx                    # Home page
  layout.tsx                  # Root layout, navbar, footer, metadata
  globals.css                 # Global tokens, theme variables, layout styles
  about/
    page.tsx                  # Portfolio About page
    layout.tsx                # About route layout
  admin/[[...tool]]/page.tsx  # Embedded Sanity Studio
  blog/
    page.tsx                  # Blog listing
    [slug]/page.tsx           # Blog post detail
  notes/
    page.tsx                  # Notes / discoveries feed
    [slug]/page.tsx           # Note detail
  tags/page.tsx               # Tag index
  tags/[tag]/page.tsx         # Tag archive
  feed.xml/route.ts           # RSS feed (articles + discoveries)
  studio/[[...tool]]/page.tsx # Legacy Studio redirect
  api/draft-mode/
    enable/route.ts
    disable/route.ts
  opengraph-image.tsx
  sitemap.ts
  robots.ts

components/
  command-palette.tsx
  newsletter-form.tsx
  note-card.tsx
  portfolio-nav.tsx
  post-card.tsx
  rich-text.tsx
  scroll-observer.tsx
  section-heading.tsx
  site-nav-links.tsx
  studio-shell.tsx
  theme-provider.tsx

lib/
  content.ts
  sanity.ts
  site.ts
  types.ts

public/brand/
  Benedict_CV.pdf
  codemelinux-logo.svg
  codemelinux-mark.svg
```

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` and add your Sanity credentials:

   ```bash
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_API_TOKEN=your_read_token
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Open the site:

   ```txt
   http://localhost:3000
   ```

5. Open the CMS:

   ```txt
   http://localhost:3000/admin
   ```

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset name |
| `SANITY_API_TOKEN` | Read token for draft/preview mode |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used for sitemap, metadata, and the RSS feed (falls back to `VERCEL_URL`, then `https://codemelinux.vercel.app`) |

If Sanity is not configured or has no content yet, the site falls back to local seed content.

## Scripts

```bash
npm run dev        # Start local dev server
npm run build      # Create production build
npm run start      # Serve production build locally
npm run typecheck  # Run TypeScript check
npm test           # Check metadata route generation for quoted project paths
```

## Production Build Compatibility

Next.js is pinned to 16.2.4 while `patches/next+16.2.4.patch` fixes an upstream metadata-loader quoting bug. Without the patch, a project path containing an apostrophe, such as `Ben's Blog`, produces invalid JavaScript for robots, sitemap, and Open Graph routes.

The `postinstall` script applies the patch automatically after `npm install` or `npm ci` and fails if it cannot apply. Both CommonJS and ESM loader copies serialize the complete error message as a JavaScript string. Keep install scripts enabled. When upgrading Next.js, check whether the upstream bug is fixed and update or remove the patch together with the version pin. Run `npm test` and `npm run build` to verify it.

## Deployment

The project is designed for Vercel. Configure the environment variables above in Vercel, connect the GitHub repository, and deploy from the main branch.
