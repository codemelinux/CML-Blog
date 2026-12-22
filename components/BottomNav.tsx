// Developer: Benedict O.
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TOPICS } from "@/lib/siteNavigation";

// One-stroke icon fragments on a 24 grid, so every bottom-bar icon shares one size, stroke, and cap style
const ICONS = {
  home: (
    <>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6.5 9.8V20h11V9.8" />
      <path d="M10 20v-4.5h4V20" />
    </>
  ),
  articles: (
    <>
      <rect x="6" y="3.5" width="12" height="17" rx="2" />
      <path d="M9 8.5h6" />
      <path d="M9 12h6" />
      <path d="M9 15.5h4" />
    </>
  ),
  topics: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </>
  ),
  about: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5.5 19.5c1.4-3.2 3.8-4.8 6.5-4.8s5.1 1.6 6.5 4.8" />
    </>
  ),
};

// Bottom-bar destinations mirror the header's primary links plus About; Topics lands on the archive's browse-by-topic cards
const ITEMS = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/blog", label: "Articles", icon: "articles" },
  { href: "/blog#browse-topics", label: "Topics", icon: "topics" },
  { href: "/about", label: "About", icon: "about" },
] as const;

// Returns whether a bottom-bar item owns the current route; Home matches exactly so inner pages never light it
function isItemActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  // The Topics item points at the archive anchor, so its active state follows the topic routes instead of the hash
  if (href === "/blog#browse-topics") return TOPICS.some((topic) => topic.href === pathname) || pathname.startsWith("/tags");
  return pathname === href || pathname.startsWith(href + "/");
}

// Renders the fixed mobile bottom navigation: primary destinations within thumb reach, hidden on wider screens by CSS
export function BottomNav() {
  const pathname = usePathname() ?? "";

  return (
    <nav className="cml-bottom-nav" aria-label="Mobile">
      {ITEMS.map((item) => {
        const isActive = isItemActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={isActive ? "cml-bottom-item is-active" : "cml-bottom-item"}
            aria-current={isActive ? "page" : undefined}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              {ICONS[item.icon]}
            </svg>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
