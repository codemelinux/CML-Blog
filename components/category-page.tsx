// Developer: Benedict O.
import { PostCard } from "@/components/post-card";
import { getPostsByCategory, type Pillar } from "@/lib/content";
import { TopicNav } from "@/components/TopicNav";
import { SectionHeading } from "@/components/section-heading";

type CategoryPageProps = {
  pillar: Pillar;
  eyebrow: string;
  heading: string; // Retained for existing topic route props.
  description: string;
};

// Renders a pillar landing page: shared heading block over a two-column grid of that pillar's articles
export async function CategoryPage({ pillar, eyebrow, description }: CategoryPageProps) {
  const posts = await getPostsByCategory(pillar);

  return (
    <div className="pt-12">
      {/* Heading block mirrors the landing page rhythm: mono eyebrow, display headline, hairline rule */}
      <SectionHeading eyebrow="Articles by topic" title={eyebrow} description={description} />
      <TopicNav active={pillar} />

      {posts.length === 0 ? (
        <p className="py-16 text-center text-sm text-ref-muted">No posts here yet. Check back soon.</p>
      ) : (
        <div className="cml-archive-grid">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
