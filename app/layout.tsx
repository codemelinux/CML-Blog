import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { getLatestPosts, getLatestNotes } from "@/lib/content";
import { NoFlashScript, ThemeToggle } from "@/components/theme-provider";
import { ScrollObserver } from "@/components/scroll-observer";
import { CommandPalette } from "@/components/command-palette";
import { SiteNavLinks } from "@/components/site-nav-links";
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
  {
    label: "Pages",
    children: [
      { href: "/linux",     label: "Linux"     },
      { href: "/ai-intelli", label: "AI Intelli" },
      { href: "/code",      label: "Code"      },
    ],
  },
  { href: "/notes", label: "Discoveries" },
  { href: "/about", label: "About" },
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

const socialIcons = {
  github: "https://api.iconify.design/simple-icons:github.svg",
  x: "https://api.iconify.design/simple-icons:x.svg",
  linkedin: "https://api.iconify.design/simple-icons:linkedin.svg"
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const posts = await getLatestPosts();
  const notes = await getLatestNotes();

  return (
    <html lang="en" data-theme="dark" className={inter.variable} suppressHydrationWarning>
      <head>
        <NoFlashScript />
      </head>
      <body>
        <ScrollObserver />
        <div className="shell site-shell" style={{ paddingTop: "20px", paddingBottom: "64px" }}>

          {/* NAV */}
          <header
            id="site-nav"
            className="glass site-nav"
            style={{
              position: "sticky", top: "16px", zIndex: 50,
              borderRadius: "14px", padding: "11px 20px",
              display: "flex", justifyContent: "space-between", alignItems: "center",
              marginBottom: "36px"
            }}
          >
            <Link
              href="/"
              aria-label="CodeMeLinux home"
              style={{
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "46px",
                height: "46px",
                borderRadius: "12px",
                padding: "2px",
                background: "linear-gradient(135deg, var(--cyan), var(--purple), var(--magenta))",
                boxShadow: "0 0 22px color-mix(in srgb, var(--purple) 38%, transparent)",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "10px",
                  background: "color-mix(in srgb, var(--bg) 90%, black)",
                  border: "1px solid color-mix(in srgb, var(--cyan) 28%, transparent)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                <img
                  src="/brand/codemelinux-mark.svg"
                  alt=""
                  aria-hidden="true"
                  style={{ width: "36px", height: "36px", objectFit: "contain" }}
                />
              </span>
            </Link>

            <SiteNavLinks items={navItems} />

            <div className="site-nav-actions" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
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
                  color: "var(--nav-text)", fontSize: "13px", textDecoration: "none",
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
            className="glass site-footer"
            style={{ marginTop: "64px", borderRadius: "16px", padding: "40px 40px 28px" }}
          >
            <div className="site-footer-grid" style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: "40px", marginBottom: "32px" }}>
              {/* Brand column */}
              <div>
                <Link
                  href="/"
                  aria-label="CodeMeLinux home"
                  style={{
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "46px",
                    height: "46px",
                    borderRadius: "12px",
                    padding: "2px",
                    background: "linear-gradient(135deg, var(--cyan), var(--purple), var(--magenta))",
                    boxShadow: "0 0 22px color-mix(in srgb, var(--purple) 28%, transparent)",
                    marginBottom: "12px",
                  }}
                >
                  <span
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "10px",
                      background: "color-mix(in srgb, var(--bg) 90%, black)",
                      border: "1px solid color-mix(in srgb, var(--cyan) 28%, transparent)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src="/brand/codemelinux-mark.svg"
                      alt=""
                      aria-hidden="true"
                      style={{ width: "36px", height: "36px", objectFit: "contain" }}
                    />
                  </span>
                </Link>
                <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: 1.7, maxWidth: "220px", marginBottom: "14px" }}>
                  Field notes across code, intelligence, and systems.
                </p>
                <div style={{ display: "flex", gap: "8px" }}>
                  {[
                    { label: "GitHub", icon: socialIcons.github, href: siteConfig.socials.github },
                    { label: "X / Twitter", icon: socialIcons.x, href: siteConfig.socials.x },
                    { label: "LinkedIn", icon: socialIcons.linkedin, href: siteConfig.socials.linkedin }
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      style={{
                        display: "inline-flex", alignItems: "center", justifyContent: "center",
                        width: "30px", height: "30px", borderRadius: "7px",
                        background: "var(--bg2)", border: "1px solid var(--border)",
                        textDecoration: "none"
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: "15px",
                          height: "15px",
                          background: "var(--text2)",
                          WebkitMask: `url(${s.icon}) center / contain no-repeat`,
                          mask: `url(${s.icon}) center / contain no-repeat`,
                        }}
                      />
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
            <div className="site-footer-bottom" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "20px", borderTop: "1px solid var(--border)" }}>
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
