// Developer: Benedict O.
import type { Metadata } from "next";
import Link from "next/link";
import { LandingHeader } from "@/components/landing-header";
import { LandingFooter } from "@/components/landing-footer";
import { LandingSubscribeForm } from "@/components/landing-subscribe-form";
import { NoteCard } from "@/components/note-card";
import { getCategoryPillar, getFeaturedPost, getLatestNotes, getLatestPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import "./landing-showcase.css";

export const metadata: Metadata = {
  title: { absolute: "CodeMeLinux: Engineering Showcase" },
  description: siteConfig.description
};

// Pillar cards in reading order; Linux Systems is featured (black card) to mirror the design hierarchy
const PILLAR_CARDS = [
  {
    label: "Code",
    description: "Single-binary Rust and Python CLI tools that make team debugging repeatable.",
    href: "/code",
    glyph: ">_",
    featured: false
  },
  {
    label: "Linux & Systems",
    description: "Kernel OOM kills, cgroup v2 throttling, and reading production failures from the terminal up.",
    href: "/linux",
    glyph: "#",
    featured: true
  },
  {
    label: "AI & Intelligence",
    description: "Retrieval pipelines, semantic caches, and deterministic eval harnesses for production LLMs.",
    href: "/ai-intelli",
    glyph: "∿",
    featured: false
  },
  {
    label: "Field notes",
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

// Returns the pillar label (Systems, Code, or Intelligence) for an article category string
function pillarLabelFor(category: string): string {
  const pillar = getCategoryPillar(category);
  return pillar.charAt(0).toUpperCase() + pillar.slice(1);
}

// Returns the original terminal hero and topic cards followed by an editorial reading section.
export default async function HomePage() {
  const [featured, allPosts, allNotes] = await Promise.all([
    getFeaturedPost(),
    getLatestPosts(),
    getLatestNotes()
  ]);

  // Keep the lead essay out of the supporting list so each recommendation adds a new read.
  const readingList = allPosts.filter((post) => post.slug !== featured?.slug).slice(0, 3);

  return (
    <div className="cml-site cml-showcase">
      <LandingHeader
        posts={allPosts.map((post) => ({ slug: post.slug, title: post.title, category: post.category }))}
        notes={allNotes.map((note) => ({ slug: note.slug, title: note.title }))}
      />
      <main id="main-content" tabIndex={-1}>

      {/* 1. Dark hero: headline and actions on the left, terminal card centre, author and counts on the right */}
      <section className="landing-hero-glow text-ref-white">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-5 pb-16 pt-6 sm:px-6 lg:grid-cols-12 lg:pb-20 lg:pt-8">
          {/* Left: headline, one-line pitch, one primary and one secondary action */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <h1 className="text-balance font-display text-[32px] font-extrabold leading-[1.12] tracking-tight sm:text-5xl sm:leading-[1.06]">
              Engineering judgment from the terminal up
            </h1>
            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              From systems debugging to AI engineering: Linux postmortems, production retrieval pipelines, and repeatable CLI tools.
            </p>
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link href="/blog" className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-ref-neon px-6 py-3 text-sm font-semibold text-ref-black transition-colors hover:bg-ref-neon-hover">
                Browse articles
              </Link>
              <Link href="/about" className="inline-flex min-h-[44px] items-center justify-center text-sm font-medium text-white/85 transition-colors hover:text-ref-neon sm:justify-start">
                About Benedict O. Ugbaja →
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
              <div className="cml-terminal-lines flex flex-col gap-2 p-5 font-mono text-xs leading-relaxed">
                <div><span className="font-bold text-ref-neon">benedict@kl:~$</span> ./publish --focus</div>
                <div className="text-white/70">inputs&nbsp;&nbsp;→ dmesg, /proc/pressure, eval-runs</div>
                <div className="text-white/70">pillars → <span className="text-ref-neon">Code</span> · Intelligence · Systems</div>
                <div className="text-white/70">host&nbsp;&nbsp;&nbsp;&nbsp;→ Kuala Lumpur · Forward-Deployed AI</div>
                {/* Latest article row: reading time comes from the featured post so the card never goes stale */}
                <Link href={featured ? `/blog/${featured.slug}` : "/blog"} className="cml-terminal-latest mt-2 rounded-xl border border-white/10 bg-black/50 p-3">
                  <span className="text-white/65">Featured · {featured?.readingTime ?? "Articles"}</span>
                  <span className="mt-2 block font-semibold text-white">{featured?.title ?? "Explore the engineering notebook"} →</span>
                </Link>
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
              Published by <strong className="text-white">Benedict O. Ugbaja</strong>, Forward-Deployed AI Engineer in Kuala Lumpur.
            </p>
            <div className="flex items-center gap-3">
              <img
                src="/brand/codemelinux-mark.svg"
                alt="Benedict O. Ugbaja"
                className="h-10 w-10 rounded-full border-2 border-ref-neon bg-white object-contain p-1"
              />
              <div className="text-xs">
                <div className="font-semibold text-white">7+ Years Experience</div>
                <div className="text-white/65">Linux &amp; Production AI</div>
              </div>
            </div>
            {/* Counts are wired to the published posts and notes, so they grow with the archive instead of being fixed claims */}
            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 tabular-nums lg:flex lg:flex-col">
              <div>
                <Link href="/blog" className="inline-block py-1 font-display text-3xl font-extrabold text-ref-neon">{allPosts.length}</Link>
                <div className="text-xs text-white/70">Deep-dive engineering articles</div>
              </div>
              <div>
                <Link href="/blog?type=note" className="inline-block py-1 font-display text-3xl font-extrabold text-ref-neon">{allNotes.length}</Link>
                <div className="text-xs text-white/70">Quick reads</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stack strip: the production topics the writing concentrates on */}
      <section className="border-b border-ref-border bg-ref-white px-5 py-8 sm:px-6 lg:py-10">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center gap-5 text-center">
          <p className="text-xs font-medium text-ref-muted">Focused on production-grade systems engineering, observability, and applied LLM infrastructure</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 font-display text-base font-bold text-ref-black sm:gap-x-12 sm:text-lg">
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
      <section id="pillars" className="bg-ref-ice px-5 py-14 sm:px-6 lg:py-20">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start gap-5 lg:col-span-5">
            <span className="inline-block h-1 w-8 bg-ref-black" aria-hidden="true" />
            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ref-black sm:text-4xl">
              Three pillars.<br />One terminal workflow
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-ref-muted">
              Every essay and field note belongs to one of three core disciplines (Code, Intelligence, or Systems), keeping implementation details tied to real production behaviour.
            </p>
            <Link href="/blog" className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-ref-black px-6 py-3 text-sm font-semibold text-ref-white transition-colors hover:bg-ref-ink">
              All articles
            </Link>
          </div>

          {/* Card grid: one featured black card, the rest quiet white; icon chips stay neutral hairlines with no tinted tile */}
          <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:col-span-7">
            {PILLAR_CARDS.map((card) => (
              <Link
                key={card.label}
                href={card.href}
                className={card.featured
                  ? "flex flex-col gap-3 rounded-2xl bg-ref-black p-5 text-ref-white shadow-lg transition-colors hover:bg-ref-ink sm:p-6"
                  : "flex flex-col gap-3 rounded-2xl border border-ref-border bg-ref-white p-5 shadow-sm transition-colors hover:border-ref-black/30 sm:p-6"}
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

      {/* The editorial section starts with one lead essay, then offers shorter routes into the archive. */}
      <section className="cml-editorial cml-container" aria-labelledby="reading-room">
        <div className="cml-editorial-masthead">
          <div><p className="cml-editorial-kicker">The CodeMeLinux journal</p><h2 id="reading-room">The reading room</h2></div>
          <p>Long reads. Small discoveries.<br />A closer look at how systems work.</p>
        </div>

        {featured ? (
          <article className="cml-editorial-lead">
            {/* A single large image and an uninterrupted headline replace the duplicated article card. */}
            <div>
              {featured.coverImage && <Link href={`/blog/${featured.slug}`} className="cml-editorial-image-link" tabIndex={-1} aria-hidden="true"><img src={featured.coverImage} alt="" className="cml-editorial-image" loading="lazy" /></Link>}
              <p className="cml-editorial-caption">{pillarLabelFor(featured.category)} <span aria-hidden="true">/</span> <time dateTime={featured.publishedAt}>{formatShowcaseDate(featured.publishedAt)}</time> <span aria-hidden="true">/</span> {featured.readingTime}</p>
            </div>
            <div className="cml-editorial-lead-copy">
              <p className="cml-editorial-kicker">Featured essay</p>
              <h3><Link href={`/blog/${featured.slug}`}>{featured.title}</Link></h3>
              <p>{featured.excerpt}</p>
              <div className="cml-editorial-byline"><span aria-hidden="true">&gt;_</span><Link href="/about">By Benedict O. Ugbaja</Link></div>
              <Link href={`/blog/${featured.slug}`} className="cml-editorial-button">Read the essay <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        ) : <p className="cml-empty">The first essay will appear here when it’s published.</p>}

        <div className="cml-editorial-columns">
          <section aria-labelledby="explore-writing">
            <div className="cml-editorial-heading"><h2 id="explore-writing">Continue exploring</h2><Link href="/blog">All articles →</Link></div>
            {readingList.length > 0 ? <div className="cml-editorial-stories">{readingList.map((post, index) => (
              <article className="cml-editorial-story" key={post.slug}>
                <span className="cml-editorial-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div><p className="cml-editorial-kicker">{pillarLabelFor(post.category)} · {post.readingTime}</p><h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.excerpt}</p></div>
                <Link className="cml-editorial-story-arrow" href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>↗</Link>
              </article>
            ))}</div> : <p className="cml-empty">More essays are on the way. Explore the field notes below.</p>}
          </section>

          {/* Author context has its own quiet column, rather than another competing promotional showcase. */}
          <aside className="cml-editorial-desk" aria-labelledby="behind-writing">
            <span className="cml-editorial-desk-mark" aria-hidden="true">&gt;_</span>
            <p className="cml-editorial-kicker">Behind the writing</p>
            <h2 id="behind-writing">Built in practice.<br />Written to be useful.</h2>
            <p>I’m Benedict O. Ugbaja, a full-stack engineer and AI systems builder in Kuala Lumpur. These essays come from working across Linux systems, production AI, and the tools that connect them.</p>
            <p>From RAG evaluation harnesses to small debugging tools, the aim is the same: make the next problem easier to understand.</p>
            <Link href="/about" className="cml-editorial-link">Meet the engineer →</Link>
          </aside>
        </div>

        <section className="cml-editorial-notes" aria-labelledby="field-notes">
          <div className="cml-editorial-heading"><div><p className="cml-editorial-kicker">Between the essays</p><h2 id="field-notes">Notes from the field</h2></div><Link href="/blog?type=note">All quick reads →</Link></div>
          {allNotes.length > 0 ? <div className="cml-note-list">{allNotes.slice(0, 3).map((note) => <NoteCard key={note.slug} note={note} headingLevel="h3" />)}</div> : <p className="cml-empty">New discoveries will be collected here.</p>}
        </section>

        <section className="cml-editorial-dispatch" aria-labelledby="next-dispatch">
          <div><p className="cml-editorial-kicker">Keep the thread going</p><h2 id="next-dispatch">The next dispatch.</h2><p>New essays and field notes, in your feed reader.<br />No need to keep checking back.</p></div>
          <div className="cml-editorial-dispatch-actions"><a href="/feed.xml" className="cml-editorial-button">Follow via RSS <span aria-hidden="true">→</span></a><LandingSubscribeForm /><span>Email requests open your mail app</span></div>
        </section>
      </section>
      </main>
      <LandingFooter />
    </div>
  );
}
