import type { Metadata } from "next";
import { PostCard } from "@/components/post-card";
import { getPostsByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Code",
  description: "Developer tooling, small scripts, and the craft decisions that make software easier to build and maintain.",
};

export default async function CodePage() {
  const posts = await getPostsByCategory("code");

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
          style={{ color: "var(--cyan)", fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}
        >
          Code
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
          Software craft, from the inside out.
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
          Developer tooling, small scripts, and the craft decisions that make
          software easier to build and maintain.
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
