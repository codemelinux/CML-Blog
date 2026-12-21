// Developer: Benedict O.
import Link from "next/link";
import { siteConfig } from "@/lib/site";

// Footer link columns; only routes that exist today are listed, so nothing links to a page that has not been built yet
const FOOTER_COLUMNS = [
  {
    heading: "Writing",
    links: [
      { href: "/blog", label: "Articles" },
      { href: "/notes", label: "Discoveries" },
      { href: "/#pillars", label: "Pillars" }
    ]
  },
  {
    heading: "Explore",
    links: [
      { href: "/tags", label: "Tags Index" },
      { href: "/about", label: "About & Portfolio" }
    ]
  }
] as const;

// Renders the ice-toned landing footer: brand line, quiet link columns, and connect links from siteConfig
export function LandingFooter() {
  return (
    <footer className="border-t border-ref-border bg-ref-ice">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-8 px-6 py-12 md:grid-cols-12">
        {/* Brand column */}
        <div className="flex flex-col gap-3 md:col-span-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ref-black font-mono text-xs font-bold text-ref-neon">&gt;_</span>
            <span className="font-display text-base font-bold text-ref-black">codeMeLinux</span>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-ref-muted">
            From systems debugging to AI engineering. Published by Benedict Odumegwu Ugbaja in Kuala Lumpur.
          </p>
        </div>

        {/* Link columns share one quiet text style so the footer stays chrome, not content */}
        {FOOTER_COLUMNS.map((column) => (
          <div key={column.heading} className="flex flex-col gap-1.5 text-xs md:col-span-2">
            <span className="mb-1 font-mono font-bold text-ref-black">{column.heading}</span>
            {column.links.map((link) => (
              <Link key={link.label} href={link.href} className="text-ref-muted transition-colors hover:text-ref-black">
                {link.label}
              </Link>
            ))}
          </div>
        ))}

        {/* Connect column: email and GitHub come from siteConfig so they stay in sync with the rest of the site */}
        <div className="flex flex-col gap-1.5 text-xs md:col-span-3">
          <span className="mb-1 font-mono font-bold text-ref-black">Connect</span>
          <a href={`mailto:${siteConfig.email}`} className="text-ref-muted transition-colors hover:text-ref-black">
            {siteConfig.email}
          </a>
          <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="text-ref-muted transition-colors hover:text-ref-black">
            GitHub · @codemelinux
          </a>
          <a href="/feed.xml" className="font-mono font-bold text-ref-black">
            RSS Feed
          </a>
        </div>
      </div>
    </footer>
  );
}
