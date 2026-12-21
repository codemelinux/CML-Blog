// Developer: Benedict O.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText } from "@/components/rich-text";
import { ShareButton } from "@/components/share-button";
import { getLatestNotes, getNoteBySlug } from "@/lib/content";
import { ReadingNext } from "@/components/ReadingNext";

// Returns static params for every published note so note pages prerender at build time
export async function generateStaticParams() {
  const notes = await getLatestNotes();
  return notes.map((note) => ({ slug: note.slug }));
}

// Returns note metadata, letting Sanity SEO overrides win over the title and excerpt when set
export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);
  if (!note) return { title: "Note Not Found" };

  // SEO overrides from Sanity win when set; otherwise fall back to the title and excerpt
  const title = note.seoTitle ?? note.title;
  const description = note.seoDescription ?? note.excerpt;
  return {
    title,
    description,
    openGraph: { title, description, type: "article", publishedTime: note.publishedAt }
  };
}

// Renders one discovery note at reading width: display headline, date and share row, tags, then the prose body
export default async function NoteDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  const date = new Date(note.publishedAt).toLocaleDateString("en-US", { dateStyle: "long" });

  return (
    <div className="mx-auto w-full max-w-[760px] pt-10">
      <Link href="/blog?type=note" className="cml-back-link">
        ← All quick reads
      </Link>

      <article className="mt-6">
        <p className="cml-eyebrow">Field note</p>
        <h1 className="cml-reading-title">
          {note.title}
        </h1>

        {/* Meta row closes with a hairline so the note body reads as its own block */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-ref-border pb-6">
          <p className="font-mono text-xs text-ref-muted">
            <time dateTime={note.publishedAt}>{date}</time>
          </p>
          <ShareButton label="Share note" />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {note.tags.map((tag) => (
            <Link key={tag.slug} href={`/tags/${tag.slug}`} className="tag">{tag.label}</Link>
          ))}
        </div>

        <div className="mt-8">
          <RichText content={note.body} />
        </div>
      </article>
      <ReadingNext slug={note.slug} tags={note.tags} kind="note" />
    </div>
  );
}
