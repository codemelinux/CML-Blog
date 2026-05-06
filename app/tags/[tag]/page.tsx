import type { Metadata } from "next";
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
  const [posts, notes] = await Promise.all([
    getPostsByTag(tag),
    getNotesByTag(tag)
  ]);

  return (
    <div className="space-y-8">
      <div className="max-w-2xl">
        <p className="eyebrow">Topic Archive</p>
        <h1 className="display mt-3 text-5xl font-black">Tagged: {tag}</h1>
        <p className="muted mt-4 text-lg leading-8">
          Related CodeMeLinux essays and discovery notes from the same technical thread.
        </p>
      </div>
      {posts.length > 0 && (
        <section className="space-y-4">
          <h2 className="display text-3xl font-black">Articles</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}
      {notes.length > 0 && (
        <section className="space-y-4">
          <h2 className="display text-3xl font-black">Notes</h2>
          <div className="grid gap-4 lg:grid-cols-2">
            {notes.map((note) => (
              <NoteCard key={note.slug} note={note} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
