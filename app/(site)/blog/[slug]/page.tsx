// Developer: Benedict O.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText, slugifyHeading } from "@/components/rich-text";
import { getLatestPosts, getPostBySlug } from "@/lib/content";
import type { RichTextContent } from "@/lib/types";

export async function generateStaticParams() {
  const posts = await getLatestPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  // SEO overrides from Sanity win when set; otherwise fall back to the title and excerpt
  const title = post.seoTitle ?? post.title;
  const description = post.seoDescription ?? post.excerpt;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: post.publishedAt,
      tags: post.tags.map((tag) => tag.label),
      images: post.coverImage ? [{ url: post.coverImage }] : undefined
    }
  };
}

function extractHeadings(content: RichTextContent) {
  if (typeof content === "string") {
    return content
      .split("\n\n")
      .filter((block) => block.startsWith("## ") || block.startsWith("### "))
      .map((block) => ({ level: block.startsWith("### ") ? 3 : 2, text: block.startsWith("### ") ? block.slice(4).trim() : block.slice(3).trim() }));
  }

  return content
    .filter((block) => block._type === "block" && (block.style === "h2" || block.style === "h3"))
    .map((block) => ({
      level: block.style === "h3" ? 3 : 2,
      text: block.children?.map((child) => "text" in child ? child.text : "").join("").trim() ?? ""
    }))
    .filter((heading) => heading.text.length > 0);
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const headings = extractHeadings(post.content);
  const date = new Date(post.publishedAt).toLocaleDateString("en-US", { dateStyle: "long" });

  return (
    <div className="article-layout" style={{ display: "grid", gap: "24px", gridTemplateColumns: "1fr 260px" }}>
      <article className="glass article-shell" style={{ borderRadius: "16px", padding: "40px 48px" }}>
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

      <aside className="article-aside" style={{ display: "flex", flexDirection: "column", gap: "12px", position: "sticky", top: "80px", alignSelf: "start" }}>
        {headings.length > 0 && (
          <div className="glass" style={{ borderRadius: "12px", padding: "20px" }}>
            <p className="eyebrow">On this page</p>
            <ul style={{ listStyle: "none", padding: 0, marginTop: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {headings.map((h, i) => (
                <li key={`${h.text}-${i}`} style={{ fontSize: h.level === 3 ? "11px" : "13px", lineHeight: 1.4, paddingLeft: h.level === 3 ? "12px" : "0" }}>
                  {/* Anchor links scroll to the headings RichText tags with matching ids */}
                  <a href={`#${slugifyHeading(h.text)}`} style={{ color: "var(--muted)", textDecoration: "none" }}>
                    {h.text}
                  </a>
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
