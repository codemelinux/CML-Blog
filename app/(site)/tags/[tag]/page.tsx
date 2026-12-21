// Developer: Benedict O.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NoteCard } from "@/components/note-card";
import { PostCard } from "@/components/post-card";
import { getAllTags, getNotesByTag, getPostsByTag } from "@/lib/content";

export async function generateStaticParams() {
  const tags = await getAllTags();
  return tags.map((tag) => ({ tag: tag.slug }));
}

export function generateMetadata({
  params
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  return params.then(({ tag }) => ({
    title: `Tag: ${tag}`,
    description: `CodeMeLinux posts and notes tagged with ${tag}.`
  }));
}

export default async function TagPage({
  params
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const [posts, notes, allTags] = await Promise.all([
    getPostsByTag(tag),
    getNotesByTag(tag),
    getAllTags()
  ]);

  // Unknown tags 404 instead of rendering an empty archive; known-but-empty ones cannot occur by construction
  if (!allTags.some((known) => known.slug === tag)) {
    notFound();
  }

  const label = allTags.find((known) => known.slug === tag)?.label ?? tag;

  return (
    <div style={{ marginBottom: "64px" }}>
      <div style={{ maxWidth: "640px", marginBottom: "40px" }}>
        <p className="eyebrow">Topic archive</p>
        <h1 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.1, color: "var(--text)", marginTop: "12px", marginBottom: "14px" }}>
          Tagged: {label}
        </h1>
        <p style={{ fontSize: "16px", color: "var(--muted)", lineHeight: 1.75 }}>
          Related CodeMeLinux essays and discovery notes from the same technical thread.
        </p>
      </div>

      {posts.length === 0 && notes.length === 0 && (
        <p style={{ fontSize: "14px", color: "var(--muted)", textAlign: "center", padding: "48px 0" }}>
          Nothing filed here yet.
        </p>
      )}

      {posts.length > 0 && (
        <section style={{ marginBottom: "48px" }}>
          <h2 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "24px", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: "20px" }}>Articles</h2>
          <div style={{ display: "grid", gap: "14px", gridTemplateColumns: "repeat(2, 1fr)" }} className="post-grid post-grid-2">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}
      {notes.length > 0 && (
        <section>
          <h2 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "24px", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: "20px" }}>Notes</h2>
          <div style={{ display: "grid", gap: "14px", gridTemplateColumns: "repeat(2, 1fr)" }} className="notes-grid">
            {notes.map((note) => (
              <NoteCard key={note.slug} note={note} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
