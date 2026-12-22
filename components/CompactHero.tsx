// Developer: Benedict O.
import Link from "next/link";
import { HeroTerminal } from "@/components/HeroTerminal";

interface CompactHeroProps {
  featuredHref: string;
  featuredTitle: string;
}

// Returns a compact introduction and terminal notebook with a direct link to the latest guide.
export function CompactHero({ featuredHref, featuredTitle }: CompactHeroProps) {
  return (
    <section className="cml-compact-hero" aria-labelledby="hero-heading">
      {/* Keep the desk atmosphere without a video download or pinned scroll stage */}
      <img src="/hero/hero-poster.jpg" alt="" className="cml-compact-backdrop" fetchPriority="high" />
      <div className="cml-container cml-compact-layout">
        <div className="cml-compact-copy">
          <h1 id="hero-heading" className="cml-hero-title">Linux, Code, And Practical AI From The Terminal Up</h1>
          <p className="cml-hero-sub">Understand what runs on your machine, one walkthrough at a time.</p>
          <div className="cml-hero-actions">
            <Link href="/blog" className="cml-hero-cta">Start reading <span aria-hidden="true">→</span></Link>
            <Link href="#reading-room" className="cml-hero-secondary">Explore the journal <span aria-hidden="true">↓</span></Link>
          </div>
        </div>

        {/* Readers can explore the journal through the terminal without expanding the hero */}
        <HeroTerminal featuredHref={featuredHref} featuredTitle={featuredTitle} />
      </div>
    </section>
  );
}
