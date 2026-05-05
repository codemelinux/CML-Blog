import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/types";
import { getCategoryPillar } from "@/lib/content";

const PILLAR_STYLES = {
  code:         { color: "var(--cyan)",    watermark: ">_",  imgGrad: "rgba(0,255,200,0.14), rgba(0,255,200,0.03)" },
  intelligence: { color: "var(--purple)",  watermark: "∿",   imgGrad: "rgba(168,85,247,0.14), rgba(168,85,247,0.03)" },
  systems:      { color: "var(--magenta)", watermark: "#",   imgGrad: "rgba(255,78,205,0.14), rgba(255,78,205,0.03)" }
} as const;

const TAG_CLASS = { code: "tag-cyan", intelligence: "tag-purple", systems: "tag-magenta" } as const;

export function PostCard({ post }: { post: Post }) {
  const pillar = getCategoryPillar(post.category);
  const { color, watermark, imgGrad } = PILLAR_STYLES[pillar];
  const tagClass = TAG_CLASS[pillar];

  const date = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric"
  });

  return (
    <article
      className="glass fade-up"
      style={{ borderRadius: "16px", overflow: "hidden", transition: "transform 0.2s, box-shadow 0.2s" }}
    >
      {/* Image */}
      <div style={{ height: "148px", position: "relative", overflow: "hidden", borderBottom: "1px solid var(--border2)", background: `linear-gradient(135deg, ${imgGrad}, rgba(2,2,5,0.85))` }}>
        {post.coverImage && (
          <Image src={post.coverImage} alt={post.title} fill className="object-cover" style={{ opacity: 0.3 }} />
        )}
        <div style={{ position: "absolute", bottom: "10px", right: "14px", fontFamily: "var(--mono)", fontSize: "28px", fontWeight: 900, opacity: 0.12, color, lineHeight: 1 }}>
          {watermark}
        </div>
        <span style={{
          position: "absolute", top: "10px", right: "10px",
          fontFamily: "var(--mono)", fontSize: "9px", fontWeight: 700, color: "#ccc",
          background: "rgba(0,0,0,0.55)", border: "1px solid rgba(255,255,255,0.1)",
          padding: "3px 8px", borderRadius: "20px", backdropFilter: "blur(8px)"
        }}>
          {post.readingTime}
        </span>
      </div>

      {/* Body */}
      <div style={{ padding: "20px" }}>
        <div style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "var(--sub)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ color, textShadow: `0 0 8px color-mix(in srgb, ${color} 40%, transparent)` }}>{post.category}</span>
          <span>·</span>
          <span>{date}</span>
        </div>

        <h3 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "15px", fontWeight: 700, color: "var(--text)", lineHeight: 1.3, marginBottom: "8px", letterSpacing: "-0.02em" }}>
          {post.title}
        </h3>

        <p style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "13px", color: "var(--muted)", lineHeight: 1.65, marginBottom: "14px" }}>
          {post.excerpt}
        </p>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
            {post.tags.slice(0, 2).map((tag) => (
              <Link key={tag.slug} href={`/tags/${tag.slug}`} className={`tag ${tagClass}`}>
                {tag.label}
              </Link>
            ))}
          </div>
          <Link
            href={`/blog/${post.slug}`}
            style={{ fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, color: "var(--purple)", flexShrink: 0, marginLeft: "8px" }}
          >
            Read →
          </Link>
        </div>
      </div>
    </article>
  );
}
