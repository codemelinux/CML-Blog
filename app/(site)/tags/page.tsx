// Developer: Benedict O.
import type { Metadata } from "next";
import Link from "next/link";
import { getAllTags, getLatestNotes, getLatestPosts } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { TOPICS } from "@/lib/siteNavigation";

export const metadata: Metadata = {
  title: "Tags",
  description: "Browse CodeMeLinux articles and notes by subject."
};

// Lists every tag with how many articles and notes carry it, so the footer Tags link lands somewhere useful
export default async function TagsIndexPage() {
  const [tags, posts, notes] = await Promise.all([getAllTags(), getLatestPosts(), getLatestNotes()]);

  // Count usage per tag slug across both content types for the "n articles · n notes" line
  const counts = new Map<string, { posts: number; notes: number }>();
  for (const post of posts) for (const tag of post.tags) {
    const entry = counts.get(tag.slug) ?? { posts: 0, notes: 0 };
    entry.posts += 1;
    counts.set(tag.slug, entry);
  }
  for (const note of notes) for (const tag of note.tags) {
    const entry = counts.get(tag.slug) ?? { posts: 0, notes: 0 };
    entry.notes += 1;
    counts.set(tag.slug, entry);
  }

  const sortedTags = [...tags].sort((a, b) => a.label.localeCompare(b.label));

  return (
    <div className="pt-12">
      <SectionHeading
        eyebrow="Topics"
        title="All tags"
        description="Looking for a specific subject? Tags connect articles and notes across the notebook."
      />
      <nav className="cml-topic-nav" aria-label="Main topics">{TOPICS.map((topic) => <Link key={topic.href} href={topic.href}>{topic.label}</Link>)}</nav>
      {sortedTags.length === 0 ? (
        <p className="py-16 text-center text-sm text-ref-muted">No tags yet. Check back soon.</p>
      ) : (
        <div className="cml-tags-grid">
          {sortedTags.map((tag) => {
            const count = counts.get(tag.slug) ?? { posts: 0, notes: 0 };
            return (
              <Link
                key={tag.slug}
                href={`/tags/${tag.slug}`}
                className="cml-tag-link"
              >
                <span className="font-mono text-base font-bold text-ref-black">#{tag.label}</span>
                <p className="mt-2 font-mono text-xs tabular-nums text-ref-muted">
                  {count.posts} {count.posts === 1 ? "article" : "articles"} · {count.notes} {count.notes === 1 ? "note" : "notes"}
                </p>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
