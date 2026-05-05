import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText } from "@/components/rich-text";
import { getLatestPosts, getPostBySlug } from "@/lib/content";

export function generateStaticParams() {
  return getLatestPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const post = getPostBySlug(slug);
    return post
      ? { title: post.title, description: post.excerpt }
      : { title: "Post Not Found" };
  });
}

function extractHeadings(content: string) {
  return content
    .split("\n\n")
    .filter((b) => b.startsWith("## ") || b.startsWith("### "))
    .map((b) => ({
      level: b.startsWith("### ") ? 3 : 2,
      text: b.startsWith("### ") ? b.slice(4).trim() : b.slice(3).trim()
    }));
}

export default async function BlogDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const headings = extractHeadings(post.content);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_260px]">
      <article className="surface rounded-lg px-6 py-8 md:px-10">
        <p className="eyebrow">{post.category}</p>
        <h1 className="display mt-4 text-5xl font-black leading-tight md:text-6xl">
          {post.title}
        </h1>
        <div className="mt-5 flex flex-wrap items-center gap-3 font-mono text-sm text-[var(--muted)]">
          <time>{new Date(post.publishedAt).toLocaleDateString("en-US", { dateStyle: "long" })}</time>
          <span aria-hidden>/</span>
          <span>{post.readingTime}</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <Link key={tag.slug} href={`/tags/${tag.slug}`} className="tag">
              {tag.label}
            </Link>
          ))}
        </div>
        <div className="mt-10">
          <RichText content={post.content} />
        </div>
      </article>

      <aside className="space-y-5 lg:sticky lg:top-6 lg:self-start">
        {headings.length > 0 && (
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
            <p className="eyebrow">On this page</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {headings.map((h, i) => (
                <li
                  key={i}
                  className={`leading-snug text-[var(--muted)] ${h.level === 3 ? "pl-3 text-xs" : ""}`}
                >
                  {h.text}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-strong)] p-5">
          <p className="eyebrow">CodeMeLinux</p>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
            Field notes for systems debugging, AI engineering, Linux tooling,
            and code-first explanations.
          </p>
        </div>
      </aside>
    </div>
  );
}
