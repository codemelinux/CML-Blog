// Developer: Benedict O.
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/lib/site";
import { BottomNav } from "@/components/BottomNav";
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

// Phone-first viewport: device width with cover so notched screens use safe-area insets in CSS.
// themeColor tints the browser chrome and the installed app's status bar to the icon tile colour.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#020402"
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.title}` },
  description: siteConfig.description,
  applicationName: siteConfig.title,
  // iOS ignores the manifest for home-screen launches, so standalone behaviour on iPhone
  // comes from these tags: capable + translucent status bar over the safe-area-aware layout.
  appleWebApp: {
    capable: true,
    title: siteConfig.title,
    statusBarStyle: "black-translucent"
  },
  // Legacy capable tag for older iOS versions that predate manifest-based standalone launches
  other: { "apple-mobile-web-app-capable": "yes" },
  icons: {
    icon: [
      { url: "/brand/codemelinux-mark.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }
    ],
    shortcut: "/icons/icon-192.png",
    // iOS home-screen icons must be PNG; the SVG mark alone renders as a page screenshot there
    apple: "/icons/apple-touch-icon.png"
  },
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
      <body>
        {children}
        {/* Bottom bar mounts at the root so the full-bleed landing page gets it too, not only the reading shell. */}
        <BottomNav />
      </body>
    </html>
  );
}
