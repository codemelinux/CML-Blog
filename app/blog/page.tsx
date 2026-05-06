import type { Metadata } from "next";
import { PostCard } from "@/components/post-card";
import { SectionHeading } from "@/components/section-heading";
import { getLatestPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  description: "Systems debugging, AI engineering, Linux tooling, and technical deep dives."
};

export default async function BlogPage() {
  const posts = await getLatestPosts();

  return (
    <div style={{ marginBottom: "64px" }}>
      <SectionHeading
        eyebrow="All Writing"
        title="Systems essays with terminal-level detail."
        description="Polished work on Linux debugging, AI implementation, developer tools, and the architecture decisions behind reliable software."
        viewAllHref="/notes"
        viewAllLabel="Read discoveries →"
      />
      <div style={{ display: "grid", gap: "14px", gridTemplateColumns: "repeat(2, 1fr)" }}>
        {posts.map((post) => <PostCard key={post.slug} post={post} />)}
      </div>
    </div>
  );
}
