// Developer: Benedict O.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NoteCard } from "@/components/note-card";
import { PostCard } from "@/components/post-card";
import { getAllTags, getNotesByTag, getPostsByTag } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";

// Returns static params for every known tag so archive pages prerender at build time
export async function generateStaticParams() {
  const tags = await getAllTags();
  return tags.map((tag) => ({ tag: tag.slug }));
}

// Returns archive metadata from the tag slug in the URL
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

// Renders one tag archive: heading block, then articles and notes filed under the tag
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
    <div className="pt-12">
      <Link className="cml-back-link" href="/tags">← All tags</Link>
      <SectionHeading eyebrow="Tagged writing" title={label} description="Articles and notes following the same technical thread." />

      {posts.length === 0 && notes.length === 0 && (
        <p className="py-16 text-center text-sm text-ref-muted">Nothing filed here yet</p>
      )}

      {posts.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-5 font-display text-2xl font-extrabold tracking-tight text-ref-black">Articles</h2>
          <div className="cml-archive-grid">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} headingLevel="h3" />
            ))}
          </div>
        </section>
      )}
      {notes.length > 0 && (
        <section>
          <h2 className="mb-5 font-display text-2xl font-extrabold tracking-tight text-ref-black">Quick reads</h2>
          <div className="cml-note-list">
            {notes.map((note) => (
              <NoteCard key={note.slug} note={note} headingLevel="h3" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
