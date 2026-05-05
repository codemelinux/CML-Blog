import Image from "next/image";
import Link from "next/link";
import { NoteCard } from "@/components/note-card";
import { PostCard } from "@/components/post-card";
import { SectionHeading } from "@/components/section-heading";
import { getFeaturedPost, getLatestNotes, getLatestPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";

const pillars = [
  { label: "Code", detail: "Readable implementations, tooling, and developer workflows." },
  { label: "Intelligence", detail: "AI engineering notes without losing systems discipline." },
  { label: "Systems", detail: "Linux, debugging, observability, and production behavior." }
];

export default function HomePage() {
  const featured = getFeaturedPost();
  const latestPosts = getLatestPosts(3);
  const latestNotes = getLatestNotes(3);

  return (
    <div className="space-y-12">
      <section className="terminal-panel rounded-lg px-5 py-8 md:px-10 md:py-12">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-7">
            <h1 className="display max-w-4xl text-5xl font-black leading-none md:text-7xl">
              CodeMeLinux tracks the work between terminal output and engineering judgment.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-[var(--muted-strong)]">
              {siteConfig.tagline}. A tech blog for Linux-first debugging,
              practical AI systems, code walkthroughs, and the operational notes
              that make software less mysterious.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/blog"
                className="rounded-md bg-[var(--accent)] px-5 py-3 font-mono text-sm font-black uppercase tracking-[0.12em] text-[#020402] transition hover:bg-[#b7ff4b]"
              >
                Explore writing
              </Link>
              <Link
                href="/notes"
                className="rounded-md border border-[var(--border-strong)] px-5 py-3 font-mono text-sm font-black uppercase tracking-[0.12em] text-[var(--accent)] transition hover:bg-[var(--accent-soft)]"
              >
                Read discoveries
              </Link>
            </div>
          </div>

          <aside className="rounded-lg border border-[var(--border)] bg-[#020402] p-4">
            <Image
              src="/brand/codemelinux-logo.svg"
              alt="CodeMeLinux logo"
              width={1200}
              height={700}
              priority
              className="rounded-md"
            />
          </aside>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {pillars.map((pillar) => (
          <article
            key={pillar.label}
            className="surface rounded-lg p-5 hover:border-[var(--border-strong)]"
          >
            <p className="eyebrow">{pillar.label}</p>
            <p className="mt-4 font-mono text-sm leading-7 text-[var(--muted-strong)]">
              {pillar.detail}
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <aside className="surface rounded-lg p-6">
          <p className="eyebrow">Featured Dispatch</p>
          <h2 className="display mt-4 text-4xl font-black">{featured.title}</h2>
          <p className="muted mt-4 leading-7">{featured.excerpt}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {featured.tags.map((tag) => (
              <span key={tag.slug} className="tag">
                {tag.label}
              </span>
            ))}
          </div>
          <Link href={`/blog/${featured.slug}`} className="terminal-link mt-8 inline-flex">
            Read featured piece
          </Link>
        </aside>

        <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-code)] p-6">
          <p className="eyebrow">Mission Panel</p>
          <pre className="mt-5 overflow-x-auto font-mono text-sm leading-7 text-[var(--muted-strong)]">
{`codemelinux@kernel:~$ ./publish --focus

inputs:
  - Linux debugging traces
  - AI engineering experiments
  - production lessons
  - code-first explanations

outputs:
  - essays with working examples
  - short discoveries
  - systems notes worth revisiting`}
          </pre>
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Latest Writing"
          title="Deep dives for code, intelligence, and systems."
          description="Polished articles for debugging workflows, AI implementation notes, Linux tooling, and architecture decisions."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Discoveries"
          title="A terminal log for smaller findings."
          description="Short notes for sharp observations that deserve to be saved before they become full essays."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {latestNotes.map((note) => (
            <NoteCard key={note.slug} note={note} />
          ))}
        </div>
      </section>
    </div>
  );
}
