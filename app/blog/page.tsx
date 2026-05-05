import type { Metadata } from "next";
import { PostCard } from "@/components/post-card";
import { SectionHeading } from "@/components/section-heading";
import { getLatestPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  description: "Systems debugging, AI engineering, Linux tooling, and technical deep dives."
};

export default function BlogPage() {
  const posts = getLatestPosts();

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="All Writing"
        title="Systems essays with terminal-level detail."
        description="Polished work on Linux debugging, AI implementation, developer tools, and the architecture decisions behind reliable software."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
