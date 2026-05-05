import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText } from "@/components/rich-text";
import { getLatestPosts, getPostBySlug } from "@/lib/content";

export function generateStaticParams() {
  return getLatestPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const post = getPostBySlug(slug);
    return post ? { title: post.title, description: post.excerpt } : { title: "Post Not Found" };
  });
}

function extractHeadings(content: string) {
  return content
    .split("\n\n")
    .filter((b) => b.startsWith("## ") || b.startsWith("### "))
    .map((b) => ({ level: b.startsWith("### ") ? 3 : 2, text: b.startsWith("### ") ? b.slice(4).trim() : b.slice(3).trim() }));
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const headings = extractHeadings(post.content);
  const date = new Date(post.publishedAt).toLocaleDateString("en-US", { dateStyle: "long" });

  return (
    <div style={{ display: "grid", gap: "24px", gridTemplateColumns: "1fr 260px" }}>
      <article className="glass" style={{ borderRadius: "16px", padding: "40px 48px" }}>
        <p className="eyebrow">{post.category}</p>
        <h1 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.1, color: "var(--text)", marginTop: "16px", marginBottom: "20px" }}>
          {post.title}
        </h1>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", fontFamily: "var(--mono)", fontSize: "12px", color: "var(--sub)", marginBottom: "16px" }}>
          <time dateTime={post.publishedAt}>{date}</time>
          <span aria-hidden="true">/</span>
          <span>{post.readingTime}</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "40px" }}>
          {post.tags.map((tag) => (
            <Link key={tag.slug} href={`/tags/${tag.slug}`} className="tag">{tag.label}</Link>
          ))}
        </div>
        <RichText content={post.content} />
      </article>

      <aside style={{ display: "flex", flexDirection: "column", gap: "12px", position: "sticky", top: "80px", alignSelf: "start" }}>
        {headings.length > 0 && (
          <div className="glass" style={{ borderRadius: "12px", padding: "20px" }}>
            <p className="eyebrow">On this page</p>
            <ul style={{ listStyle: "none", padding: 0, marginTop: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {headings.map((h, i) => (
                <li key={i} style={{ fontSize: h.level === 3 ? "11px" : "13px", color: "var(--muted)", lineHeight: 1.4, paddingLeft: h.level === 3 ? "12px" : "0" }}>
                  {h.text}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="glass" style={{ borderRadius: "12px", padding: "20px" }}>
          <p className="eyebrow">CodeMeLinux</p>
          <p style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "13px", color: "var(--muted)", lineHeight: 1.7, marginTop: "12px" }}>
            Field notes for systems debugging, AI engineering, Linux tooling, and code-first explanations.
          </p>
        </div>
      </aside>
    </div>
  );
}
