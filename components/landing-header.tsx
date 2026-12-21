// Developer: Benedict O.
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CommandPalette } from "@/components/command-palette";
import { PRIMARY_LINKS, TOPICS } from "@/lib/siteNavigation";
import type { Note, Post } from "@/lib/types";

// Returns whether the current route belongs to a navigation destination.
function isLinkActive(pathname: string, href: string): boolean {
  // Home must match exactly so nested pages do not mark it active.
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

// Renders consistent desktop and mobile navigation with directly accessible topics.
export function LandingHeader({ posts, notes }: {
  posts: Pick<Post, "slug" | "title" | "category">[];
  notes: Pick<Note, "slug" | "title">[];
}) {
  const pathname = usePathname() ?? "/";
  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const topicMenu = useRef<HTMLDetailsElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const isMobileOpen = mobilePath === pathname;
  const isTopicActive = TOPICS.some((topic) => topic.href === pathname) || pathname.startsWith("/tags");

  // Closes both menus after navigation and returns no value.
  function closeNavigation() {
    setMobilePath(null);
    if (topicMenu.current) topicMenu.current.open = false;
  }

  // Restores the relevant trigger after Escape so keyboard visitors retain their place.
  function handleEscape(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") {
      const topicWasOpen = topicMenu.current?.open;
      closeNavigation();
      if (topicWasOpen) topicMenu.current?.querySelector("summary")?.focus();
      else mobileButton.current?.focus();
    }
  }

  return (
    <header className="cml-header" onKeyDown={handleEscape}>
      <a className="cml-skip" href="#main-content">Skip to content</a>
      <div className="cml-container cml-header-row">
        <Link href="/" className="cml-brand" aria-label="CodeMeLinux home" onClick={closeNavigation}>
          <span className="cml-brand-mark" aria-hidden="true">&gt;_</span><span>codeMeLinux</span>
        </Link>
        {/* Desktop topics link straight to their archives. */}
        <nav className="cml-desktop-nav" aria-label="Primary">
          {PRIMARY_LINKS.map((link) => <Link key={link.href} href={link.href} aria-current={isLinkActive(pathname, link.href) ? "page" : undefined} onClick={closeNavigation}>{link.label}</Link>)}
          <details className="cml-topic-menu" ref={topicMenu} onBlur={(event) => {
            // Close on departure so the popover does not obscure content after keyboard navigation.
            if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
          }}>
            <summary className={isTopicActive ? "cml-nav-current" : undefined}>Topics <span aria-hidden="true">⌄</span></summary>
            <div className="cml-topic-popover">
              {TOPICS.map((topic) => <Link key={topic.href} href={topic.href} aria-current={pathname === topic.href ? "page" : undefined} onClick={closeNavigation}><strong>{topic.label}</strong><span>{topic.description}</span></Link>)}
              <Link href="/tags" onClick={closeNavigation} aria-current={pathname === "/tags" ? "page" : undefined}>Browse all tags →</Link>
            </div>
          </details>
          <Link href="/about" aria-current={isLinkActive(pathname, "/about") ? "page" : undefined} onClick={closeNavigation}>About</Link>
        </nav>
        <div className="cml-header-actions">
          <CommandPalette posts={posts} notes={notes} />
          <button ref={mobileButton} className="cml-menu-toggle" aria-expanded={isMobileOpen} aria-controls="cml-mobile-nav" onClick={() => setMobilePath(isMobileOpen ? null : pathname)}>{isMobileOpen ? "Close" : "Menu"}</button>
        </div>
      </div>
      {/* Mobile topics stay visible within one menu rather than a nested hover interaction. */}
      <nav id="cml-mobile-nav" className="cml-mobile-nav cml-container" aria-label="Mobile primary" hidden={!isMobileOpen}>
        {[...PRIMARY_LINKS, { href: "/about", label: "About" }].map((link) => <Link key={link.href} href={link.href} aria-current={isLinkActive(pathname, link.href) ? "page" : undefined} onClick={closeNavigation}>{link.label}</Link>)}
        <p>Topics</p>
        {TOPICS.map((topic) => <Link key={topic.href} href={topic.href} className="cml-mobile-topic-link" aria-current={pathname === topic.href ? "page" : undefined} onClick={closeNavigation}>{topic.label}</Link>)}
        <Link href="/tags" className="cml-mobile-topic-link" onClick={closeNavigation}>Browse all tags</Link>
      </nav>
    </header>
  );
}
