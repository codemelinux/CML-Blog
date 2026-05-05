import type { Metadata } from "next";
import { NoteCard } from "@/components/note-card";
import { SectionHeading } from "@/components/section-heading";
import { getLatestNotes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Discoveries",
  description: "Short CodeMeLinux notes from debugging, AI engineering, and Linux systems work."
};

export default function NotesPage() {
  const notes = getLatestNotes();

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Discoveries"
        title="Short field notes from the terminal."
        description="Smaller findings, command-level observations, and AI engineering notes that are worth keeping close."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        {notes.map((note) => (
          <NoteCard key={note.slug} note={note} />
        ))}
      </div>
    </div>
  );
}
