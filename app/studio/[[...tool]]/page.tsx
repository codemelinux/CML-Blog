import type { Metadata } from "next";
import { StudioShell } from "@/components/studio-shell";
import { isSanityConfigured, sanityInstructions } from "@/lib/sanity";

export const metadata: Metadata = {
  title: "Admin Studio",
  description: "Embedded Sanity Studio for writing, editing, and publishing CodeMeLinux."
};

const schemaPreview = `post
- title
- slug
- excerpt
- coverImage
- body (portable text)
- tags
- category
- featured
- publishedAt
- seoTitle
- seoDescription

note
- title
- slug
- body
- tags
- publishedAt`;

function MissingStudioConfig() {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.65fr_0.35fr]">
      <section className="surface rounded-lg px-6 py-8 md:px-10">
        <p className="eyebrow">Admin Studio</p>
        <h1 className="display mt-4 text-5xl font-black leading-tight">
          CodeMeLinux Studio is scaffolded and ready to connect.
        </h1>
        <p className="muted mt-5 max-w-2xl text-lg leading-8">
          Add your Sanity environment variables and this page will switch from
          setup guidance to the actual rich editor and content desk.
        </p>
        <div className="mt-8 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-code)] p-6 text-[var(--muted-strong)]">
          <p className="eyebrow">Scaffolded schema</p>
          <pre className="mt-4 overflow-x-auto font-mono text-sm leading-7">{schemaPreview}</pre>
        </div>
      </section>
      <aside className="rounded-lg border border-[var(--border)] bg-[rgba(8,15,10,0.74)] p-6">
        <p className="eyebrow">Environment</p>
        <ul className="mt-4 space-y-3 font-mono text-sm text-[var(--muted)]">
          <li>{sanityInstructions.projectEnv}</li>
          <li>{sanityInstructions.datasetEnv}</li>
          <li>SANITY_API_TOKEN</li>
        </ul>
        <p className="mt-6 text-sm leading-7 text-[var(--muted)]">
          After setting those values, the editor at <code>/studio</code> will
          load the embedded Studio with post and note schemas.
        </p>
      </aside>
    </div>
  );
}

export default function StudioPage() {
  if (!isSanityConfigured()) {
    return <MissingStudioConfig />;
  }

  return <StudioShell />;
}
