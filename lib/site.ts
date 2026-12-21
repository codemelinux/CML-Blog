// Developer: Benedict O.
// Central site configuration; values that differ per deployment come from env vars

// Prefer the explicit site URL, then the URL Vercel assigns, so sitemap/metadata stay correct on any deployment
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://codemelinux.vercel.app");

export const siteConfig = {
  title: "CodeMeLinux",
  description:
    "From systems debugging to AI engineering: code, intelligence, and Linux-first systems notes.",
  url: siteUrl,
  author: "CodeMeLinux",
  // Real contact details, matching the About page (no X handle is published anywhere in the project yet)
  email: "benblue47@gmail.com",
  tagline: "From systems debugging to AI engineering",
  socials: {
    github: "https://github.com/codemelinux",
    linkedin: "https://www.linkedin.com/in/benedict-u"
  }
};
