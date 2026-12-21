// Developer: Benedict O.
import type { Metadata } from "next";
import Link from "next/link";
import { getAllTags, getLatestNotes, getLatestPosts } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Tags",
  description: "Browse CodeMeLinux articles and discoveries by topic."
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
    <div style={{ marginBottom: "64px" }}>
      <SectionHeading
        eyebrow="Topics"
        title="Browse by tag."
        description="Every thread worth following across the articles and the discovery notes."
      />
      {sortedTags.length === 0 ? (
        <p style={{ fontSize: "14px", color: "var(--muted)", textAlign: "center", padding: "48px 0" }}>
          No tags yet — check back soon.
        </p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }} className="notes-grid">
          {sortedTags.map((tag) => {
            const count = counts.get(tag.slug) ?? { posts: 0, notes: 0 };
            return (
              <Link
                key={tag.slug}
                href={`/tags/${tag.slug}`}
                className="glass fade-up visible"
                style={{ borderRadius: "14px", padding: "20px", textDecoration: "none", display: "block" }}
              >
                <span className="tag tag-purple" style={{ marginBottom: "12px" }}>{tag.label}</span>
                <p style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "var(--sub)", marginTop: "12px" }}>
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
