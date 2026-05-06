import { PostCard } from "@/components/post-card";
import { getPostsByCategory, type Pillar } from "@/lib/content";

type CategoryPageProps = {
  pillar: Pillar;
  accentColor: string;
  eyebrow: string;
  heading: string;
  description: string;
};

export async function CategoryPage({
  pillar,
  accentColor,
  eyebrow,
  heading,
  description,
}: CategoryPageProps) {
  const posts = await getPostsByCategory(pillar);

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
          style={{
            fontFamily: "var(--mono)",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: accentColor,
          }}
        >
          {eyebrow}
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
          {heading}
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
          {description}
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
        <div className="post-grid post-grid-2">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
