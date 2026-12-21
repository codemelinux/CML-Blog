// Developer: Benedict O.
import type { MetadataRoute } from "next";
import { getAllTags, getLatestNotes, getLatestPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, notes, tags] = await Promise.all([
    getLatestPosts(),
    getLatestNotes(),
    getAllTags()
  ]);

  const staticRoutes = ["", "/blog", "/notes", "/tags", "/linux", "/ai-intelli", "/code", "/about"].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date()
  }));

  const postRoutes = posts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt)
  }));

  const noteRoutes = notes.map((note) => ({
    url: `${siteConfig.url}/notes/${note.slug}`,
    lastModified: new Date(note.publishedAt)
  }));

  const tagRoutes = tags.map((tag) => ({
    url: `${siteConfig.url}/tags/${tag.slug}`,
    lastModified: new Date()
  }));

  return [...staticRoutes, ...postRoutes, ...noteRoutes, ...tagRoutes];
}
