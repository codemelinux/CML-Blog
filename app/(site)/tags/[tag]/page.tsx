// Developer: Benedict O.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NoteCard } from "@/components/note-card";
import { Pagination } from "@/components/Pagination";
import { PostCard } from "@/components/post-card";
import { getAllTags, getNotesByTag, getPostsByTag } from "@/lib/content";
import { ARTICLE_PAGE_SIZE, NOTE_PAGE_SIZE, paginate, parsePageParam } from "@/lib/pagination";
import { SectionHeading } from "@/components/section-heading";

// Returns static params for every known tag so archive pages prerender at build time
export async function generateStaticParams() {
  const tags = await getAllTags();
  return tags.map((tag) => ({ tag: tag.slug }));
}

// Returns archive metadata from the tag slug in the URL
export function generateMetadata({
  params
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  return params.then(({ tag }) => ({
    title: `Tag: ${tag}`,
    description: `CodeMeLinux posts and notes tagged with ${tag}.`
  }));
}

// Renders one tag archive: heading block, then paginated articles and quick reads filed under the tag
export default async function TagPage({
  params,
  searchParams
}: {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ page?: string; notesPage?: string }>;
}) {
  const { tag } = await params;
  const { page, notesPage } = await searchParams;
  const [posts, notes, allTags] = await Promise.all([
    getPostsByTag(tag),
    getNotesByTag(tag),
    getAllTags()
  ]);

  // Unknown tags 404 instead of rendering an empty archive; known-but-empty ones cannot occur by construction
  if (!allTags.some((known) => known.slug === tag)) {
    notFound();
  }

  const label = allTags.find((known) => known.slug === tag)?.label ?? tag;

  // Articles and quick reads page independently (?page= / ?notesPage=) so a tag with many notes does not bury its articles
  const postsPaged = paginate(posts, parsePageParam(page), ARTICLE_PAGE_SIZE);
  const notesPaged = paginate(notes, parsePageParam(notesPage), NOTE_PAGE_SIZE);

  return (
    <div className="pt-12">
      <Link className="cml-back-link" href="/tags">← All tags</Link>
      <SectionHeading eyebrow="Tagged writing" title={label} description="Articles and notes following the same technical thread." />

      {posts.length === 0 && notes.length === 0 && (
        <p className="py-16 text-center text-sm text-ref-muted">Nothing filed here yet</p>
      )}

      {posts.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-5 font-display text-2xl font-extrabold tracking-tight text-ref-black">Articles</h2>
          <div className="cml-archive-grid">
            {postsPaged.pageItems.map((post) => (
              <PostCard key={post.slug} post={post} headingLevel="h3" />
            ))}
          </div>
          <Pagination page={postsPaged.page} totalPages={postsPaged.totalPages} hrefForPage={(target) => (target === 1 ? `/tags/${tag}` : `/tags/${tag}?page=${target}`)} label="Tagged articles pages" />
        </section>
      )}
      {notes.length > 0 && (
        <section>
          <h2 className="mb-5 font-display text-2xl font-extrabold tracking-tight text-ref-black">Quick reads</h2>
          <div className="cml-note-list">
            {notesPaged.pageItems.map((note) => (
              <NoteCard key={note.slug} note={note} headingLevel="h3" />
            ))}
          </div>
          <Pagination page={notesPaged.page} totalPages={notesPaged.totalPages} hrefForPage={(target) => (target === 1 ? `/tags/${tag}` : `/tags/${tag}?notesPage=${target}`)} label="Tagged quick reads pages" />
        </section>
      )}
    </div>
  );
}
