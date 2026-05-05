import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLatestNotes, getNoteBySlug } from "@/lib/content";

export function generateStaticParams() {
  return getLatestNotes().map((note) => ({ slug: note.slug }));
}

export function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const note = getNoteBySlug(slug);
    return note
      ? {
          title: note.title,
          description: note.excerpt
        }
      : { title: "Note Not Found" };
  });
}

export default async function NoteDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  return (
    <article className="surface max-w-4xl rounded-lg px-6 py-8 md:px-10">
      <p className="eyebrow">Discovery Log</p>
      <h1 className="display mt-4 text-5xl font-black leading-tight">{note.title}</h1>
      <p className="muted mt-4 font-mono text-sm">
        {new Date(note.publishedAt).toLocaleDateString("en-US", { dateStyle: "long" })}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {note.tags.map((tag) => (
          <span key={tag.slug} className="tag">
            {tag.label}
          </span>
        ))}
      </div>
      <p className="mt-10 text-lg leading-8 text-[var(--muted-strong)]">{note.body}</p>
    </article>
  );
}
