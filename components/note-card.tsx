import Link from "next/link";
import { Note } from "@/lib/types";

export function NoteCard({ note }: { note: Note }) {
  return (
    <article className="rounded-lg border border-[var(--border)] bg-[rgba(8,15,10,0.74)] p-5 transition hover:border-[var(--border-strong)] hover:bg-[rgba(156,255,26,0.06)]">
      <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
        <span>{new Date(note.publishedAt).toLocaleDateString("en-US", { dateStyle: "medium" })}</span>
      </div>
      <h3 className="display mt-3 text-2xl font-black leading-tight">{note.title}</h3>
      <p className="muted mt-3 leading-7">{note.excerpt}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {note.tags.map((tag) => (
          <span key={tag.slug} className="tag">
            {tag.label}
          </span>
        ))}
      </div>
      <Link href={`/notes/${note.slug}`} className="terminal-link mt-5 inline-flex text-sm">
        Open note
      </Link>
    </article>
  );
}
