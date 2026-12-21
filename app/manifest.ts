// Developer: Benedict O.
import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

// Returns the web app manifest so phones can install CodeMeLinux to the home screen
// and launch it standalone — full-screen reading with no browser navigation bar around it.
// `standalone` (not `fullscreen`) keeps the system status bar, so back gestures and
// clock/notifications behave normally while the browser chrome stays gone.
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: siteConfig.title,
    short_name: "CodeMeLinux",
    description: siteConfig.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    // Splash and status-bar tint match the icon tile so install → launch → read feels continuous
    background_color: "#020402",
    theme_color: "#020402",
    lang: "en",
    categories: ["education", "technology"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      // Maskable variant keeps the mark inside the safe zone for shaped Android icons
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
    ]
  };
}
