// Developer: Benedict O.
import type { PortableTextBlock } from "@portabletext/react";
import { episodeLink, episodeReadingTime } from "@/lib/episodeContent";
import type { Note, Post, Tag } from "@/lib/types";

export type EpisodeQuickRead = {
  slug: string;
  title: string;
  excerpt: string;
  body: PortableTextBlock[];
};

type EpisodeBundleInput = {
  episodeNumber: number;
  episodeLabel: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  videoUrl: string;
  coverImage: string;
  publishedAt: string;
  tags: Tag[];
  content: PortableTextBlock[];
  quickReads: EpisodeQuickRead[];
};

// Returns an episode article and its quick reads with consistent metadata and companion links.
export function createEpisodeBundle({ episodeNumber, episodeLabel, slug, title, excerpt, category, videoUrl, coverImage, publishedAt, tags, content, quickReads }: EpisodeBundleInput): { post: Post; notes: Note[] } {
  // Put the watch link after the opening paragraphs so readers can choose either format early.
  const articleContent = [
    ...content.slice(0, 2),
    episodeLink("watch-episode", "Prefer to watch the walkthrough? ", { label: `Watch Episode ${episodeLabel} On YouTube`, href: videoUrl }),
    ...content.slice(2),
    episodeLink("episode-source", `Adapted from CodeMeLinux episode ${episodeNumber}: `, { label: title, href: videoUrl })
  ];

  return {
    post: {
      slug, title, excerpt, category, publishedAt, tags, coverImage,
      featured: true,
      readingTime: episodeReadingTime(articleContent),
      content: articleContent,
      seoTitle: title,
      seoDescription: excerpt
    },
    // Each standalone note leads back to the full explanation and its actual published video.
    notes: quickReads.map((note) => ({
      ...note,
      publishedAt,
      tags,
      body: [
        ...note.body,
        episodeLink("full-article", "For the complete lesson, ", { label: "Read The Full Article", href: `/blog/${slug}` }),
        episodeLink("episode-video", `Follow along with episode ${episodeNumber}: `, { label: "Watch On YouTube", href: videoUrl })
      ]
    }))
  };
}
