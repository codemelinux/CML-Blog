import Image from "next/image";
import Link from "next/link";
import { Post } from "@/lib/types";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="surface group overflow-hidden rounded-lg transition duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]">
      <div className="relative h-52 border-b border-[var(--border)]">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover opacity-80 grayscale transition duration-500 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020402] via-transparent to-transparent" />
      </div>
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
          <span className="text-[var(--accent)]">{post.category}</span>
          <span>/</span>
          <span>{post.readingTime}</span>
        </div>
        <div>
          <h3 className="display text-2xl font-black leading-tight">{post.title}</h3>
          <p className="muted mt-3 leading-7">{post.excerpt}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag.slug} className="tag">
              {tag.label}
            </span>
          ))}
        </div>
        <Link href={`/blog/${post.slug}`} className="terminal-link inline-flex text-sm">
          Read article
        </Link>
      </div>
    </article>
  );
}
