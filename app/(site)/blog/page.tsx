// Developer: Benedict O.
import type { Metadata } from "next";
import Link from "next/link";
import { PostCard } from "@/components/post-card";
import { NoteCard } from "@/components/note-card";
import { SectionHeading } from "@/components/section-heading";
import { Pagination } from "@/components/Pagination";
import { countNewThisMonth, getCategoryPillar, getLatestNotes, getLatestPosts, type Pillar } from "@/lib/content";
import { ARTICLE_PAGE_SIZE, NOTE_PAGE_SIZE, paginate, parsePageParam } from "@/lib/pagination";
import { TOPICS } from "@/lib/siteNavigation";
import type { Note } from "@/lib/types";

export const metadata: Metadata = {
  title: "Articles",
  description: "Systems debugging, AI engineering, Linux tooling, and technical deep dives, plus short quick reads from the field."
};

// Prompt glyphs per topic slot, matching the marks used on the home page pillars; unknown future topics fall back to the prompt
const TOPIC_GLYPHS: Record<string, string> = {
  code: ">_",
  systems: "#",
  intelligence: "∿"
};

// Writing-type filter: articles are the topic-organised deep dives, quick reads are the short field notes, all shows both
const TYPE_FILTERS = [
  { value: "all", label: "All writing" },
  { value: "article", label: "Articles" },
  { value: "note", label: "Quick reads" }
] as const;

type TypeFilter = (typeof TYPE_FILTERS)[number]["value"];

// Stream topic filters are derived from TOPICS so a new topic appears here automatically, with no page edits
const TOPIC_FILTERS: { value: Pillar | "all"; label: string }[] = [
  // "All topics" (not "All writing") so the topic row never repeats the type row's first chip
  { value: "all", label: "All topics" },
  ...TOPICS.map((topic) => ({ value: topic.pillar, label: topic.label }))
];

// Validates the ?type= param so a junk value falls back to showing all writing
function parseType(value: string | undefined): TypeFilter {
  return TYPE_FILTERS.some((filter) => filter.value === value) ? (value as TypeFilter) : "all";
}

// Validates the ?category= param against the known topics so a junk value falls back to showing everything
function parsePillar(value: string | undefined): Pillar | "all" {
  return TOPIC_FILTERS.some((filter) => filter.value === value) ? (value as Pillar | "all") : "all";
}

// Groups notes into month buckets in publish order so quick reads read as a chronological log, newest month first
function groupNotesByMonth(notes: Note[]): { label: string; items: Note[] }[] {
  const groups: { label: string; items: Note[] }[] = [];
  for (const note of notes) {
    const date = new Date(note.publishedAt);
    const label = date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    const last = groups[groups.length - 1];
    // Consecutive notes in the same month extend the current bucket instead of opening a duplicate heading
    if (last && last.label === label) {
      last.items.push(note);
    } else {
      groups.push({ label, items: [note] });
    }
  }
  return groups;
}

// Renders the single writing archive: topic slots for articles, a type filter (all / articles / quick reads), then the matching stream
export default async function BlogPage({ searchParams }: { searchParams: Promise<{ category?: string; type?: string; page?: string }> }) {
  const { category, type, page } = await searchParams;
  const active = parsePillar(category);
  const activeType = parseType(type);
  const requestedPage = parsePageParam(page);
  const [allPosts, allNotes] = await Promise.all([getLatestPosts(), getLatestNotes()]);

  // Article views honour the topic filter; quick reads have no topics and always show the full log
  const posts = active === "all" ? allPosts : allPosts.filter((post) => getCategoryPillar(post.category) === active);
  const activeLabel = TOPIC_FILTERS.find((filter) => filter.value === active)?.label ?? "All writing";
  // Both streams paginate with the one ?page= param; article cards are tall so six fill a page, compact note rows take ten
  const articlePage = paginate(posts, requestedPage, ARTICLE_PAGE_SIZE);
  const notePage = paginate(allNotes, requestedPage, NOTE_PAGE_SIZE);
  const noteGroups = groupNotesByMonth(notePage.pageItems);

  // Builds a type-filter URL that keeps the topic filter for article views and drops it for quick reads, which have no topics
  function typeHref(target: TypeFilter): string {
    if (target === "note") return "/blog?type=note";
    if (target === "article") return active === "all" ? "/blog?type=article" : `/blog?type=article&category=${active}`;
    return active === "all" ? "/blog" : `/blog?category=${active}`;
  }

  // Builds a topic-filter URL that keeps the current writing-type view (all-writing links omit the type param)
  function topicHref(value: Pillar | "all"): string {
    if (activeType === "article") return value === "all" ? "/blog?type=article" : `/blog?type=article&category=${value}`;
    return value === "all" ? "/blog" : `/blog?category=${value}`;
  }

  // Builds a pager URL that keeps the active type/topic filters; page 1 omits the param so the canonical first page stays clean
  function pageHref(target: number): string {
    const params = new URLSearchParams();
    if (activeType !== "all") params.set("type", activeType);
    if (activeType !== "note" && active !== "all") params.set("category", active);
    if (target > 1) params.set("page", String(target));
    const query = params.toString();
    return query ? `/blog?${query}` : "/blog";
  }

  // Stream count line per type, so the heading always states exactly what is being shown
  const streamCount =
    activeType === "note"
      ? `${allNotes.length} ${allNotes.length === 1 ? "quick read" : "quick reads"}`
      : activeType === "article"
        ? `${posts.length} ${posts.length === 1 ? "article" : "articles"}`
        : `${allPosts.length} articles · ${allNotes.length} quick reads`;

  return (
    <div className="pt-12">
      <SectionHeading
        eyebrow="The archive"
        title="Articles"
        description="Practical deep dives into Linux systems, developer tools, and AI engineering. Choose a subject or explore the latest writing."
        newCount={countNewThisMonth([...allPosts, ...allNotes])}
      />

      {/* Browse by topic: one slot per TOPICS entry with its article count and latest piece; hidden in quick-reads view, which has no topics */}
      {activeType !== "note" && (
        <section aria-labelledby="browse-topics">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <h2 id="browse-topics" className="font-display text-2xl font-extrabold tracking-tight text-ref-black">Browse by topic</h2>
            <p className="hidden font-mono text-xs text-ref-muted sm:block">Start with a subject, or filter the stream below</p>
          </div>
          <div className="cml-topic-cards grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TOPICS.map((topic) => {
              // Slot contents come from the archive itself, so counts and latest stay correct as topics grow
              const topicPosts = allPosts.filter((post) => getCategoryPillar(post.category) === topic.pillar);
              const latest = topicPosts[0];
              const isFiltered = active === topic.pillar;
              return (
                <Link
                  key={topic.pillar}
                  href={topic.href}
                  className={`flex flex-col gap-3 rounded-2xl border bg-ref-white p-5 shadow-sm transition-colors hover:border-ref-black/30 ${isFiltered ? "border-ref-black" : "border-ref-border"}`}
                >
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-ref-border font-mono text-sm font-bold text-ref-black"
                  >
                    {TOPIC_GLYPHS[topic.pillar] ?? ">_"}
                  </span>
                  <span className="font-display text-lg font-bold text-ref-black">{topic.label}</span>
                  <span className="text-sm leading-relaxed text-ref-muted">{topic.description}</span>
                  {/* Latest piece and count pin to the card foot so slots align across the row */}
                  <span className="mt-auto flex flex-col gap-2 pt-4">
                    {latest && (
                      <span className="block truncate text-xs text-ref-muted">
                        Latest: <span className="font-semibold text-ref-black">{latest.title}</span>
                      </span>
                    )}
                    <span className="flex items-center justify-between">
                      <span className="font-mono text-xs tabular-nums text-ref-muted">
                        {topicPosts.length} {topicPosts.length === 1 ? "article" : "articles"}
                      </span>
                      <span className="text-sm font-bold text-ref-black">Explore →</span>
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Writing stream: type filter first, then the article topic filter (article views only), then the matching listing */}
      <section aria-labelledby="latest-writing" className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ref-border pb-4">
          <h2 id="latest-writing" className="font-display text-2xl font-extrabold tracking-tight text-ref-black">Latest writing</h2>
          <p className="font-mono text-xs tabular-nums text-ref-muted">{streamCount}</p>
        </div>

        {/* Type chips switch between the full archive, articles only, and quick reads only */}
        <div className="cml-filter-row cml-filter-row--type mb-3 mt-5" role="group" aria-label="Filter by writing type">
          {TYPE_FILTERS.map((filter) => {
            const isActive = filter.value === activeType;
            return (
              <Link
                key={filter.value}
                href={typeHref(filter.value)}
                aria-current={isActive ? "true" : undefined}
                className={isActive ? "cml-filter-chip is-active" : "cml-filter-chip"}
              >
                {filter.label}
              </Link>
            );
          })}
        </div>

        {/* Topic chips filter the article stream in place; hidden for quick reads, which are organised by date instead */}
        {activeType !== "note" && (
          <div className="cml-filter-row cml-filter-row--topic mb-8" role="group" aria-label="Filter articles by topic">
            {TOPIC_FILTERS.map((filter) => {
              const isActive = filter.value === active;
              return (
                <Link
                  key={filter.value}
                  href={topicHref(filter.value)}
                  aria-current={isActive ? "true" : undefined}
                  className={isActive ? "cml-filter-chip is-active" : "cml-filter-chip"}
                >
                  {/* Same prompt marks as the topic cards above, so the buttons read as switches for those slots; "all" takes the * glob */}
                  <span aria-hidden="true" className="cml-filter-glyph">{TOPIC_GLYPHS[filter.value] ?? "*"}</span>
                  {filter.label}
                </Link>
              );
            })}
          </div>
        )}

        {/* Quick-reads view: the chronological log grouped by month, no topic chrome */}
        {activeType === "note" && (
          allNotes.length === 0 ? (
            <p className="cml-empty">No quick reads published yet.</p>
          ) : (
            <>
              {/* Month groups are built from this page's slice only, so a month can continue across the pager */}
              {noteGroups.map((group) => (
                <section key={group.label} aria-label={group.label} className="mt-10">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-extrabold tracking-tight text-ref-black">{group.label}</h3>
                    <p className="font-mono text-xs tabular-nums text-ref-muted">
                      {group.items.length} {group.items.length === 1 ? "quick read" : "quick reads"}
                    </p>
                  </div>
                  <div className="cml-note-list">
                    {group.items.map((note) => (
                      <NoteCard key={note.slug} note={note} headingLevel="h3" showQuickRead />
                    ))}
                  </div>
                </section>
              ))}
              <Pagination page={notePage.page} totalPages={notePage.totalPages} hrefForPage={pageHref} label="Quick reads pages" />
            </>
          )
        )}

        {/* Article views: card grid, with a quick-reads preview block closing the all-writing view */}
        {activeType !== "note" && (
          <>
            {posts.length === 0 ? (
              <p className="py-16 text-center text-sm text-ref-muted">
                {active === "all" ? "No articles published yet. Check back soon." : `No articles filed under ${activeLabel} yet. Check back soon`}
              </p>
            ) : (
              <>
                <div className="cml-archive-grid">
                  {articlePage.pageItems.map((post) => <PostCard key={post.slug} post={post} />)}
                </div>
                <Pagination page={articlePage.page} totalPages={articlePage.totalPages} hrefForPage={pageHref} label="Articles pages" />
              </>
            )}

            {/* Quick-reads preview closes only the first article page; repeating it on every page would duplicate the same three notes */}
            {activeType === "all" && articlePage.page === 1 && allNotes.length > 0 && (
              <div className="mt-14">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <h3 className="font-display text-xl font-extrabold tracking-tight text-ref-black">Quick reads</h3>
                  <Link href="/blog?type=note" className="inline-flex min-h-[44px] items-center border-b-2 border-ref-neon pb-0.5 text-sm font-bold text-ref-black">
                    All quick reads →
                  </Link>
                </div>
                <div className="cml-note-list">
                  {allNotes.slice(0, 3).map((note) => (
                    <NoteCard key={note.slug} note={note} headingLevel="h3" showQuickRead />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
