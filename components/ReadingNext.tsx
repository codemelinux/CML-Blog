// Developer: Benedict O.
import Link from "next/link";
import { getLatestNotes, getLatestPosts } from "@/lib/content";
import type { Tag } from "@/lib/types";

// Returns up to two relevant reads, preferring shared tags before recent archive entries.
export async function ReadingNext({ slug, tags, kind }: { slug: string; tags: Tag[]; kind: "post" | "note" }) {
  const items = kind === "post" ? await getLatestPosts() : await getLatestNotes();
  // Score once so related material leads, while stable sorting preserves recency for ties.
  const suggestions = items.filter((item) => item.slug !== slug)
    .map((item) => ({ item, score: item.tags.filter((tag) => tags.some((current) => current.slug === tag.slug)).length }))
    .sort((a, b) => b.score - a.score).slice(0, 2);
  const archive = kind === "post" ? "/blog" : "/notes";
  const label = kind === "post" ? "articles" : "notes";

  return (
    <section className="cml-reading-next" aria-labelledby="reading-next">
      <div className="cml-section-head"><h2 id="reading-next">Keep reading</h2><Link href={archive}>All {label} →</Link></div>
      {suggestions.length > 0 ? <div className="cml-next-grid">{suggestions.map(({ item }) => <Link className="cml-next-link" key={item.slug} href={archive + "/" + item.slug}><h3>{item.title} <span aria-hidden="true">→</span></h3><p>{item.excerpt}</p></Link>)}</div> : <p className="cml-empty">You’re caught up here. <Link href={kind === "post" ? "/notes" : "/blog"}>Explore {kind === "post" ? "notes" : "articles"} →</Link></p>}
    </section>
  );
}
