import Link from "next/link";
import type { Note } from "@/lib/types";

export function NoteCard({ note }: { note: Note }) {
  const date = new Date(note.publishedAt).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric"
  });

  return (
    <article
      className="glass fade-up"
      style={{ borderRadius: "16px", padding: "22px", transition: "transform 0.2s, border-color 0.2s" }}
    >
      <div style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "var(--sub)", letterSpacing: "0.1em", marginBottom: "10px" }}>
        {date}
      </div>

      <h3 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "15px", fontWeight: 700, color: "var(--text)", lineHeight: 1.3, marginBottom: "8px", letterSpacing: "-0.02em" }}>
        {note.title}
      </h3>

      <p style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "13px", color: "var(--muted)", lineHeight: 1.65, marginBottom: "14px" }}>
        {note.excerpt}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "14px" }}>
        {note.tags.map((tag) => (
          <Link key={tag.slug} href={`/tags/${tag.slug}`} className="tag">
            {tag.label}
          </Link>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link
          href={`/notes/${note.slug}`}
          style={{ fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, color: "var(--cyan)" }}
        >
          Open note →
        </Link>
        <button
          type="button"
          aria-label="Share note"
          style={{
            fontFamily: "var(--mono)", fontSize: "11px", color: "var(--sub)",
            background: "none", border: "none", cursor: "pointer", padding: 0
          }}
        >
          ⎋ Share
        </button>
      </div>
    </article>
  );
}
