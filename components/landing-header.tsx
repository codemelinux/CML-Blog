// Developer: Benedict O.
import Link from "next/link";
import { CommandPalette } from "@/components/command-palette";
import type { Note, Post } from "@/lib/types";

// Landing nav links; Pillars points at the pillars section on the home page until a pillar index page exists
const NAV_LINKS = [
  { href: "/", label: "Showcase", active: true },
  { href: "/blog", label: "Articles", active: false },
  { href: "/notes", label: "Discoveries", active: false },
  { href: "/#pillars", label: "Pillars", active: false },
  { href: "/about", label: "About", active: false }
] as const;

// Renders the landing header that sits inside the dark hero: prompt mark, quiet nav, search trigger, and one primary action
export function LandingHeader({
  posts,
  notes
}: {
  posts: Pick<Post, "slug" | "title" | "category">[];
  notes: Pick<Note, "slug" | "title">[];
}) {
  return (
    <header className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-4 px-6 py-6">
      {/* Logo: the >_ prompt mark is the signature detail, kept in one solid neon disc */}
      <Link href="/" className="flex items-center gap-2.5" aria-label="CodeMeLinux home">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ref-neon font-mono text-xs font-bold text-ref-black">&gt;_</span>
        <span className="font-display text-lg font-bold tracking-tight">codeMeLinux</span>
      </Link>

      {/* Primary nav; Showcase is the current page, so it carries the neon underline */}
      <nav aria-label="Primary" className="flex flex-wrap items-center gap-7 text-sm font-medium">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            aria-current={link.active ? "page" : undefined}
            className={link.active ? "border-b-2 border-ref-neon pb-1 text-ref-neon" : "text-white/80 transition-colors hover:text-white"}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Search trigger plus the single primary action; everything else stays quiet text */}
      <div className="flex items-center gap-3">
        <CommandPalette
          variant="landing"
          posts={posts}
          notes={notes}
        />
        <Link href="/blog" className="rounded-full bg-ref-neon px-5 py-2.5 text-sm font-semibold text-ref-black transition-colors hover:bg-ref-neon-hover">
          Explore Writing
        </Link>
      </div>
    </header>
  );
}
