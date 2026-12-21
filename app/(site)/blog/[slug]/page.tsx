// Developer: Benedict O.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText, slugifyHeading } from "@/components/rich-text";
import { getLatestPosts, getPostBySlug } from "@/lib/content";
import type { RichTextContent } from "@/lib/types";
import { ReadingNext } from "@/components/ReadingNext";
import { TOPICS } from "@/lib/siteNavigation";
import { getCategoryPillar } from "@/lib/content";

// Returns static params for every published post so article pages prerender at build time
export async function generateStaticParams() {
  const posts = await getLatestPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

// Returns article metadata, letting Sanity SEO overrides win over the title and excerpt when set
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

// Extracts h2/h3 headings from either seed string content or Sanity Portable Text for the contents list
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

// Renders one article: display headline, meta and tags, cover, prose body, and a sticky contents sidebar
export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const headings = extractHeadings(post.content);
  const topic = TOPICS.find((entry) => entry.pillar === getCategoryPillar(post.category));
  const date = new Date(post.publishedAt).toLocaleDateString("en-US", { dateStyle: "long" });

  return (
    <div className="pt-10">
      <Link href="/blog" className="cml-back-link">
        ← All articles
      </Link>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_260px]">
        <article className="min-w-0">
          <Link href={topic?.href ?? "/blog"} className="cml-eyebrow cml-text-link">{topic?.label ?? post.category}</Link>
          <h1 className="cml-reading-title">
            {post.title}
          </h1>
          <p className="cml-reading-deck">{post.excerpt}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs text-ref-muted">
            <Link href="/about" className="cml-meta-link">Benedict O. Ugbaja</Link>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedAt}>{date}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime}</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Link key={tag.slug} href={`/tags/${tag.slug}`} className="tag">{tag.label}</Link>
            ))}
          </div>

          {/* Mobile readers can open the contents before starting the article. */}
          {headings.length > 0 && <details className="cml-mobile-toc"><summary>On this page</summary><nav aria-label="Article contents"><ul>{headings.map((heading, index) => <li key={`${heading.text}-${index}`} className={heading.level === 3 ? "cml-toc-sub" : undefined}><a href={`#${slugifyHeading(heading.text)}`}>{heading.text}</a></li>)}</ul></nav></details>}

          {/* Cover renders only when the post has artwork, so text-only posts keep a clean header */}
          {post.coverImage && (
            <img src={post.coverImage} alt="" className="cml-reading-cover" />
          )}

          <div className="mt-8">
            <RichText content={post.content} />
          </div>
          <ReadingNext slug={post.slug} tags={post.tags} kind="post" />
        </article>

        {/* Sidebar: contents list plus a quiet brand card, sticky on desktop and stacked below on mobile */}
        <aside className="hidden flex-col gap-4 lg:sticky lg:top-28 lg:flex" aria-label="Article contents">
          {headings.length > 0 && (
            <div className="rounded-2xl border border-ref-border bg-ref-white p-5 shadow-sm">
              <p className="font-mono text-xs font-bold text-ref-muted">On this page</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {headings.map((h, i) => (
                  <li key={`${h.text}-${i}`} className={h.level === 3 ? "pl-3 text-[13px] leading-snug" : "text-sm leading-snug"}>
                    {/* Anchor links scroll to the headings RichText tags with matching ids */}
                    <a href={`#${slugifyHeading(h.text)}`} className="text-ref-muted transition-colors hover:text-ref-black">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
