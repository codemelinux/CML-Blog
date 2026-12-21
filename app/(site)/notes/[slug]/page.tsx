// Developer: Benedict O.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText } from "@/components/rich-text";
import { ShareButton } from "@/components/share-button";
import { getLatestNotes, getNoteBySlug } from "@/lib/content";

export async function generateStaticParams() {
  const notes = await getLatestNotes();
  return notes.map((note) => ({ slug: note.slug }));
}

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
    <article className="glass" style={{ borderRadius: "16px", padding: "40px 48px", maxWidth: "820px", margin: "0 auto 64px" }}>
      <p className="eyebrow">Discovery log</p>
      <h1 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "clamp(1.9rem, 4vw, 2.9rem)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.12, color: "var(--text)", marginTop: "16px", marginBottom: "16px" }}>
        {note.title}
      </h1>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", flexWrap: "wrap", marginBottom: "24px" }}>
        <p style={{ fontFamily: "var(--mono)", fontSize: "12px", color: "var(--sub)" }}>
          <time dateTime={note.publishedAt}>{date}</time>
        </p>
        <ShareButton label="Share note" />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "32px" }}>
        {note.tags.map((tag) => (
          <Link key={tag.slug} href={`/tags/${tag.slug}`} className="tag">{tag.label}</Link>
        ))}
      </div>
      <RichText content={note.body} />
    </article>
  );
}
