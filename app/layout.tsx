// Developer: Benedict O.
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/lib/site";
import { NoFlashScript } from "@/components/theme-provider";
import "./globals.css";

// Body font for the whole site; the landing design pairs it with Jakarta for display text
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
  display: "swap"
});

// Display font for landing headlines and the logo wordmark
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap"
});

// Mono font for terminal cards, eyebrows, and badges on the landing page
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap"
});

// Phone-first viewport: device width with cover so notched screens use safe-area insets in CSS
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.title}` },
  description: siteConfig.description,
  icons: { icon: "/brand/codemelinux-mark.svg" },
  openGraph: { title: siteConfig.title, description: siteConfig.description, type: "website" },
  twitter: { card: "summary_large_image", title: siteConfig.title, description: siteConfig.description }
};

// Root layout: only the document shell, fonts, and theme bootstrap.
// The glass site shell lives in app/(site)/layout.tsx so the full-bleed landing page at /
// is not trapped inside the 1100px shell width.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <NoFlashScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
