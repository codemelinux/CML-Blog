// Developer: Benedict O.
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { TOPICS } from "@/lib/siteNavigation";

// Renders a compact footer using the same destinations and names as the main navigation.
export function LandingFooter() {
  return (
    <footer className="cml-footer">
      <div className="cml-container cml-footer-grid">
        <div><Link href="/" className="cml-brand"><span className="cml-brand-mark" aria-hidden="true">&gt;_</span>codeMeLinux</Link><p>From systems debugging to AI engineering.<span className="cml-footer-tagline-extra"><br />Written by Benedict O. Ugbaja in Kuala Lumpur.</span></p>{/* Mobile-only sign-off line folded into the brand block so phones lose a whole footer row; hidden on desktop */}
        <div className="cml-footer-meta"><span>© {new Date().getFullYear()} Benedict O. Ugbaja<span className="cml-footer-meta-loc"> · Kuala Lumpur</span></span><a href="#main-content">Back to top ↑</a></div></div>
        <nav aria-label="Footer writing"><h2>Read</h2><Link href="/blog">Articles</Link><Link href="/blog?type=note">Quick reads</Link><Link href="/tags">All tags</Link><a href="/feed.xml">RSS feed</a></nav>
        <nav aria-label="Footer topics"><h2>Topics</h2>{TOPICS.map((topic) => <Link href={topic.href} key={topic.href}>{topic.label}</Link>)}</nav>
        <nav aria-label="Footer author"><h2>Benedict</h2><Link href="/about">About<span className="cml-footer-about-extra"> & contact</span></Link><a href={"mailto:" + siteConfig.email}>Email</a><a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></nav>
      </div>
    </footer>
  );
}
