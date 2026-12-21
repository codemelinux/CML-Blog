// Developer: Benedict O.
import Link from "next/link";
import { TOPICS } from "@/lib/siteNavigation";

// Returns a consistent archive switcher so topics and the full article list stay connected.
export function TopicNav({ active = "all" }: { active?: string }) {
  return (
    <nav className="cml-topic-nav" aria-label="Article topics">
      <Link href="/blog" aria-current={active === "all" ? "page" : undefined}>All articles</Link>
      {TOPICS.map((topic) => <Link key={topic.pillar} href={topic.href} aria-current={active === topic.pillar ? "page" : undefined}>{topic.label}</Link>)}
    </nav>
  );
}
