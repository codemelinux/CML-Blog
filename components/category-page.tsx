// Developer: Benedict O.
import { Pagination } from "@/components/Pagination";
import { PostCard } from "@/components/post-card";
import { getPostsByCategory, type Pillar } from "@/lib/content";
import { ARTICLE_PAGE_SIZE, paginate } from "@/lib/pagination";
import { TopicNav } from "@/components/TopicNav";
import { SectionHeading } from "@/components/section-heading";

type CategoryPageProps = {
  pillar: Pillar;
  eyebrow: string;
  heading: string; // Retained for existing topic route props.
  description: string;
  basePath: string; // this topic's own route, so pager links stay on the same archive
  page?: number; // requested page from ?page=, already parsed by the route
};

// Renders a pillar landing page: shared heading block over one paginated page of that pillar's articles
export async function CategoryPage({ pillar, eyebrow, description, basePath, page = 1 }: CategoryPageProps) {
  const posts = await getPostsByCategory(pillar);
  // Six tall cards per page, like the main archive, so topic pages end instead of scrolling forever
  const paged = paginate(posts, page, ARTICLE_PAGE_SIZE);

  return (
    <div className="pt-12">
      {/* Heading block mirrors the landing page rhythm: mono eyebrow, display headline, hairline rule */}
      <SectionHeading eyebrow="Articles by topic" title={eyebrow} description={description} />
      <TopicNav active={pillar} />

      {posts.length === 0 ? (
        <p className="py-16 text-center text-sm text-ref-muted">No posts here yet. Check back soon.</p>
      ) : (
        <>
          <div className="cml-archive-grid">
            {paged.pageItems.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
          <Pagination page={paged.page} totalPages={paged.totalPages} hrefForPage={(target) => (target === 1 ? basePath : `${basePath}?page=${target}`)} label={`${eyebrow} pages`} />
        </>
      )}
    </div>
  );
}
