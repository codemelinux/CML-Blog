// Developer: Benedict O.
import type { PortableTextBlock } from "@portabletext/react";

export type Tag = {
  slug: string;
  label: string;
};

export type RichTextContent = string | PortableTextBlock[];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readingTime: string;
  category: string;
  featured?: boolean;
  coverImage?: string;
  tags: Tag[];
  content: RichTextContent;
  seoTitle?: string;        // optional override for the browser tab / search title
  seoDescription?: string;  // optional override for the meta description
};

export type Note = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  tags: Tag[];
  body: RichTextContent;
  seoTitle?: string;        // optional override for the browser tab / search title
  seoDescription?: string;  // optional override for the meta description
};
