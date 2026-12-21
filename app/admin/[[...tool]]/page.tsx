// Developer: Benedict O.
import type { Metadata } from "next";
import { StudioShell } from "@/components/studio-shell";
import { isSanityConfigured, sanityInstructions } from "@/lib/sanity";

export const metadata: Metadata = {
  title: "Admin",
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
- excerpt
- body
- tags
- publishedAt`;

// Renders the setup guidance shown until Sanity env vars are configured, styled like a quiet landing panel
function MissingAdminConfig() {
  return (
    <div className="mx-auto grid w-full max-w-[1160px] gap-6 px-6 py-16 lg:grid-cols-[0.65fr_0.35fr]">
      <section className="rounded-2xl border border-ref-border bg-ref-white p-8 shadow-sm">
        <p className="font-mono text-xs font-bold text-ref-muted">Admin</p>
        <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-ref-black">
          CodeMeLinux Admin is scaffolded and ready to connect
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ref-muted">
          Add your Sanity environment variables and this page will switch from setup guidance to the editor at <code className="font-mono text-ref-black">/admin</code>.
        </p>
        {/* Schema preview sits in a dark terminal panel so it reads as code, not body text */}
        <div className="mt-8 rounded-xl bg-ref-black p-6 text-ref-mint">
          <p className="font-mono text-xs font-bold text-ref-neon">Scaffolded schema</p>
          <pre className="mt-4 overflow-x-auto font-mono text-sm leading-7">{schemaPreview}</pre>
        </div>
      </section>
      <aside className="rounded-2xl border border-ref-border bg-ref-ice p-6">
        <p className="font-mono text-xs font-bold text-ref-muted">Environment</p>
        <ul className="mt-4 space-y-3 font-mono text-sm text-ref-muted">
          <li>{sanityInstructions.projectEnv}</li>
          <li>{sanityInstructions.datasetEnv}</li>
          <li>SANITY_API_TOKEN</li>
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-ref-muted">
          After setting those values, <code className="font-mono text-ref-black">/admin</code> will load the embedded Sanity Studio with post and note schemas.
        </p>
      </aside>
    </div>
  );
}

// Renders the Sanity Studio when configured, otherwise the setup guidance placeholder
export default function AdminPage() {
  if (!isSanityConfigured()) {
    return <MissingAdminConfig />;
  }

  return <StudioShell />;
}
