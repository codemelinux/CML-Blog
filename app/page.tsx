// Developer: Benedict O.
import type { Metadata } from "next";
import Link from "next/link";
import { LandingHeader } from "@/components/landing-header";
import { LandingFooter } from "@/components/landing-footer";
import { LandingSubscribeForm } from "@/components/landing-subscribe-form";
import { NoteCard } from "@/components/note-card";
import { CompactHero } from "@/components/CompactHero";
import { InspectCommandMoment } from "@/components/inspect-command-moment";
import { getCategoryPillar, getFeaturedPost, getLatestNotes, getLatestPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import "./hero-scrub.css";
import "./landing-showcase.css";

export const metadata: Metadata = {
  title: { absolute: "CodeMeLinux: Linux, code, and practical AI" },
  description: siteConfig.description
};

// Compact topic routes below the reading room, replacing both the old buzzword strip and pillar grid
const TOPIC_PATHWAYS = [
  {
    label: "Code",
    description: "Developer tooling, small scripts, and reading software from the inside out.",
    href: "/code",
    glyph: ">_"
  },
  {
    label: "Linux & Systems",
    description: "Terminal fundamentals, permissions, firewalls, and calm troubleshooting.",
    href: "/linux",
    glyph: "#"
  },
  {
    label: "AI & Intelligence",
    description: "Practical AI workflows, output checks, and choosing the right tool for the task.",
    href: "/ai-intelli",
    glyph: "~/"
  },
  {
    label: "Field notes",
    description: "Short, direct notes pulled from real terminal sessions and quick experiments.",
    href: "/blog?type=note",
    glyph: "[]"
  }
] as const;

// Returns a short editorial date such as "Dec 22" for the featured essay caption
function formatShowcaseDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// Returns the human-readable pillar label for a post category string
function pillarLabelFor(category: string): string {
  const pillar = getCategoryPillar(category);
  return pillar.charAt(0).toUpperCase() + pillar.slice(1);
}

// Returns the compact terminal introduction followed immediately by the reading room.
export default async function HomePage() {
  const [featured, allPosts, allNotes] = await Promise.all([
    getFeaturedPost(),
    getLatestPosts(),
    getLatestNotes()
  ]);

  // Keep the lead essay out of the supporting list so each card offers a fresh read
  const readingList = allPosts.filter((post) => post.slug !== featured?.slug).slice(0, 3);
  const featuredHref = featured ? `/blog/${featured.slug}` : "/blog";
  const featuredTitle = featured?.title ?? "Latest guide";

  return (
    <div className="cml-site cml-showcase">
      <LandingHeader
        posts={allPosts.map((post) => ({ slug: post.slug, title: post.title, category: post.category }))}
        notes={allNotes.map((note) => ({ slug: note.slug, title: note.title }))}
      />
      <main id="main-content" tabIndex={-1}>
        {/* 1. One compact introduction gives readers immediate access to the writing */}
        <CompactHero featuredHref={featuredHref} featuredTitle={featuredTitle} />

        {/* 2. The reading room follows directly, with no pinned stage or scroll delay */}
        <div className="cml-reading-surface">
          <section className="cml-editorial cml-container" aria-labelledby="reading-room">
            {/* Reading room masthead with quiet living dot and self-drawing horizontal rule */}
            <div className="cml-reveal">
              <div className="cml-editorial-masthead cml-reveal-item">
                <div>
                  <p className="cml-editorial-kicker cml-reading-kicker-row">
                    <span className="cml-reading-dot" aria-hidden="true" />
                    <span>The CodeMeLinux journal</span>
                  </p>
                  <h2 id="reading-room">The reading room</h2>
                </div>
                <p>
                  Long reads. Small discoveries.<br />
                  A closer look at how systems work.
                </p>
                <svg className="cml-masthead-rule" viewBox="0 0 1200 2" preserveAspectRatio="none" aria-hidden="true">
                  <line x1="0" y1="1" x2="1200" y2="1" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>

              {/* Lead featured essay spotlight */}
              {featured ? (
                <article className="cml-editorial-lead cml-reveal-item">
                  <div>
                    {featured.coverImage && (
                      <Link href={`/blog/${featured.slug}`} className="cml-editorial-image-link" tabIndex={-1} aria-hidden="true">
                        <img src={featured.coverImage} alt="" className="cml-editorial-image" loading="lazy" />
                      </Link>
                    )}
                    <p className="cml-editorial-caption">
                      {pillarLabelFor(featured.category)} <span aria-hidden="true">/</span>{" "}
                      <time dateTime={featured.publishedAt}>{formatShowcaseDate(featured.publishedAt)}</time>{" "}
                      <span aria-hidden="true">/</span> {featured.readingTime}
                    </p>
                  </div>
                  <div className="cml-editorial-lead-copy">
                    <p className="cml-editorial-kicker">Featured essay</p>
                    <h3><Link href={`/blog/${featured.slug}`}>{featured.title}</Link></h3>
                    <p>{featured.excerpt}</p>
                    <div className="cml-editorial-byline">
                      <span aria-hidden="true">&gt;_</span>
                      <Link href="/about">By Benedict O. Ugbaja</Link>
                    </div>
                    <Link href={`/blog/${featured.slug}`} className="cml-editorial-button">
                      Read the essay <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              ) : (
                <p className="cml-empty">The first essay will appear here when it is published.</p>
              )}
            </div>

            {/* 3. One designed interactive moment wrapped in a static reveal shell so React never wipes is-in */}
            <div className="cml-reveal">
              <InspectCommandMoment />
            </div>

            {/* 4. Numbered reading list beside the single author note */}
            <div className="cml-editorial-columns cml-reveal">
              <section className="cml-reveal-item" aria-labelledby="explore-writing">
                <div className="cml-editorial-heading">
                  <h2 id="explore-writing">Continue exploring</h2>
                  <Link href="/blog">All articles →</Link>
                </div>
                {readingList.length > 0 ? (
                  <div className="cml-editorial-stories">
                    {readingList.map((post, index) => (
                      <article className="cml-editorial-story" key={post.slug}>
                        <span className="cml-editorial-number" aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <p className="cml-editorial-kicker">
                            {pillarLabelFor(post.category)} · {post.readingTime}
                          </p>
                          <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                          <p>{post.excerpt}</p>
                        </div>
                        <Link
                          className="cml-editorial-story-arrow"
                          href={`/blog/${post.slug}`}
                          aria-label={`Read ${post.title}`}
                        >
                          ↗
                        </Link>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="cml-empty">More essays are on the way. Explore the field notes below.</p>
                )}
              </section>

              {/* Single author introduction on the homepage, replacing the removed hero bio column */}
              <aside className="cml-editorial-desk cml-reveal-item" aria-labelledby="behind-writing">
                <span className="cml-editorial-desk-mark" aria-hidden="true">&gt;_</span>
                <p className="cml-editorial-kicker">Behind the writing</p>
                <h2 id="behind-writing">Built in practice.<br />Written to be useful.</h2>
                <p>
                  I am Benedict O. Ugbaja, a software engineer in Kuala Lumpur writing practical notes alongside CodeMe.Linux episodes. I read failures from the terminal up, and I write down the steps that actually helped.
                </p>
                <p>
                  Whether you are learning your first three Linux commands or checking an AI-suggested script before running it, every guide aims to make the next step clearer.
                </p>
                <Link href="/about" className="cml-editorial-link">Meet the engineer →</Link>
              </aside>
            </div>

            {/* 5. Compact topic pathways replacing the old stack strip and oversized pillars grid */}
            <section className="cml-pathways cml-reveal" aria-labelledby="topic-pathways">
              <div className="cml-pathways-head cml-reveal-item">
                <h2 id="topic-pathways">Browse by topic</h2>
                <p>Four focused shelves across the notebook</p>
              </div>
              <div className="cml-pathways-grid">
                {TOPIC_PATHWAYS.map((pathway) => (
                  <Link key={pathway.href} href={pathway.href} className="cml-pathway-item cml-reveal-item">
                    <span className="cml-pathway-glyph" aria-hidden="true">{pathway.glyph}</span>
                    <h3>{pathway.label}</h3>
                    <p>{pathway.description}</p>
                  </Link>
                ))}
              </div>
            </section>

            {/* 6. Latest quick reads from the field */}
            <section className="cml-editorial-notes cml-reveal" aria-labelledby="field-notes">
              <div className="cml-editorial-heading cml-reveal-item">
                <div>
                  <p className="cml-editorial-kicker">Between the essays</p>
                  <h2 id="field-notes">Notes from the field</h2>
                </div>
                <Link href="/blog?type=note">All quick reads →</Link>
              </div>
              {allNotes.length > 0 ? (
                <div className="cml-note-list cml-reveal-item">
                  {allNotes.slice(0, 3).map((note) => (
                    <NoteCard key={note.slug} note={note} headingLevel="h3" />
                  ))}
                </div>
              ) : (
                <p className="cml-empty">New discoveries will be collected here.</p>
              )}
            </section>

            {/* 7. Final dispatch call to action (RSS + honest mailto link) */}
            <section className="cml-editorial-dispatch cml-reveal" aria-labelledby="next-dispatch">
              <div className="cml-reveal-item">
                <p className="cml-editorial-kicker">Keep the thread going</p>
                <h2 id="next-dispatch">The next dispatch</h2>
                <p>
                  New essays and field notes, in your feed reader.<br />
                  No need to keep checking back.
                </p>
              </div>
              <div className="cml-editorial-dispatch-actions cml-reveal-item">
                <a href="/feed.xml" className="cml-editorial-button">
                  Follow via RSS <span aria-hidden="true">→</span>
                </a>
                <LandingSubscribeForm />
                <span>Email requests open your mail app</span>
              </div>
            </section>
          </section>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
