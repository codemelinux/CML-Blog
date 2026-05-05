import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "About CodeMeLinux and the purpose behind the tech blog."
};

export default function AboutPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.68fr_0.32fr]">
      <section className="terminal-panel rounded-lg px-6 py-8 md:px-10">
        <Image
          src="/brand/codemelinux-logo.svg"
          alt="CodeMeLinux"
          width={1200}
          height={700}
          className="mb-8 max-w-xl rounded-md border border-[var(--border)]"
        />
        <h1 className="display text-5xl font-black leading-tight md:text-6xl">
          CodeMeLinux is a lab notebook for code, intelligence, and systems.
        </h1>
        <div className="mt-8 space-y-6 text-lg leading-8 text-[var(--muted-strong)]">
          <p>
            This site publishes technical essays and field notes for engineers
            who like to understand what is happening underneath the abstraction.
          </p>
          <p>
            The focus is Linux-first debugging, AI engineering that behaves like
            a real system, and developer tools that make hard work repeatable.
          </p>
          <p>
            The public site is built on Next.js with a Sanity-ready authoring
            workflow, so long-form articles and short discoveries can grow from
            the same publishing system.
          </p>
        </div>
      </section>

      <aside className="rounded-lg border border-[var(--border)] bg-[rgba(8,15,10,0.74)] p-6">
        <p className="eyebrow">Connect</p>
        <div className="mt-5 grid gap-3 font-mono text-sm text-[var(--muted-strong)]">
          <Link className="hover:text-[var(--accent)]" href={siteConfig.socials.github}>
            GitHub
          </Link>
          <Link className="hover:text-[var(--accent)]" href={siteConfig.socials.linkedin}>
            LinkedIn
          </Link>
          <Link className="hover:text-[var(--accent)]" href={siteConfig.socials.x}>
            X
          </Link>
          <Link className="hover:text-[var(--accent)]" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </Link>
        </div>
      </aside>
    </div>
  );
}
