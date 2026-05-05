import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { getLatestPosts, getLatestNotes } from "@/lib/content";
import { NoFlashScript, ThemeToggle } from "@/components/theme-provider";
import { ScrollObserver } from "@/components/scroll-observer";
import { CommandPalette } from "@/components/command-palette";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.title}` },
  description: siteConfig.description,
  icons: { icon: "/brand/codemelinux-mark.svg" },
  openGraph: { title: siteConfig.title, description: siteConfig.description, type: "website" },
  twitter: { card: "summary_large_image", title: siteConfig.title, description: siteConfig.description }
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Writing" },
  { href: "/notes", label: "Discoveries" },
  { href: "/about", label: "About" }
];

const footerNav = {
  Writing: [
    { href: "/blog", label: "All Articles" },
    { href: "/blog?category=code", label: "Code" },
    { href: "/blog?category=intelligence", label: "Intelligence" },
    { href: "/blog?category=systems", label: "Systems" }
  ],
  Explore: [
    { href: "/notes", label: "Discoveries" },
    { href: "/tags", label: "Tags" },
    { href: "/about", label: "About" }
  ],
  Connect: [
    { href: siteConfig.socials.github, label: "GitHub" },
    { href: siteConfig.socials.x, label: "X / Twitter" },
    { href: siteConfig.socials.linkedin, label: "LinkedIn" },
    { href: `mailto:${siteConfig.email}`, label: siteConfig.email }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const posts = getLatestPosts();
  const notes = getLatestNotes();

  return (
    <html lang="en" data-theme="dark" className={inter.variable}>
      <head>
        <NoFlashScript />
      </head>
      <body>
        <ScrollObserver />
        <div className="shell" style={{ paddingTop: "20px", paddingBottom: "64px" }}>

          {/* NAV */}
          <header
            className="glass"
            style={{
              position: "sticky", top: "16px", zIndex: 50,
              borderRadius: "14px", padding: "11px 20px",
              display: "flex", justifyContent: "space-between", alignItems: "center",
              marginBottom: "36px"
            }}
          >
            <Link href="/" style={{ fontFamily: "var(--mono)", fontSize: "16px", fontWeight: 800, color: "var(--text)", textDecoration: "none" }}>
              code<span className="grad-text">me</span>linux
            </Link>

            <nav style={{ display: "flex", gap: "2px" }}>
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    fontFamily: "var(--font-sans, system-ui)", fontSize: "13px", fontWeight: 600,
                    color: "var(--muted)", padding: "6px 13px", borderRadius: "7px",
                    border: "1px solid transparent", textDecoration: "none",
                    transition: "all 0.15s"
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <CommandPalette
                posts={posts.map((p) => ({ slug: p.slug, title: p.title, category: p.category }))}
                notes={notes.map((n) => ({ slug: n.slug, title: n.title }))}
              />
              <a
                href="/feed.xml"
                title="RSS Feed"
                aria-label="RSS Feed"
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center",
                  width: "32px", height: "32px", borderRadius: "8px",
                  background: "var(--input-bg)", border: "1px solid var(--border)",
                  color: "var(--sub)", fontSize: "13px", textDecoration: "none",
                  transition: "all 0.15s"
                }}
              >
                ◉
              </a>
              <ThemeToggle />
            </div>
          </header>

          {/* PAGE CONTENT */}
          <main>{children}</main>

          {/* FOOTER */}
          <footer
            className="glass"
            style={{ marginTop: "64px", borderRadius: "16px", padding: "40px 40px 28px" }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: "40px", marginBottom: "32px" }}>
              {/* Brand column */}
              <div>
                <span style={{ fontFamily: "var(--mono)", fontSize: "18px", fontWeight: 800, color: "var(--text)", display: "block", marginBottom: "10px" }}>
                  code<span className="grad-text">me</span>linux
                </span>
                <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: 1.7, maxWidth: "220px", marginBottom: "14px" }}>
                  Field notes across code, intelligence, and systems.
                </p>
                <div style={{ display: "flex", gap: "8px" }}>
                  {[
                    { label: "GitHub", display: "GH", href: siteConfig.socials.github },
                    { label: "X / Twitter", display: "X", href: siteConfig.socials.x },
                    { label: "LinkedIn", display: "LI", href: siteConfig.socials.linkedin }
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      style={{
                        display: "inline-flex", alignItems: "center", justifyContent: "center",
                        width: "30px", height: "30px", borderRadius: "7px",
                        background: "var(--bg2)", border: "1px solid var(--border)",
                        fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 700,
                        color: "var(--sub)", textDecoration: "none"
                      }}
                    >
                      {s.display}
                    </a>
                  ))}
                </div>
              </div>

              {/* Nav columns */}
              {Object.entries(footerNav).map(([heading, links]) => (
                <div key={heading}>
                  <h4 style={{ fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 700, color: "var(--sub)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "14px" }}>
                    {heading}
                  </h4>
                  <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "9px" }}>
                    {links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} style={{ fontSize: "13px", color: "var(--muted)", textDecoration: "none" }}>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom bar */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "20px", borderTop: "1px solid var(--border)" }}>
              <p style={{ fontSize: "12px", color: "var(--sub)" }}>
                © {new Date().getFullYear()} CodeMeLinux · Built with Next.js, Sanity, Vercel
              </p>
              <a
                href="/feed.xml"
                aria-label="Subscribe via RSS"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "6px",
                  fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 700,
                  color: "var(--magenta)",
                  background: "color-mix(in srgb, var(--magenta) 8%, transparent)",
                  border: "1px solid color-mix(in srgb, var(--magenta) 25%, transparent)",
                  padding: "4px 10px", borderRadius: "5px", textDecoration: "none"
                }}
              >
                ◉ RSS Feed
              </a>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
