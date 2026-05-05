export type Tag = {
  slug: string;
  label: string;
};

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
  content: string;
};

export type Note = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  tags: Tag[];
  body: string;
};
