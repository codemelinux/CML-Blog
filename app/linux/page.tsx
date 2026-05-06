import type { Metadata } from "next";
import { PostCard } from "@/components/post-card";
import { getPostsByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Linux & Systems",
  description: "Deep dives into Linux internals, debugging workflows, and the OS-layer knowledge that makes production problems legible.",
};

export default async function LinuxPage() {
  const posts = await getPostsByCategory("systems");

  return (
    <div style={{ marginBottom: "64px" }}>
      <div
        style={{
          marginBottom: "48px",
          paddingBottom: "40px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <p
          className="eyebrow"
          style={{ color: "var(--magenta)", fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}
        >
          Linux &amp; Systems
        </p>
        <h1
          style={{
            fontFamily: "var(--font-sans, system-ui)",
            fontSize: "36px",
            fontWeight: 800,
            color: "var(--text)",
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
            marginTop: "10px",
            marginBottom: "14px",
          }}
        >
          Terminal-level systems thinking.
        </h1>
        <p
          style={{
            fontFamily: "var(--font-sans, system-ui)",
            fontSize: "15px",
            color: "var(--muted)",
            lineHeight: 1.75,
            maxWidth: "580px",
          }}
        >
          Deep dives into Linux internals, debugging workflows, and the OS-layer
          knowledge that makes production problems legible.
        </p>
      </div>

      {posts.length === 0 ? (
        <p
          style={{
            fontFamily: "var(--font-sans, system-ui)",
            fontSize: "14px",
            color: "var(--muted)",
            textAlign: "center",
            padding: "64px 0",
          }}
        >
          No posts here yet — check back soon.
        </p>
      ) : (
        <div
          className="post-grid post-grid-2"
          style={{ display: "grid", gap: "14px", gridTemplateColumns: "repeat(2, 1fr)" }}
        >
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
