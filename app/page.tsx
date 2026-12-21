// Developer: Benedict O.
import type { Metadata } from "next";
import Link from "next/link";
import { LandingHeader } from "@/components/landing-header";
import { LandingFooter } from "@/components/landing-footer";
import { LandingSubscribeForm } from "@/components/landing-subscribe-form";
import { getCategoryPillar, getFeaturedPost, getLatestNotes, getLatestPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "CodeMeLinux — Engineering Showcase" },
  description: siteConfig.description
};

// Cover shown when a post has no artwork yet, so showcase cards never render an empty image area
const FALLBACK_COVER =
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80";

// Pillar cards in reading order; Linux Systems is featured (black card) to mirror the design hierarchy
const PILLAR_CARDS = [
  {
    label: "Code Implementations",
    description: "Single-binary Rust and Python CLI tools that make team debugging repeatable.",
    href: "/code",
    glyph: ">_",
    featured: false
  },
  {
    label: "Linux Systems",
    description: "Kernel OOM kills, cgroup v2 throttling, and reading production failures from the terminal up.",
    href: "/linux",
    glyph: "#",
    featured: true
  },
  {
    label: "AI Intelligence",
    description: "Retrieval pipelines, semantic caches, and deterministic eval harnesses for production LLMs.",
    href: "/ai-intelli",
    glyph: "∿",
    featured: false
  },
  {
    label: "Field Discoveries",
    description: "Concise, text-first notes captured straight from live debugging and model serving runs.",
    href: "/notes",
    glyph: "bolt",
    featured: false
  }
] as const;

// Returns a short showcase date such as "Dec 12" for the featured article card
function formatShowcaseDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// Returns the compact reading-time badge such as "8 min" from a full readingTime string
function formatReadBadge(readingTime: string | undefined): string {
  if (!readingTime) return "5 min";
  return readingTime.replace(/\s+read$/, "");
}

// Returns the pillar label (Systems, Code, or Intelligence) for an article category string
function pillarLabelFor(category: string): string {
  const pillar = getCategoryPillar(category);
  return pillar.charAt(0).toUpperCase() + pillar.slice(1);
}

// Renders the home landing page: dark hero with terminal card, stack strip, pillars, two showcases, subscribe banner, and footer
export default async function HomePage() {
  const [featured, allPosts, allNotes] = await Promise.all([
    getFeaturedPost(),
    getLatestPosts(),
    getLatestNotes()
  ]);

  // Second showcase uses the next article's cover when one exists, so both cards show real post artwork
  const secondCover = allPosts[1]?.coverImage ?? FALLBACK_COVER;

  return (
    <div className="min-h-screen bg-ref-white font-body text-ref-black antialiased">

      {/* 1. Dark hero: headline and actions on the left, terminal card centre, author and counts on the right */}
      <section className="landing-hero-glow text-ref-white">
        <LandingHeader
          posts={allPosts.map((p) => ({ slug: p.slug, title: p.title, category: p.category }))}
          notes={allNotes.map((n) => ({ slug: n.slug, title: n.title }))}
        />

        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-6 pb-20 pt-8 lg:grid-cols-12">
          {/* Left: headline, one-line pitch, one primary and one secondary action */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <h1 className="text-balance font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl">
              Engineering judgment from the terminal up
            </h1>
            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              From systems debugging to AI engineering — Linux postmortems, production retrieval pipelines, and repeatable CLI tools.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link href="/blog" className="rounded-full bg-ref-neon px-6 py-3 text-sm font-semibold text-ref-black transition-colors hover:bg-ref-neon-hover">
                Read Latest
              </Link>
              <Link href="/about" className="text-sm font-medium text-white/85 transition-colors hover:text-ref-neon">
                About Benedict →
              </Link>
            </div>
          </div>

          {/* Centre: floating terminal card, the one bright moment in the hero */}
          <div className="flex justify-center lg:col-span-5">
            <div className="w-full max-w-[400px] overflow-hidden rounded-2xl border border-white/15 bg-ref-ink shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-black/40 px-4 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ref-neon" />
                </div>
                <span className="font-mono text-xs text-white/60">codemelinux - focus.sh</span>
              </div>
              <div className="flex flex-col gap-2 p-5 font-mono text-xs leading-relaxed">
                <div><span className="font-bold text-ref-neon">benedict@kl:~$</span> ./publish --focus</div>
                <div className="text-white/70">inputs&nbsp;&nbsp;→ dmesg, /proc/pressure, eval-runs</div>
                <div className="text-white/70">pillars → <span className="text-ref-neon">Code</span> · Intelligence · Systems</div>
                <div className="text-white/70">host&nbsp;&nbsp;&nbsp;&nbsp;→ Kuala Lumpur · Forward-Deployed AI</div>
                {/* Latest article row: reading time comes from the featured post so the card never goes stale */}
                <div className="mt-2 flex items-center justify-between rounded-xl border border-white/10 bg-black/50 p-3">
                  <span className="text-white/80">Latest · {featured?.readingTime ?? "5 min read"}</span>
                  <span className="rounded-full bg-ref-neon px-2.5 py-1 font-mono text-xs font-bold text-ref-black">Live</span>
                </div>
                <div className="flex items-center gap-1 pt-1">
                  <span className="font-bold text-ref-neon">benedict@kl:~$</span>
                  <span className="cursor-blink inline-block h-3.5 w-2 bg-ref-neon" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>

          {/* Right: author line and real content counts */}
          <div className="flex flex-col gap-6 lg:col-span-3">
            <p className="text-sm leading-relaxed text-white/75">
              Published by <strong className="text-white">Benedict Odumegwu Ugbaja</strong>, Forward-Deployed AI Engineer in Kuala Lumpur.
            </p>
            <div className="flex items-center gap-3">
              <img
                src="/brand/codemelinux-mark.svg"
                alt="Benedict Odumegwu Ugbaja"
                className="h-10 w-10 rounded-full border-2 border-ref-neon bg-white object-contain p-1"
              />
              <div className="text-xs">
                <div className="font-semibold text-white">7+ Years Experience</div>
                <div className="text-white/65">Linux &amp; Production AI</div>
              </div>
            </div>
            {/* Counts are wired to the published posts and notes, so they grow with the archive instead of being fixed claims */}
            <div className="flex flex-col gap-4 border-t border-white/10 pt-2 tabular-nums">
              <div>
                <div className="font-display text-3xl font-extrabold text-ref-neon">{allPosts.length}+</div>
                <div className="text-xs text-white/70">Deep-dive engineering articles</div>
              </div>
              <div>
                <div className="font-display text-3xl font-extrabold text-ref-neon">{allNotes.length}+</div>
                <div className="text-xs text-white/70">Short field discoveries</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stack strip: the production topics the writing concentrates on */}
      <section className="border-b border-ref-border bg-ref-white px-6 py-10">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center gap-5 text-center">
          <p className="text-xs font-medium text-ref-muted">Focused on production-grade systems engineering, observability, and applied LLM infrastructure</p>
          <div className="flex flex-wrap items-center justify-center gap-8 font-display text-lg font-bold text-ref-black sm:gap-12">
            <span>Linux Kernel</span>
            <span className="font-mono text-base">eBPF / PSI</span>
            <span>vLLM Serving</span>
            <span className="font-mono text-base">Rust CLI</span>
            <span>RAG Evals</span>
            <span>systemd</span>
          </div>
        </div>
      </section>

      {/* 3. Pillars split: framing copy on the left, discipline cards on the right */}
      <section id="pillars" className="bg-ref-ice px-6 py-20">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-5 lg:col-span-5">
            <span className="inline-block h-1 w-8 bg-ref-black" aria-hidden="true" />
            <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-ref-black">
              Three pillars.<br />One terminal workflow
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-ref-muted">
              Every essay and field note belongs to one of three core disciplines—Code, Intelligence, or Systems—keeping implementation details tied to real production behaviour.
            </p>
            <Link href="/blog" className="rounded-full bg-ref-black px-6 py-3 text-sm font-semibold text-ref-white transition-colors hover:bg-ref-ink">
              Browse Pillars
            </Link>
          </div>

          {/* Card grid: one featured black card, the rest quiet white; icon chips stay neutral hairlines with no tinted tile */}
          <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:col-span-7">
            {PILLAR_CARDS.map((card) => (
              <Link
                key={card.label}
                href={card.href}
                className={card.featured
                  ? "flex flex-col gap-3 rounded-2xl bg-ref-black p-6 text-ref-white shadow-lg transition-colors hover:bg-ref-ink"
                  : "flex flex-col gap-3 rounded-2xl border border-ref-border bg-ref-white p-6 shadow-sm transition-colors hover:border-ref-black/30"}
              >
                {/* Glyph chip: same 40px box and type size on every card, colour only from the text role */}
                <span
                  aria-hidden="true"
                  className={card.featured
                    ? "flex h-10 w-10 items-center justify-center rounded-full border border-white/25 font-mono text-sm font-bold text-ref-neon"
                    : "flex h-10 w-10 items-center justify-center rounded-full border border-ref-border bg-ref-white font-mono text-sm font-bold text-ref-black"}
                >
                  {card.glyph === "bolt" ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                  ) : (
                    card.glyph
                  )}
                </span>
                <h3 className="font-display text-lg font-bold">{card.label}</h3>
                <p className={card.featured ? "text-xs leading-relaxed text-white/75" : "text-xs leading-relaxed text-ref-muted"}>
                  {card.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Alternating showcases: featured article first, production tooling second */}
      <section className="bg-ref-white px-6 py-20">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-24">

          {/* Showcase A: featured post from Sanity (seed fallback), linked to the article page */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="relative flex justify-center lg:col-span-6">
              <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ref-mint" aria-hidden="true" />
              <Link
                href={`/blog/${featured?.slug ?? "reading-linux-failures-from-the-terminal-up"}`}
                className="relative z-10 block w-full max-w-[440px] overflow-hidden rounded-2xl bg-ref-black text-ref-white shadow-xl"
              >
                <img
                  src={featured?.coverImage ?? FALLBACK_COVER}
                  alt={featured?.title ?? "Reading Linux Failures From the Terminal Up"}
                  className="h-44 w-full object-cover"
                />
                <div className="flex items-center justify-between p-5">
                  <div>
                    <span className="font-mono text-xs text-ref-neon">
                      {pillarLabelFor(featured?.category ?? "Systems")} · {formatShowcaseDate(featured?.publishedAt ?? "2026-04-22")}
                    </span>
                    <div className="mt-0.5 font-display text-base font-bold">{featured?.title ?? "Reading Linux Failures From the Terminal Up"}</div>
                  </div>
                  <span className="rounded-full bg-ref-neon px-3 py-1 font-mono text-xs font-bold text-ref-black">
                    {formatReadBadge(featured?.readingTime)}
                  </span>
                </div>
              </Link>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-6">
              <span className="font-mono text-xs font-bold text-ref-muted">Featured deep dive</span>
              <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-ref-black">
                Reading Linux Failures From the Terminal Up
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-ref-muted">
                When dashboards lag behind reality, /proc/pressure, dmesg, and ss isolate cgroup throttling and socket drops in minutes.
              </p>
              <Link
                href={`/blog/${featured?.slug ?? "reading-linux-failures-from-the-terminal-up"}`}
                className="rounded-full bg-ref-black px-6 py-3 text-sm font-semibold text-ref-white transition-colors hover:bg-ref-ink"
              >
                Read Deep Dive
              </Link>
            </div>
          </div>

          {/* Showcase B: production AI and tooling, with the next post's cover as the card image */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="order-2 flex flex-col items-start gap-4 lg:order-1 lg:col-span-6">
              <span className="font-mono text-xs font-bold text-ref-muted">Production AI and tooling</span>
              <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-ref-black">
                Built for production AI &amp; observability
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-ref-muted">
                From deterministic RAG evaluation harnesses to lightweight Rust eBPF daemons, explore the open-source systems behind the writing.
              </p>
              <Link href="/about" className="rounded-full bg-ref-black px-6 py-3 text-sm font-semibold text-ref-white transition-colors hover:bg-ref-ink">
                View Portfolio
              </Link>
            </div>

            <div className="relative order-1 flex justify-center lg:order-2 lg:col-span-6">
              <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ref-mint" aria-hidden="true" />
              <div className="relative z-10 w-full max-w-[440px] overflow-hidden rounded-2xl bg-ref-black text-ref-white shadow-xl">
                <img
                  src={secondCover}
                  alt="AI retrieval pipeline"
                  className="h-44 w-full object-cover"
                />
                <div className="flex items-center justify-between p-5">
                  <div>
                    <span className="font-mono text-xs text-ref-neon">evalgate · psi-watch</span>
                    <div className="mt-0.5 font-display text-base font-bold">41% Lower p95 Latency</div>
                  </div>
                  <span className="rounded-full bg-ref-neon px-3 py-1 font-mono text-xs font-bold text-ref-black">KL · MY</span>
                </div>
              </div>
            </div>
          </div>

          {/* Closing subscribe banner: black panel, mail-app signup form, RSS mentioned in the copy */}
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-ref-black p-8 text-ref-white md:flex-row md:items-center">
            <div className="max-w-md">
              <span className="font-mono text-xs font-bold text-ref-neon">Subscribe</span>
              <h2 className="mt-1 font-display text-2xl font-bold">Monthly engineering dispatches</h2>
              <p className="mt-1 text-xs text-white/75">Receive new articles and field notes by email, or follow the plain RSS feed.</p>
            </div>
            <LandingSubscribeForm />
          </div>
        </div>
      </section>

      {/* 5. Footer */}
      <LandingFooter />
    </div>
  );
}
