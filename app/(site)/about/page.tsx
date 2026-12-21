// Developer: Benedict O.
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { TOPICS } from "@/lib/siteNavigation";
// The journal styles (kickers, rules, numbered rows) are shared with the home reading room
import "../../landing-showcase.css";

export const metadata: Metadata = {
  title: "About",
  description: "Benedict O. Ugbaja is a forward-deployed AI engineer in Kuala Lumpur. A short background and how to reach him.",
};

// The short-version facts, all drawn from existing site copy so the page never invents detail
const FACTS = [
  { label: "Based in", value: "Kuala Lumpur, Malaysia" },
  { label: "Experience", value: "7+ years across Linux systems and production AI" },
  { label: "Focus", value: "Linux-first debugging, production LLM infrastructure, developer tooling" },
  { label: "Writes", value: "CodeMeLinux: deep dives by topic, plus quick reads from the field" }
] as const;

// Renders the About page as a short editorial column: masthead, byline, body copy, facts, topics, and a sign-off
export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-[760px] pt-14">
      {/* Masthead: kicker, name as the headline, one-line deck */}
      <header className="text-center">
        <p className="cml-editorial-kicker">About · The author</p>
        <h1 className="mt-4 font-display text-5xl font-extrabold tracking-tight text-ref-black sm:text-6xl">Benedict O. Ugbaja</h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ref-muted">
          Forward-deployed AI engineer writing about Linux systems, production AI, and the tools that connect them.
        </p>
      </header>

      {/* Byline rule with portrait mark, like a magazine contributor line */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3 border-y border-ref-border py-5">
        <img
          src="/brand/codemelinux-mark.svg"
          alt="Benedict O. Ugbaja"
          className="h-11 w-11 rounded-full border-2 border-ref-neon bg-white object-contain p-1"
        />
        <p className="text-sm text-ref-muted">
          <span className="font-semibold text-ref-black">Benedict O. Ugbaja</span> · Forward-deployed AI engineer · Kuala Lumpur
        </p>
      </div>

      {/* Body copy in the author's existing bio wording, with a drop cap on the opening paragraph */}
      <div className="mt-10 flex flex-col gap-5 text-[17px] leading-[1.85] text-ref-muted">
        <p>
          I am a full-stack engineer and AI systems builder with 7+ years of experience across Python, Linux, and LLM integration.
          Most of my work sits where systems behaviour meets applied AI: debugging complex production systems, wiring API integrations,
          and building tools that stay reliable once they leave the laptop.
        </p>
        <p>
          The through-line is terminal-level understanding. Whether it is a kernel pressure stall, a throttled cgroup, or a retrieval
          pipeline quietly returning the wrong context, I prefer reading the failure from the operating system up over trusting a dashboard.
          That bias shapes the small, repeatable CLI tools and evaluation harnesses I build alongside larger systems.
        </p>
      </div>

      {/* Pull statement between paragraphs, in the author's own working creed */}
      <p className="my-12 border-y border-ref-black py-8 text-center font-display text-2xl font-extrabold leading-snug tracking-tight text-ref-black sm:text-3xl">
        “I read failures from the terminal up.”
      </p>

      <div className="flex flex-col gap-5 text-[17px] leading-[1.85] text-ref-muted">
        <p>
          CodeMeLinux is where that work gets written down: longer deep dives on code, intelligence, and systems, plus short field
          discoveries captured while debugging live systems. Practical notes first, polish second.
        </p>
      </div>

      {/* The short version: hairline fact rows, with elsewhere links closing the list */}
      <section aria-labelledby="about-facts" className="mt-14">
        <p className="cml-editorial-kicker">The short version</p>
        <h2 id="about-facts" className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ref-black">Currently</h2>
        <dl className="mt-6 border-t border-ref-border">
          {FACTS.map((fact) => (
            <div key={fact.label} className="flex flex-wrap gap-2 border-b border-ref-border py-4 sm:gap-6">
              <dt className="w-36 shrink-0 font-mono text-xs font-bold text-ref-muted sm:pt-1">{fact.label}</dt>
              <dd className="min-w-0 flex-1 text-[15px] font-medium leading-relaxed text-ref-black">{fact.value}</dd>
            </div>
          ))}
          <div className="flex flex-wrap gap-2 border-b border-ref-border py-4 sm:gap-6">
            <dt className="w-36 shrink-0 font-mono text-xs font-bold text-ref-muted sm:pt-1">Elsewhere</dt>
            <dd className="min-w-0 flex-1 text-[15px] font-medium leading-relaxed text-ref-black">
              <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="cml-text-link">GitHub ↗</a>
              {" · "}
              <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="cml-text-link">LinkedIn ↗</a>
              {" · "}
              <a href="/feed.xml" className="cml-text-link">RSS</a>
            </dd>
          </div>
        </dl>
      </section>

      {/* Numbered topic rows in the same editorial story style as the home reading room */}
      <section aria-labelledby="about-topics" className="mt-14">
        <p className="cml-editorial-kicker">What this site covers</p>
        <h2 id="about-topics" className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ref-black">Three disciplines</h2>
        <div className="mt-6 border-t border-ref-border">
          {TOPICS.map((topic, index) => (
            <Link
              key={topic.pillar}
              href={topic.href}
              className="group grid grid-cols-[36px_minmax(0,1fr)_28px] items-start gap-4 border-b border-ref-border py-5"
            >
              <span className="pt-1.5 font-mono text-xs text-ref-muted">{String(index + 1).padStart(2, "0")}</span>
              <span className="min-w-0">
                <span className="block font-display text-xl font-bold text-ref-black group-hover:underline group-hover:decoration-ref-neon group-hover:decoration-2 group-hover:underline-offset-4">{topic.label}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ref-muted">{topic.description}</span>
              </span>
              <span aria-hidden="true" className="pt-1 text-lg font-bold text-ref-black">↗</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Sign-off: contact invitation closing the column, with the prompt mark as the signature */}
      <section aria-labelledby="about-contact" className="mt-16 border-t-2 border-ref-black pt-10 text-center">
        <p className="cml-editorial-kicker">Get in touch</p>
        <h2 id="about-contact" className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ref-black">Questions, collaborations, hello</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ref-muted">
          A production problem worth a second pair of eyes, or just a topic worth arguing about. Email is fastest.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a href={`mailto:${siteConfig.email}`} className="cml-button">
            Email Benedict O. Ugbaja
          </a>
          <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="cml-text-link">
            GitHub ↗
          </a>
          <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="cml-text-link">
            LinkedIn ↗
          </a>
        </div>
        <p className="mt-12 font-mono text-xs text-ref-muted">
          <span aria-hidden="true">&gt;_</span> Benedict O. Ugbaja · Kuala Lumpur
        </p>
      </section>
    </div>
  );
}
