import Link from "next/link";
import { PostCard } from "@/components/post-card";
import { NoteCard } from "@/components/note-card";
import { SectionHeading } from "@/components/section-heading";
import { getFeaturedPost, getLatestNotes, getLatestPosts, getCategoryStats } from "@/lib/content";
import { siteConfig } from "@/lib/site";

const PILLAR_CONFIG = [
  { key: "code"         as const, label: "Code",         watermark: ">_", desc: "Readable implementations, tooling, and developer workflows." },
  { key: "intelligence" as const, label: "Intelligence", watermark: "∿",  desc: "AI engineering notes without losing systems discipline."     },
  { key: "systems"      as const, label: "Systems",      watermark: "#",  desc: "Linux, debugging, observability, and production behavior."   }
] as const;

const PILLAR_COLORS = {
  code:         { color: "var(--cyan)",    borderGrad: "linear-gradient(90deg, var(--cyan), color-mix(in srgb, var(--cyan) 15%, transparent))" },
  intelligence: { color: "var(--purple)",  borderGrad: "linear-gradient(90deg, var(--purple), color-mix(in srgb, var(--purple) 15%, transparent))" },
  systems:      { color: "var(--magenta)", borderGrad: "linear-gradient(90deg, var(--magenta), color-mix(in srgb, var(--magenta) 15%, transparent))" }
} as const;

export default function HomePage() {
  const featured = getFeaturedPost();
  const latestPosts = getLatestPosts(3);
  const latestNotes = getLatestNotes(3);
  const stats = getCategoryStats();

  return (
    <div>

      {/* ── HERO ── */}
      <section
        className="glass fade-up visible"
        style={{
          borderRadius: "20px", padding: "52px 56px", marginBottom: "12px",
          position: "relative", overflow: "hidden"
        }}
      >
        {/* Rainbow shimmer bottom edge */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1.5px", background: "linear-gradient(90deg, transparent, var(--cyan) 25%, var(--purple) 55%, var(--magenta) 80%, transparent)", opacity: 0.6 }} />
        {/* Ambient top-left glow */}
        <div style={{ position: "absolute", top: 0, left: 0, width: "55%", height: "55%", background: "radial-gradient(ellipse at 0% 0%, color-mix(in srgb, var(--cyan) 6%, transparent), transparent 70%)", pointerEvents: "none" }} />

        <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: "56px", alignItems: "center", position: "relative" }}>
          <div>
            {/* Pill badge */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "5px 12px 5px 8px", borderRadius: "20px", background: "var(--bg2)", border: "1px solid var(--border)", boxShadow: "var(--gloss)", marginBottom: "20px" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--cyan)", boxShadow: "0 0 8px var(--cyan)", flexShrink: 0, display: "inline-block" }} />
              <span style={{ fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 700, color: "var(--muted)", letterSpacing: "0.12em", textTransform: "uppercase" }}>CodeMeLinux</span>
            </div>

            <h1 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "52px", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.04em", color: "var(--text)", marginBottom: "20px" }}>
              tracks the work between<br />
              <span className="grad-text-anim">terminal output</span><br />
              and engineering judgment.
            </h1>

            <p style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "15px", color: "var(--muted)", lineHeight: 1.8, maxWidth: "440px", marginBottom: "28px" }}>
              {siteConfig.tagline}. A tech blog for Linux-first debugging,
              practical AI systems, code walkthroughs, and the operational notes
              that make software less mysterious.
            </p>

            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              {/* Primary CTA */}
              <div style={{ padding: "1.5px", borderRadius: "10px", background: "var(--grad)", boxShadow: "0 0 24px color-mix(in srgb, var(--purple) 32%, transparent)", display: "inline-block" }}>
                <Link href="/blog" style={{ display: "block", padding: "11px 24px", borderRadius: "8px", background: "var(--bg)", fontFamily: "var(--mono)", fontSize: "12px", fontWeight: 700, color: "var(--text)", letterSpacing: "0.06em", textDecoration: "none" }}>
                  Explore writing →
                </Link>
              </div>
              <Link href="/notes" style={{ fontFamily: "var(--mono)", fontSize: "12px", fontWeight: 700, color: "var(--purple)", padding: "11px 4px", letterSpacing: "0.06em", textDecoration: "none" }}>
                Read discoveries →
              </Link>
            </div>
          </div>

          {/* Terminal panel */}
          <div style={{ borderRadius: "14px", overflow: "hidden", background: "color-mix(in srgb, var(--bg) 70%, transparent)", border: "1px solid var(--border)", boxShadow: "var(--gloss), var(--shadow-lg)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", padding: "10px 14px", background: "var(--bg2)", borderBottom: "1px solid var(--border)" }}>
              {[["#ff5f57","r"],["#febc2e","y"],["#28c840","g"]].map(([bg, k]) => (
                <span key={k} style={{ width: "10px", height: "10px", borderRadius: "50%", background: bg, display: "inline-block" }} />
              ))}
              <span style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "var(--sub)", marginLeft: "auto" }}>codemelinux — focus.sh</span>
            </div>
            <div style={{ padding: "18px 18px 20px", fontFamily: "var(--mono)", fontSize: "11.5px", lineHeight: 1.9 }}>
              <span style={{ color: "var(--cyan)" }}>codemelinux@kernel:~$ </span>
              <span style={{ color: "var(--text2)" }}>./publish --focus</span><br />
              <span style={{ color: "var(--sub)" }}># what this blog ships:</span><br /><br />
              {[
                <><span key="k1" style={{ color: "var(--purple)" }}>inputs</span>:</>,
                "  — Linux debugging traces",
                <span key="ai">{"  — "}<span style={{ color: "var(--magenta)" }}>AI engineering</span>{" experiments"}</span>,
                "  — production lessons",
                "  — code-first explanations",
              ].map((line, i) => <span key={i} style={{ color: "var(--muted)", paddingLeft: "14px", display: "block" }}>{line}</span>)}
              <br />
              {[
                <><span key="k2" style={{ color: "var(--purple)" }}>outputs</span>:</>,
                "  — essays with working examples",
                <span key="disc">{"  — "}<span style={{ color: "var(--cyan)" }}>short discoveries</span></span>,
                "  — systems notes worth revisiting",
              ].map((line, i) => <span key={i} style={{ color: "var(--muted)", paddingLeft: "14px", display: "block" }}>{line}</span>)}
              <br />
              <span style={{ color: "var(--cyan)" }}>▸ </span>
              <span className="cursor-blink" style={{ display: "inline-block", width: "7px", height: "13px", background: "var(--cyan)", opacity: 0.8, verticalAlign: "middle" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── AUTHOR STRIP ── */}
      <section
        className="glass fade-up"
        style={{ borderRadius: "14px", padding: "18px 24px", marginBottom: "40px", display: "flex", alignItems: "center", gap: "20px" }}
      >
        {/* Avatar */}
        <div style={{ width: "52px", height: "52px", borderRadius: "50%", padding: "2px", background: "var(--grad)", boxShadow: "0 0 20px color-mix(in srgb, var(--purple) 30%, transparent)", flexShrink: 0 }}>
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--mono)", fontSize: "20px", fontWeight: 800, color: "var(--text)" }}>
            B
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "15px", fontWeight: 700, color: "var(--text)", letterSpacing: "-0.01em" }}>
            Ben · Software Engineer
          </div>
          <div style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "13px", color: "var(--muted)", marginTop: "3px", lineHeight: 1.5 }}>
            Writing about Linux internals, AI systems, and the engineering decisions that make software reliable in production.
          </div>
          <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
            {[
              { label: "GitHub", href: siteConfig.socials.github },
              { label: "X / Twitter", href: siteConfig.socials.x },
              { label: "LinkedIn", href: siteConfig.socials.linkedin }
            ].map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} style={{ fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 700, color: "var(--sub)", padding: "3px 8px", borderRadius: "5px", border: "1px solid var(--border)", background: "var(--bg2)", letterSpacing: "0.06em", textDecoration: "none" }}>
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: "20px", paddingLeft: "20px", borderLeft: "1px solid var(--border)" }}>
          {[
            { num: getLatestPosts().length, label: "Articles" },
            { num: getLatestNotes().length, label: "Notes" },
            { num: 3, label: "Yrs" }
          ].map(({ num, label }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "22px", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)" }}>{num}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: "9px", color: "var(--sub)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "2px" }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PILLAR CARDS ── */}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "64px" }}>
        {PILLAR_CONFIG.map(({ key, label, watermark, desc }) => {
          const { color, borderGrad } = PILLAR_COLORS[key];
          const stat = stats[key];
          return (
            <article
              key={key}
              className="glass fade-up"
              style={{ borderRadius: "14px", padding: "20px 20px 16px", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}
            >
              {/* Coloured top border */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: borderGrad, borderRadius: "14px 14px 0 0" }} />
              {/* Ambient corner glow */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: `radial-gradient(circle at 20% 0%, color-mix(in srgb, ${color} 5%, transparent), transparent 60%)`, pointerEvents: "none", borderRadius: "14px" }} />
              {/* Watermark */}
              <span style={{ position: "absolute", bottom: "-8px", right: "14px", fontFamily: "var(--mono)", fontSize: "72px", fontWeight: 900, lineHeight: 1, opacity: 0.07, color, pointerEvents: "none" }}>{watermark}</span>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px", position: "relative" }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color }}>{label}</span>
                <span style={{ fontFamily: "var(--mono)", fontSize: "9px", fontWeight: 700, padding: "2px 7px", borderRadius: "4px", color, background: `color-mix(in srgb, ${color} 10%, transparent)`, border: `1px solid color-mix(in srgb, ${color} 20%, transparent)` }}>
                  {stat.count} articles
                </span>
              </div>

              <p style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "13px", color: "var(--muted)", lineHeight: 1.65, position: "relative", flex: 1, marginBottom: "16px" }}>{desc}</p>

              {stat.latest && (
                <div style={{ position: "relative", borderTop: "1px solid var(--border)", paddingTop: "12px" }}>
                  <div style={{ fontFamily: "var(--mono)", fontSize: "9px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--sub)", marginBottom: "5px" }}>Latest</div>
                  <div style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "12px", fontWeight: 600, color: "var(--text2)", lineHeight: 1.4, marginBottom: "8px" }}>{stat.latest.title}</div>
                  <Link href={`/blog/${stat.latest.slug}`} style={{ fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 700, color, letterSpacing: "0.06em", textDecoration: "none" }}>
                    Browse {label} →
                  </Link>
                </div>
              )}
            </article>
          );
        })}
      </section>

      {/* ── LATEST WRITING ── */}
      <section style={{ marginBottom: "64px" }}>
        <SectionHeading
          eyebrow="Latest Writing"
          title="Deep dives for code, intelligence, and systems."
          description="Polished work on Linux debugging, AI implementation, and architecture decisions."
          newCount={2}
          viewAllHref="/blog"
          viewAllLabel="View all writing →"
        />

        {/* Featured post */}
        <article
          className="glass fade-up"
          style={{ borderRadius: "18px", overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 1fr", marginBottom: "14px" }}
        >
          <div style={{ minHeight: "280px", position: "relative", background: "linear-gradient(135deg, color-mix(in srgb, var(--purple) 18%, transparent), color-mix(in srgb, var(--cyan) 8%, transparent) 50%, color-mix(in srgb, var(--magenta) 10%, transparent))", borderRight: "1px solid var(--border)", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "140px", height: "140px", borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--purple) 25%, transparent), color-mix(in srgb, var(--cyan) 10%, transparent), transparent 70%)", filter: "blur(20px)" }} />
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "180px", height: "180px", borderRadius: "50%", border: "1px solid color-mix(in srgb, var(--purple) 20%, transparent)" }} />
            <span style={{ position: "absolute", bottom: "16px", left: "16px", fontFamily: "var(--mono)", fontSize: "9px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--purple)" }}>Featured</span>
          </div>
          <div style={{ padding: "32px 30px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "var(--sub)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "14px", display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                <span style={{ background: "color-mix(in srgb, var(--purple) 12%, transparent)", color: "var(--purple)", border: "1px solid color-mix(in srgb, var(--purple) 25%, transparent)", padding: "3px 8px", borderRadius: "5px", fontSize: "9px", fontWeight: 700 }}>✦ Featured</span>
                <span style={{ color: "var(--purple)" }}>{featured.category}</span>
                <span>·</span>
                <span>{featured.readingTime}</span>
                <span>·</span>
                <span>{new Date(featured.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
              </div>
              <h2 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "26px", fontWeight: 800, color: "var(--text)", lineHeight: 1.2, letterSpacing: "-0.03em", marginBottom: "14px" }}>{featured.title}</h2>
              <p style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "14px", color: "var(--muted)", lineHeight: 1.75, marginBottom: "20px" }}>{featured.excerpt}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "24px" }}>
                {featured.tags.map((tag) => (
                  <Link key={tag.slug} href={`/tags/${tag.slug}`} className="tag tag-purple">{tag.label}</Link>
                ))}
              </div>
            </div>
            <Link href={`/blog/${featured.slug}`} style={{ fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, color: "var(--purple)", textDecoration: "none" }}>
              Read featured article →
            </Link>
          </div>
        </article>

        {/* Post grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
          {latestPosts.map((post) => <PostCard key={post.slug} post={post} />)}
        </div>
      </section>

      {/* ── SUBSCRIBE STRIP ── */}
      <section
        className="fade-up"
        style={{
          borderRadius: "18px", padding: "36px 40px", marginBottom: "64px",
          position: "relative", overflow: "hidden",
          background: "linear-gradient(145deg, color-mix(in srgb, var(--purple) 7%, transparent), color-mix(in srgb, var(--cyan) 4%, transparent), color-mix(in srgb, var(--magenta) 6%, transparent))",
          border: "1px solid color-mix(in srgb, var(--purple) 18%, transparent)",
          boxShadow: "var(--gloss), var(--shadow)"
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1.5px", background: "var(--grad)", opacity: 0.5 }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
          <div>
            <h3 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "20px", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: "6px" }}>Get new articles in your inbox.</h3>
            <p style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "13px", color: "var(--muted)", lineHeight: 1.65, maxWidth: "400px" }}>No noise — only new essays and discoveries, sent when they ship. Unsubscribe any time.</p>
          </div>
          <form style={{ display: "flex", gap: "8px", flexShrink: 0 }} onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="you@example.com"
              aria-label="Email address"
              style={{ padding: "10px 16px", borderRadius: "8px", background: "var(--input-bg)", border: "1px solid var(--border)", color: "var(--text)", fontFamily: "var(--font-sans, system-ui)", fontSize: "13px", width: "220px", outline: "none" }}
            />
            <div style={{ padding: "1.5px", borderRadius: "9px", background: "var(--grad)", boxShadow: "0 0 18px color-mix(in srgb, var(--purple) 28%, transparent)" }}>
              <button type="submit" style={{ display: "block", padding: "10px 20px", borderRadius: "7px", background: "var(--bg)", fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700, color: "var(--text)", letterSpacing: "0.06em", border: "none", cursor: "pointer", whiteSpace: "nowrap" }}>
                Subscribe →
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* ── DISCOVERIES ── */}
      <section style={{ marginBottom: "64px" }}>
        <SectionHeading
          eyebrow="Discoveries"
          title="A terminal log for smaller findings."
          description="Short notes for sharp observations that deserve saving before they become full essays."
          newCount={3}
          viewAllHref="/notes"
          viewAllLabel="View all notes →"
        />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
          {latestNotes.map((note) => <NoteCard key={note.slug} note={note} />)}
        </div>
      </section>

    </div>
  );
}
