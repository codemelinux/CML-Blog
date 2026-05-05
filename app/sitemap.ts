import type { MetadataRoute } from "next";
import { getAllTags, getLatestNotes, getLatestPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/blog", "/notes", "/about", "/studio"].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date()
  }));

  const postRoutes = getLatestPosts().map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt)
  }));

  const noteRoutes = getLatestNotes().map((note) => ({
    url: `${siteConfig.url}/notes/${note.slug}`,
    lastModified: new Date(note.publishedAt)
  }));

  const tagRoutes = getAllTags().map((tag) => ({
    url: `${siteConfig.url}/tags/${tag.slug}`,
    lastModified: new Date()
  }));

  return [...staticRoutes, ...postRoutes, ...noteRoutes, ...tagRoutes];
}
