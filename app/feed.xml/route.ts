// Developer: Benedict O.
import { getLatestNotes, getLatestPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";

// Escapes the five XML-special characters so post titles/excerpts cannot break the feed markup
function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Serves an RSS 2.0 feed combining articles and discoveries, newest first
export async function GET() {
  const [posts, notes] = await Promise.all([getLatestPosts(), getLatestNotes()]);

  const items = [
    ...posts.map((post) => ({
      title: post.title,
      link: `${siteConfig.url}/blog/${post.slug}`,
      description: post.excerpt,
      pubDate: new Date(post.publishedAt).toUTCString(),
      category: post.category
    })),
    ...notes.map((note) => ({
      title: note.title,
      link: `${siteConfig.url}/notes/${note.slug}`,
      description: note.excerpt,
      pubDate: new Date(note.publishedAt).toUTCString(),
      category: "Discovery"
    }))
  ].sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.title)}</title>
    <link>${escapeXml(siteConfig.url)}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <atom:link href="${escapeXml(siteConfig.url)}/feed.xml" rel="self" type="application/rss+xml" />
${items.map((item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${item.pubDate}</pubDate>
      <category>${escapeXml(item.category)}</category>
    </item>`).join("\n")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      // Let CDNs cache the feed for an hour instead of regenerating it on every request
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400"
    }
  });
}
