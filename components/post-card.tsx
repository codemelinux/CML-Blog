// Developer: Benedict O.
import Link from "next/link";
import type { Post } from "@/lib/types";
import { getCategoryPillar } from "@/lib/content";
import { TOPICS } from "@/lib/siteNavigation";

// Returns an article preview with one clear title link and quiet reading metadata.
export function PostCard({ post, headingLevel: Heading = "h2" }: { post: Post; headingLevel?: "h2" | "h3" }) {
  const topic = TOPICS.find((entry) => entry.pillar === getCategoryPillar(post.category));
  const date = new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  return (
    <article className="cml-post-card">
      {/* Artwork supports the story; metadata remains readable outside the image. */}
      {post.coverImage && <Link href={"/blog/" + post.slug} tabIndex={-1} aria-hidden="true"><img src={post.coverImage} alt="" className="cml-post-image" loading="lazy" /></Link>}
      <div className="cml-post-body">
        <Link className="cml-eyebrow" href={topic?.href ?? "/blog"}>{topic?.label ?? post.category}</Link>
        <Heading><Link href={"/blog/" + post.slug}>{post.title}</Link></Heading>
        <p>{post.excerpt}</p>
        <div className="cml-post-meta"><time dateTime={post.publishedAt}>{date}</time><span>{post.readingTime}</span></div>
      </div>
    </article>
  );
}
