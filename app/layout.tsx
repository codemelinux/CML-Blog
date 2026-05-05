import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.title}`
  },
  description: siteConfig.description,
  icons: {
    icon: "/brand/codemelinux-mark.svg"
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description
  }
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Writing" },
  { href: "/notes", label: "Discoveries" },
  { href: "/about", label: "About" },
  { href: "/studio", label: "Admin" }
];

function Wordmark({ size = "text-2xl" }: { size?: string }) {
  return (
    <span className={`wordmark ${size}`} aria-label="CodeMeLinux">
      code<span className="wordmark-me">me</span>linux
    </span>
  );
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" className={inter.variable}>
      <body>
        <div className="grain" />
        <div className="shell pb-16 pt-5">
          <header className="surface sticky top-4 z-20 rounded-lg px-4 py-3">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <Link href="/" className="flex min-w-0 items-center gap-3">
                <Image
                  src="/brand/codemelinux-mark.svg"
                  alt=""
                  width={54}
                  height={54}
                  priority
                  className="rounded-md border border-[var(--border-strong)]"
                />
                <div className="min-w-0">
                  <p>
                    <Wordmark />
                  </p>
                  <p className="muted truncate font-mono text-xs">
                    {siteConfig.tagline}
                  </p>
                </div>
              </Link>
              <nav className="flex flex-wrap gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-md border border-transparent px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted-strong)] transition hover:border-[var(--border-strong)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </header>
          <main className="pt-8">{children}</main>
          <footer className="mt-12 rounded-lg border border-[var(--border)] bg-[rgba(8,15,10,0.72)] px-6 py-8 text-sm text-[var(--muted)]">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <p>
                <Wordmark size="text-lg" /> publishes field notes across code,
                intelligence, and systems.
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.16em]">
                Next.js App Router / Sanity-ready / Vercel
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
