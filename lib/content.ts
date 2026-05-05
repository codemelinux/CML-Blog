import { Note, Post, Tag } from "@/lib/types";

const tags: Tag[] = [
  { slug: "linux", label: "Linux" },
  { slug: "debugging", label: "Debugging" },
  { slug: "ai-engineering", label: "AI Engineering" },
  { slug: "systems", label: "Systems" },
  { slug: "developer-tools", label: "Developer Tools" }
];

export const posts: Post[] = [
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

export const notes: Note[] = [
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

export function getFeaturedPost() {
  return posts.find((post) => post.featured) ?? posts[0];
}

export function getLatestPosts(limit?: number) {
  return typeof limit === "number" ? posts.slice(0, limit) : posts;
}

export function getLatestNotes(limit?: number) {
  return typeof limit === "number" ? notes.slice(0, limit) : notes;
}

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getNoteBySlug(slug: string) {
  return notes.find((note) => note.slug === slug);
}

export function getPostsByTag(slug: string) {
  return posts.filter((post) => post.tags.some((tag) => tag.slug === slug));
}

export function getNotesByTag(slug: string) {
  return notes.filter((note) => note.tags.some((tag) => tag.slug === slug));
}

export function getAllTags() {
  return tags;
}

export type Pillar = "code" | "intelligence" | "systems";

export function getCategoryPillar(category: string): Pillar {
  const lower = category.toLowerCase();
  if (lower.includes("ai") || lower.includes("intelligence") || lower.includes("machine")) return "intelligence";
  if (lower.includes("system") || lower.includes("linux") || lower.includes("debug") || lower.includes("kernel")) return "systems";
  return "code";
}

export function getPostsByCategory(pillar: Pillar): Post[] {
  return posts.filter((p) => getCategoryPillar(p.category) === pillar);
}

export function getCategoryStats(): Record<Pillar, { count: number; latest: Post | undefined }> {
  const pillars: Pillar[] = ["code", "intelligence", "systems"];
  return Object.fromEntries(
    pillars.map((p) => {
      const items = getPostsByCategory(p);
      return [p, { count: items.length, latest: items[0] }];
    })
  ) as Record<Pillar, { count: number; latest: Post | undefined }>;
}
