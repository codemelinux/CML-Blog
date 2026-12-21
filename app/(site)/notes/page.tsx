import type { Metadata } from "next";
import { NoteCard } from "@/components/note-card";
import { SectionHeading } from "@/components/section-heading";
import { getLatestNotes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Discoveries",
  description: "Short CodeMeLinux notes from debugging, AI engineering, and Linux systems work."
};

export default async function NotesPage() {
  const notes = await getLatestNotes();

  return (
    <div style={{ marginBottom: "64px" }}>
      <SectionHeading
        eyebrow="Discoveries"
        title="Short field notes from the terminal."
        description="Smaller findings, command-level observations, and AI engineering notes that are worth keeping close."
        viewAllHref="/blog"
        viewAllLabel="Read full articles →"
      />
      <div className="notes-grid" style={{ display: "grid", gap: "14px", gridTemplateColumns: "repeat(3, 1fr)" }}>
        {notes.map((note) => <NoteCard key={note.slug} note={note} />)}
      </div>
    </div>
  );
}
