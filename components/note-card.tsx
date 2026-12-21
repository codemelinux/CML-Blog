// Developer: Benedict O.
import Link from "next/link";
import type { Note } from "@/lib/types";

// Returns a compact note preview; sharing is available on the note itself. showQuickRead labels the row on the notes archive so short-form entries are distinguishable from articles at a glance.
export function NoteCard({ note, headingLevel: Heading = "h2", showQuickRead = false }: { note: Note; headingLevel?: "h2" | "h3"; showQuickRead?: boolean }) {
  const date = new Date(note.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  return (
    <article className="cml-note-row">
      <time dateTime={note.publishedAt}>{date}</time>
      <div>{showQuickRead && <p className="mb-1.5"><span className="inline-flex rounded-full border border-ref-border bg-ref-ice px-2 py-0.5 font-mono text-[11px] font-bold text-ref-black">Quick read</span></p>}<Heading><Link href={"/notes/" + note.slug}>{note.title}</Link></Heading><p>{note.excerpt}</p></div>
      <Link className="cml-note-arrow" href={"/notes/" + note.slug} aria-label={"Read " + note.title}>→</Link>
    </article>
  );
}
