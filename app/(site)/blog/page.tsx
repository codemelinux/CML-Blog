// Developer: Benedict O.
import type { Metadata } from "next";
import Link from "next/link";
import { PostCard } from "@/components/post-card";
import { SectionHeading } from "@/components/section-heading";
import { getLatestPosts, getPostsByCategory, type Pillar } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  description: "Systems debugging, AI engineering, Linux tooling, and technical deep dives."
};

const FILTERS: { value: Pillar | "all"; label: string }[] = [
  { value: "all", label: "All writing" },
  { value: "code", label: "Code" },
  { value: "intelligence", label: "Intelligence" },
  { value: "systems", label: "Systems" }
];

// Validates the ?category= param against the known pillars so a junk value falls back to showing everything
function parsePillar(value: string | undefined): Pillar | "all" {
  return FILTERS.some((filter) => filter.value === value) ? (value as Pillar | "all") : "all";
}

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const active = parsePillar(category);
  const posts = active === "all" ? await getLatestPosts() : await getPostsByCategory(active);

  return (
    <div style={{ marginBottom: "64px" }}>
      <SectionHeading
        eyebrow="All Writing"
        title="Systems essays with terminal-level detail."
        description="Polished work on Linux debugging, AI implementation, developer tools, and the architecture decisions behind reliable software."
        viewAllHref="/notes"
        viewAllLabel="Read discoveries →"
      />

      {/* Category filter — sentence case, active filter shown with surface + weight rather than a coloured bar */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px" }} role="group" aria-label="Filter articles by category">
        {FILTERS.map((filter) => {
          const isActive = filter.value === active;
          return (
            <Link
              key={filter.value}
              href={filter.value === "all" ? "/blog" : `/blog?category=${filter.value}`}
              aria-current={isActive ? "true" : undefined}
              style={{
                fontFamily: "var(--font-sans, system-ui)",
                fontSize: "13px",
                fontWeight: isActive ? 700 : 500,
                color: isActive ? "var(--text)" : "var(--muted)",
                background: isActive ? "color-mix(in srgb, var(--purple) 14%, transparent)" : "var(--bg2)",
                border: `1px solid ${isActive ? "color-mix(in srgb, var(--purple) 45%, transparent)" : "var(--border)"}`,
                borderRadius: "20px",
                padding: "6px 14px",
                textDecoration: "none"
              }}
            >
              {filter.label}
            </Link>
          );
        })}
      </div>

      {posts.length === 0 ? (
        <p style={{ fontSize: "14px", color: "var(--muted)", textAlign: "center", padding: "64px 0" }}>
          No articles in this category yet — check back soon.
        </p>
      ) : (
        <div className="post-grid post-grid-2" style={{ display: "grid", gap: "14px", gridTemplateColumns: "repeat(2, 1fr)" }}>
          {posts.map((post) => <PostCard key={post.slug} post={post} />)}
        </div>
      )}
    </div>
  );
}
