// Developer: Benedict O.
import { cache } from "react";
import { createClient, groq } from "next-sanity";
import { toPlainText, type PortableTextBlock } from "@portabletext/react";
import type { Note, Post, Tag } from "@/lib/types";
import { isSanityConfigured } from "@/lib/sanity";
import { EPISODE_ONE_POST } from "@/lib/episodeOnePost";

const tags: Tag[] = [
  { slug: "linux", label: "Linux" },
  { slug: "debugging", label: "Debugging" },
  { slug: "ai-engineering", label: "AI Engineering" },
  { slug: "systems", label: "Systems" },
  { slug: "developer-tools", label: "Developer Tools" }
];

const seedPosts: Post[] = [
  EPISODE_ONE_POST,
  {
    slug: "reading-linux-failures-from-the-terminal-up",
    title: "Reading Linux Failures From the Terminal Up",
    excerpt:
      "A practical method for moving from noisy logs to a useful theory of what broke.",
    publishedAt: "2026-04-22",
    readingTime: "8 min read",
    category: "Systems Debugging",
    featured: true,
    coverImage:
      "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=1200&q=80",
    tags: [tags[0], tags[1], tags[3]],
    content: `## Start with the shape of the failure

Good debugging starts before the first fix. Look for the boundary: one host or many, one user or all users, one deploy or a slow drift.

## Build a terminal-first loop

Use the shell to collect small, repeatable facts. The goal is not to run every command you know. The goal is to reduce the next unknown.

\`\`\`ts
const checks = ["journalctl", "systemctl", "ss", "df", "dmesg"]
const nextStep = checks.find((tool) => toolExplainsTheSymptom(tool))
\`\`\`

## Write down the theory

Every useful debugging session has a theory, evidence, and a next command. Without those three, terminal output becomes noise.

> The shell is fastest when it is attached to a careful hypothesis.`
  },
  {
    slug: "ai-features-need-systems-thinking",
    title: "AI Features Need Systems Thinking",
    excerpt:
      "LLM calls are only one part of the system. Reliability comes from context, boundaries, fallbacks, and measurement.",
    publishedAt: "2026-04-14",
    readingTime: "7 min read",
    category: "AI Engineering",
    coverImage:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    tags: [tags[2], tags[3]],
    content: `## The model is not the product

An AI feature ships as a system: prompt, data retrieval, guardrails, UI states, evaluation, and rollback.

## Design for boring failure

The best AI experiences make uncertainty visible. Users should know when the system is confident, waiting, constrained, or unable to continue.

## Measure the path

Track the full path from user intent to model response to final user action. That is where product quality lives.`
  },
  {
    slug: "small-tools-that-make-debugging-repeatable",
    title: "Small Tools That Make Debugging Repeatable",
    excerpt:
      "Why tiny scripts, command aliases, and structured notes can beat a larger observability project at the start.",
    publishedAt: "2026-04-02",
    readingTime: "5 min read",
    category: "Developer Tools",
    coverImage:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
    tags: [tags[1], tags[4], tags[0]],
    content: `## Repeatability beats memory

If a command helped once, capture it. The second failure should start from a known baseline rather than a vague memory.

## Keep tools close to the work

Small tools win when they live beside the repo, the runbook, or the service they explain.

## Make output boring

Good diagnostic output is narrow, named, and easy to compare across runs.`
  }
];

const seedNotes: Note[] = [
  {
    slug: "logs-are-interface-design",
    title: "Logs are interface design",
    excerpt:
      "A log line is a UI for the engineer who gets paged later. Make it readable, scoped, and useful.",
    publishedAt: "2026-04-25",
    tags: [tags[1], tags[3]],
    body:
      "The best logs answer what happened, where it happened, and which identifier connects the next command."
  },
  {
    slug: "prompts-need-version-control",
    title: "Prompts need version control",
    excerpt:
      "If a prompt changes behavior in production, it deserves the same review discipline as code.",
    publishedAt: "2026-04-18",
    tags: [tags[2], tags[4]],
    body:
      "Prompt changes alter product behavior. Store versions, track evaluation results, and make rollback boring."
  },
  {
    slug: "linux-first-is-a-debugging-advantage",
    title: "Linux-first is a debugging advantage",
    excerpt:
      "Knowing the operating system gives you better questions before you reach for a dashboard.",
    publishedAt: "2026-04-09",
    tags: [tags[0], tags[1]],
    body:
      "A dashboard can show symptoms, but the OS often tells you the mechanism: files, sockets, processes, memory, pressure."
  }
];

type SanityPost = {
  title?: string;
  slug?: string;
  excerpt?: string;
  publishedAt?: string;
  category?: string;
  featured?: boolean;
  coverImage?: string;
  tags?: string[];
  content?: PortableTextBlock[];
  seoTitle?: string;
  seoDescription?: string;
};

type SanityNote = {
  title?: string;
  slug?: string;
  excerpt?: string;
  publishedAt?: string;
  tags?: string[];
  body?: PortableTextBlock[];
  seoTitle?: string;
  seoDescription?: string;
};

const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "your-project-id",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-05-06",
  useCdn: process.env.NODE_ENV === "production"
});

const postQuery = groq`*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  category,
  featured,
  "coverImage": coverImage.asset->url,
  tags,
  seoTitle,
  seoDescription,
  "content": body[]{
    ...,
    _type == "image" => {
      ...,
      "url": asset->url,
      "alt": coalesce(alt, "")
    }
  }
}`;

const noteQuery = groq`*[_type == "note" && defined(slug.current)] | order(publishedAt desc) {
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  tags,
  seoTitle,
  seoDescription,
  "body": body[]{
    ...,
    _type == "image" => {
      ...,
      "url": asset->url,
      "alt": coalesce(alt, "")
    }
  }
}`;

// Single-document variants so detail pages fetch one post/note instead of every body in the dataset
const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0] {
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  category,
  featured,
  "coverImage": coverImage.asset->url,
  tags,
  seoTitle,
  seoDescription,
  "content": body[]{
    ...,
    _type == "image" => {
      ...,
      "url": asset->url,
      "alt": coalesce(alt, "")
    }
  }
}`;

const noteBySlugQuery = groq`*[_type == "note" && slug.current == $slug][0] {
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  tags,
  seoTitle,
  seoDescription,
  "body": body[]{
    ...,
    _type == "image" => {
      ...,
      "url": asset->url,
      "alt": coalesce(alt, "")
    }
  }
}`;

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toTag(value: string): Tag {
  return { slug: slugify(value), label: value };
}

function portableTextToString(value: PortableTextBlock[] | undefined) {
  return value && value.length > 0 ? toPlainText(value) : "";
}

function estimateReadingTime(value: PortableTextBlock[] | undefined) {
  const words = portableTextToString(value).split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 220))} min read`;
}

function normalizePost(post: SanityPost): Post | null {
  if (!post.slug || !post.title) return null;
  const content = post.content ?? [];
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt || portableTextToString(content).slice(0, 220),
    publishedAt: post.publishedAt || new Date().toISOString(),
    readingTime: estimateReadingTime(content),
    category: post.category || "Code",
    featured: post.featured,
    coverImage: post.coverImage,
    tags: (post.tags ?? []).filter(Boolean).map(toTag),
    content,
    seoTitle: post.seoTitle,
    seoDescription: post.seoDescription
  };
}

function normalizeNote(note: SanityNote): Note | null {
  if (!note.slug || !note.title) return null;
  const body = note.body ?? [];
  return {
    slug: note.slug,
    title: note.title,
    excerpt: note.excerpt || portableTextToString(body).slice(0, 180),
    publishedAt: note.publishedAt || new Date().toISOString(),
    tags: (note.tags ?? []).filter(Boolean).map(toTag),
    body,
    seoTitle: note.seoTitle,
    seoDescription: note.seoDescription
  };
}

// Returns published posts with the episode available even when Sanity contains other articles.
function includeEpisodeOne(posts: Post[]): Post[] {
  // A CMS version of the same slug takes precedence so future editorial updates can live in Sanity.
  const publishedPosts = posts.some((post) => post.slug === EPISODE_ONE_POST.slug)
    ? posts
    : [EPISODE_ONE_POST, ...posts];
  // Keep archives, feeds, and category pages in publication order without mutating cached data.
  return [...publishedPosts].sort((first, second) => Date.parse(second.publishedAt) - Date.parse(first.publishedAt));
}

// Returns cached CMS content with local fallbacks when the dataset is empty or unavailable.
const getContentData = cache(async () => {
  if (!isSanityConfigured()) {
    return { posts: seedPosts, notes: seedNotes };
  }

  try {
    // Revalidate hourly so newly published Sanity content appears without a redeploy
    const fetchOptions = { next: { revalidate: 3600 } };
    const [sanityPosts, sanityNotes] = await Promise.all([
      sanityClient.fetch<SanityPost[]>(postQuery, {}, fetchOptions),
      sanityClient.fetch<SanityNote[]>(noteQuery, {}, fetchOptions)
    ]);

    const posts = sanityPosts.map(normalizePost).filter((post): post is Post => Boolean(post));
    const notes = sanityNotes.map(normalizeNote).filter((note): note is Note => Boolean(note));

    return {
      posts: includeEpisodeOne(posts.length > 0 ? posts : seedPosts),
      notes: notes.length > 0 ? notes : seedNotes
    };
  } catch (error) {
    // Log before falling back: silent seed content would hide a real Sanity outage behind demo posts
    console.error("[content] Sanity fetch failed, falling back to seed content:", error);
    return { posts: seedPosts, notes: seedNotes };
  }
});

export async function getFeaturedPost() {
  const { posts } = await getContentData();
  return posts.find((post) => post.featured) ?? posts[0];
}

export async function getLatestPosts(limit?: number) {
  const { posts } = await getContentData();
  return typeof limit === "number" ? posts.slice(0, limit) : posts;
}

export async function getLatestNotes(limit?: number) {
  const { notes } = await getContentData();
  return typeof limit === "number" ? notes.slice(0, limit) : notes;
}

// Fetch one post by slug from Sanity, falling back to seed content when Sanity is empty or unavailable
const fetchPostBySlug = cache(async (slug: string): Promise<Post | undefined> => {
  if (isSanityConfigured()) {
    try {
      const post = await sanityClient.fetch<SanityPost | null>(
        postBySlugQuery,
        { slug },
        { next: { revalidate: 3600 } }
      );
      const normalized = post ? normalizePost(post) : null;
      if (normalized) return normalized;
    } catch (error) {
      console.error(`[content] Failed to fetch post "${slug}" from Sanity:`, error);
    }
  }
  const { posts } = await getContentData();
  return posts.find((post) => post.slug === slug);
});

export async function getPostBySlug(slug: string) {
  return fetchPostBySlug(slug);
}

// Fetch one note by slug from Sanity, falling back to seed content when Sanity is empty or unavailable
const fetchNoteBySlug = cache(async (slug: string): Promise<Note | undefined> => {
  if (isSanityConfigured()) {
    try {
      const note = await sanityClient.fetch<SanityNote | null>(
        noteBySlugQuery,
        { slug },
        { next: { revalidate: 3600 } }
      );
      const normalized = note ? normalizeNote(note) : null;
      if (normalized) return normalized;
    } catch (error) {
      console.error(`[content] Failed to fetch note "${slug}" from Sanity:`, error);
    }
  }
  const { notes } = await getContentData();
  return notes.find((note) => note.slug === slug);
});

export async function getNoteBySlug(slug: string) {
  return fetchNoteBySlug(slug);
}

export async function getPostsByTag(slug: string) {
  const { posts } = await getContentData();
  return posts.filter((post) => post.tags.some((tag) => tag.slug === slug));
}

export async function getNotesByTag(slug: string) {
  const { notes } = await getContentData();
  return notes.filter((note) => note.tags.some((tag) => tag.slug === slug));
}

export async function getAllTags() {
  const { posts, notes } = await getContentData();
  const tagMap = new Map<string, Tag>();
  [...posts, ...notes].flatMap((item) => item.tags).forEach((tag) => tagMap.set(tag.slug, tag));
  return [...tagMap.values()];
}

export type Pillar = "code" | "intelligence" | "systems";

// Whole-word matching, so a category like "Available tooling" is not misread as AI work
const INTELLIGENCE_TERMS = new Set(["ai", "llm", "ml", "intelligence", "artificial", "machine", "learning"]);
const SYSTEMS_TERMS = new Set(["linux", "system", "systems", "debug", "debugging", "kernel", "observability", "infrastructure"]);

export function getCategoryPillar(category: string): Pillar {
  const words = category.toLowerCase().match(/[a-z]+/g) ?? [];
  if (words.some((word) => INTELLIGENCE_TERMS.has(word))) return "intelligence";
  if (words.some((word) => SYSTEMS_TERMS.has(word))) return "systems";
  return "code";
}

// Counts items published in the current calendar month, for the honest "new this month" badge
export function countNewThisMonth(items: { publishedAt: string }[]): number {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  return items.filter((item) => new Date(item.publishedAt).getTime() >= monthStart).length;
}

export async function getPostsByCategory(pillar: Pillar): Promise<Post[]> {
  const posts = await getLatestPosts();
  return posts.filter((post) => getCategoryPillar(post.category) === pillar);
}

export async function getCategoryStats(): Promise<Record<Pillar, { count: number; latest: Post | undefined }>> {
  const posts = await getLatestPosts();
  const pillars: Pillar[] = ["code", "intelligence", "systems"];
  return Object.fromEntries(
    pillars.map((pillar) => {
      const items = posts.filter((post) => getCategoryPillar(post.category) === pillar);
      return [pillar, { count: items.length, latest: items[0] }];
    })
  ) as Record<Pillar, { count: number; latest: Post | undefined }>;
}
