// Developer: Benedict O.
import { LandingHeader } from "@/components/landing-header";
import { LandingFooter } from "@/components/landing-footer";
import { getLatestPosts, getLatestNotes } from "@/lib/content";

// Returns the shared reading shell with consistent navigation and footer for public inner pages.
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [posts, notes] = await Promise.all([getLatestPosts(), getLatestNotes()]);

  return (
    <div className="cml-site">
      <LandingHeader
        posts={posts.map((p) => ({ slug: p.slug, title: p.title, category: p.category }))}
        notes={notes.map((n) => ({ slug: n.slug, title: n.title }))}
      />
      <main id="main-content" tabIndex={-1} className="cml-container cml-main">{children}</main>
      <LandingFooter />
    </div>
  );
}
