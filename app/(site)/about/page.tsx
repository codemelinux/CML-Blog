// Developer: Benedict O.
import type { Metadata } from "next";
import Link from "next/link";
import { getLatestPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { PortfolioNav } from "@/components/portfolio-nav";

export const metadata: Metadata = {
  title: "About",
  description:
    "Benedict Odumegwu Ugbaja - Forward-Deployed AI Engineer. Portfolio, projects, skills, and contact.",
};

const C = {
  bg: "var(--bg)",
  side: "linear-gradient(145deg, var(--surface-from) 0%, var(--surface-to) 100%)",
  panel: "linear-gradient(145deg, var(--surface-from) 0%, var(--surface-to) 100%)",
  chipBg: "var(--bg2)",
  border: "var(--border)",
  border2: "var(--border2)",
  text: "var(--text)",
  text2: "var(--muted)",
  muted: "var(--sub)",
  green: "var(--cyan)",
  cyan: "var(--cyan)",
  purple: "var(--purple)",
  grad: "var(--grad)",
  gradWide: "var(--grad)",
  font: "var(--font-sans, Inter, system-ui, sans-serif)",
};

const NAV_SECTIONS = [
  { id: "hero", label: "Hero" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];

const SKILLS = [
  {
    label: "Languages",
    color: C.green,
    tags: ["Python", "JavaScript", "TypeScript", "PHP", "Java", "R", "HTML5 / CSS3"],
  },
  {
    label: "AI / Data",
    color: C.green,
    tags: [
      "PyTorch",
      "HuggingFace",
      "RAG Pipelines",
      "LLM Production",
      "Prompt Orchestration",
      "Pandas",
      "NumPy",
      "Cloud (AWS / GCP)",
      "Codex Agentic Coding",
      "Agents & Automated Tasks",
    ],
  },
  {
    label: "Frameworks & Tools",
    color: C.green,
    tags: ["FastAPI", "ReactJS", "Next.js", "Android SDK", "Firebase / Firestore", "Linux", "Android Studio"],
  },
] as const;

const HERO_BADGES = [
  { label: "🐧 Linux-first",        color: C.green  },
  { label: "🤖 LLM Systems",         color: C.purple },
  { label: "⚙ Backend Engineering", color: C.cyan   },
  { label: "🔗 RAG Pipelines",       color: C.purple },
  { label: "📱 Android Dev",         color: C.green  },
] as const;

const PROJECTS = [
  {
    name: "Chorister TimeTable",
    desc: "Choir planning app - service rosters, shared song library, prayer assignments, and performance ratings.",
    stack: ["FastAPI", "PostgreSQL", "JS", "HTML/CSS"],
    github: "https://github.com/codemelinux/Chorister-TimeTable-",
    live: null,
    accent: C.cyan,
  },
  {
    name: "JeyLux",
    desc: "Travel blog platform with custom admin panel - publish destination stories without a CMS dependency.",
    stack: ["Next.js", "React", "TipTap", "Vercel KV"],
    github: "https://github.com/codemelinux/JeyLux",
    live: "https://jey-lux.vercel.app",
    accent: C.cyan,
  },
  {
    name: "LLM Personal GPT",
    desc: "End-to-end GPT-style model training and inference framework with data preprocessing and desktop GUI.",
    stack: ["Python", "PyTorch", "HuggingFace", "Tkinter"],
    github: "https://github.com/codemelinux/LLM-Personal-GPT",
    live: null,
    accent: C.purple,
  },
  {
    name: "ChoreApp",
    desc: "Web-based office chore assignment system with interactive calendar view and team management.",
    stack: ["FastAPI", "SQLite", "Bootstrap", "FullCalendar"],
    github: "https://github.com/codemelinux/ChoreApp",
    live: null,
    accent: C.cyan,
  },
] as const;

const EXPERIENCE = [
  {
    role: "Forward-Deployed AI Engineer",
    org: "Independent projects",
    desc: "Building practical AI systems, backend integrations, RAG experiments, and developer tools with a strong bias toward production debugging.",
  },
  {
    role: "Backend and Android Builder",
    org: "Portfolio systems",
    desc: "Shipping apps across FastAPI, Next.js, Firebase, Android tooling, and Linux-first workflows.",
  },
] as const;

const EDUCATION = [
  {
    degree: "Postgraduate Certificate in Software Engineering",
    school: "HELP University, Kuala Lumpur",
  },
  {
    degree: "Bachelor of Information Technology (Hons)",
    school: "HELP University, Kuala Lumpur",
  },
] as const;

const card = (extra?: React.CSSProperties): React.CSSProperties => ({
  background: C.panel,
  border: `1px solid ${C.border}`,
  borderRadius: "14px",
  boxShadow: "var(--gloss), var(--shadow)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  ...extra,
});

const chip = (color: string): React.CSSProperties => ({
  display: "inline-flex",
  alignItems: "center",
  gap: "4px",
  padding: "3px 9px",
  borderRadius: "999px",
  fontSize: "10px",
  fontWeight: 600,
  background: `color-mix(in srgb, ${color} 10%, transparent)`,
  border: `1px solid color-mix(in srgb, ${color} 25%, transparent)`,
  color,
  whiteSpace: "nowrap",
});

const skillChip = (): React.CSSProperties => ({
  display: "inline-flex",
  alignItems: "center",
  padding: "4px 12px",
  borderRadius: "999px",
  fontSize: "10px",
  fontWeight: 600,
  background: C.panel,
  border: `1px solid ${C.border2}`,
  color: C.text2,
  whiteSpace: "nowrap",
});

const sectionHeading = (title: string) => (
  <div style={{ borderBottom: `1px solid ${C.border}`, marginBottom: "18px", paddingBottom: "12px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
      <div style={{ width: "3px", height: "16px", background: C.grad, borderRadius: "2px", flexShrink: 0 }} />
      <h2 style={{ fontSize: "16px", fontWeight: 800, color: C.text, letterSpacing: "-0.02em" }}>
        {title}
      </h2>
    </div>
  </div>
);

const groupLabel = (label: string, color: string) => (
  <p
    style={{
      fontSize: "10px",
      fontWeight: 600,
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color,
      marginBottom: "9px",
    }}
  >
    {label}
  </p>
);

const anchorOffset: React.CSSProperties = {
  scrollMarginTop: "132px",
};

const SOCIAL_ICONS = {
  GitHub: "https://api.iconify.design/simple-icons:github.svg",
  LinkedIn: "https://api.iconify.design/simple-icons:linkedin.svg",
} as const;

export default async function AboutPage() {
  const latestPosts = await getLatestPosts(3);

  return (
    <div
      className="about-layout"
      style={{
        minHeight: "100vh",
        color: C.text,
        fontFamily: C.font,
        display: "grid",
        gridTemplateColumns: "190px minmax(0, 1fr)",
        gap: "32px",
      }}
    >
      <aside
        className="about-sidebar"
        style={{
          position: "sticky",
          top: "96px",
          height: "calc(100vh - 120px)",
          overflow: "auto",
          display: "flex",
          flexDirection: "column",
          border: `1px solid ${C.border}`,
          borderRadius: "16px",
          padding: "20px 17px",
          background: C.side,
          boxShadow: "var(--gloss), var(--shadow)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        <div style={{ margin: "2px 0 24px" }}>
          <div style={{ fontSize: "14px", fontWeight: 900, color: C.text, marginBottom: "6px" }}>
            Benedict U.
          </div>
          <div style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: C.green }}>
            AI Engineer
          </div>
        </div>
        <PortfolioNav sections={NAV_SECTIONS} />
        <div style={{ marginTop: "22px", borderTop: `1px solid ${C.border}`, flex: 1 }} />
      </aside>

      <main
        style={{
          minWidth: 0,
          width: "100%",
          padding: "0",
          display: "flex",
          flexDirection: "column",
          gap: "30px",
        }}
      >
        <section
          id="hero"
          style={card({
            ...anchorOffset,
            padding: "32px",
            position: "relative",
            overflow: "hidden",
            marginBottom: "2px",
          })}
        >
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: C.gradWide }} />

          <div className="about-hero-top" style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "20px", position: "relative" }}>
            <div
              style={{
                width: "62px",
                height: "62px",
                borderRadius: "18px",
                padding: "2px",
                background: C.grad,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                boxShadow: "0 12px 28px color-mix(in srgb, var(--cyan) 16%, transparent)",
              }}
            >
              <span
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "16px",
                  background: "color-mix(in srgb, var(--bg) 86%, black)",
                  border: `1px solid ${C.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                <img
                  src="/brand/codemelinux-mark.svg"
                  alt="CodeMeLinux"
                  style={{
                    width: "44px",
                    height: "44px",
                    objectFit: "contain",
                  }}
                />
              </span>
            </div>
            <div>
              <h1 style={{ fontSize: "26px", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "3px", color: C.text }}>
                Benedict Odumegwu Ugbaja
              </h1>
              <div style={{ fontSize: "12px", fontWeight: 600, color: C.green }}>
                Forward-Deployed AI Engineer - Kuala Lumpur, Malaysia
              </div>
            </div>
          </div>

          <p style={{ fontSize: "13px", color: C.text2, lineHeight: 1.75, marginBottom: "20px", maxWidth: "560px", position: "relative" }}>
            Backend engineer and AI systems builder with a strong foundation in Python, Linux, and LLM integration.
            Experienced in debugging complex systems, API integrations, and building production-grade tools. Growing focus on RAG pipelines, enterprise AI, and developer tooling.
          </p>

          <div style={{ display: "flex", gap: "10px", marginBottom: "18px", position: "relative" }}>
            <a
              href="#projects"
              style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "9px 15px",
                borderRadius: "9px",
                background: "linear-gradient(145deg, color-mix(in srgb, var(--cyan) 14%, transparent), color-mix(in srgb, var(--purple) 12%, transparent))",
                border: "1px solid color-mix(in srgb, var(--cyan) 34%, transparent)",
                boxShadow: "var(--gloss), 0 12px 28px color-mix(in srgb, var(--cyan) 10%, transparent)",
                color: C.text,
                fontSize: "12px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: "18px",
                  height: "18px",
                  borderRadius: "6px",
                  background: C.grad,
                  color: "#fff",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  lineHeight: 1,
                }}
              >
                →
              </span>
              Projects
            </a>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "18px", paddingTop: "18px", borderTop: `1px solid ${C.border}`, position: "relative" }}>
            {HERO_BADGES.map(({ label, color }) => (
              <span key={label} style={chip(color)}>{label}</span>
            ))}
          </div>
        </section>

        <section id="skills" style={anchorOffset}>
          {sectionHeading("Skills")}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {SKILLS.map(({ label, tags, color }) => (
              <div key={label}>
                {groupLabel(label, color)}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
                  {tags.map((tag) => (
                    <span key={tag} style={skillChip()}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" style={anchorOffset}>
          {sectionHeading("Projects")}
          <div className="about-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            {PROJECTS.map((project) => (
              <article key={project.name} style={card({ padding: "18px", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" })}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: C.gradWide }} />
                <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                  <h3 style={{ fontSize: "13px", fontWeight: 800, color: C.text, marginBottom: "6px", letterSpacing: "-0.02em" }}>
                    {project.name}
                  </h3>
                  <p style={{ fontSize: "11px", color: C.text2, lineHeight: 1.6, marginBottom: "12px", flex: 1 }}>
                    {project.desc}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "14px" }}>
                    {project.stack.map((item) => (
                      <span key={item} style={{ padding: "2px 7px", borderRadius: "4px", fontSize: "9px", fontWeight: 600, background: C.chipBg, color: C.green, border: `1px solid ${C.border2}` }}>
                        {item}
                      </span>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <a href={project.github} target="_blank" rel="noopener noreferrer" style={{ padding: "3px 8px", borderRadius: "4px", fontSize: "9px", fontWeight: 700, color: C.purple, border: "1px solid color-mix(in srgb, var(--purple) 25%, transparent)", background: "color-mix(in srgb, var(--purple) 8%, transparent)", textDecoration: "none" }}>
                      GitHub
                    </a>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" style={{ padding: "3px 8px", borderRadius: "4px", fontSize: "9px", fontWeight: 700, color: C.cyan, border: "1px solid color-mix(in srgb, var(--cyan) 25%, transparent)", background: "color-mix(in srgb, var(--cyan) 8%, transparent)", textDecoration: "none" }}>
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" style={anchorOffset}>
          {sectionHeading("Experience")}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {EXPERIENCE.map(({ role, org, desc }) => (
              <article key={role} className="about-timeline-item" style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: "16px" }}>
                <p style={{ fontSize: "10px", color: C.green, fontWeight: 700, paddingTop: "2px", textAlign: "right", lineHeight: 1.4 }}>2024<br />Present</p>
                <div style={{ borderLeft: `2px solid ${C.border}`, paddingLeft: "16px", position: "relative" }}>
                  <div style={{ position: "absolute", left: "-5px", top: "6px", width: "8px", height: "8px", borderRadius: "50%", background: C.grad }} />
                  <h3 style={{ fontSize: "13px", color: C.text, fontWeight: 700 }}>{role}</h3>
                  <p style={{ fontSize: "11px", color: C.text2, marginBottom: "4px" }}>{org}</p>
                  <p style={{ fontSize: "11px", color: C.text2, lineHeight: 1.6 }}>{desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="education" style={anchorOffset}>
          {sectionHeading("Education")}
          <div className="about-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            {EDUCATION.map(({ degree, school }) => (
              <div key={degree} style={card({ borderRadius: "10px", padding: "16px" })}>
                <p style={{ fontSize: "12px", fontWeight: 700, color: C.text, marginBottom: "4px", lineHeight: 1.3 }}>
                  {degree}
                </p>
                <p style={{ fontSize: "11px", fontWeight: 600, color: C.green }}>{school}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="writing" style={anchorOffset}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${C.border}`, marginBottom: "16px", paddingBottom: "10px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <div style={{ width: "3px", height: "16px", background: C.grad, borderRadius: "2px", flexShrink: 0 }} />
              <h2 style={{ fontSize: "16px", fontWeight: 800, color: C.text, letterSpacing: "-0.02em" }}>Writing</h2>
            </div>
            <Link href="/blog" style={{ fontSize: "10px", fontWeight: 900, color: C.purple, textDecoration: "none" }}>
              View all
            </Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {latestPosts.map((post, index) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "14px",
                  padding: "12px",
                  background: C.panel,
                  border: `1px solid ${C.border}`,
                  borderRadius: "10px",
                  textDecoration: "none",
                }}
              >
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: C.grad, marginTop: "6px", flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: "12px", fontWeight: 700, color: C.text, marginBottom: "3px", lineHeight: 1.3 }}>{post.title}</p>
                  <p style={{ fontSize: "10px", color: C.muted }}>
                    {post.category} - {post.readingTime}
                  </p>
                </div>
                <span style={{ fontSize: "10px", fontWeight: 700, color: C.purple, flexShrink: 0 }}>Read</span>
              </Link>
            ))}
          </div>
        </section>

        <section id="contact" style={{ ...anchorOffset, paddingBottom: "16px" }}>
          {sectionHeading("Contact")}
          <div className="about-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            {(
              [
                { icon: "@", label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
                { icon: "GH", iconUrl: SOCIAL_ICONS.GitHub, label: "GitHub", value: "github.com/codemelinux", href: siteConfig.socials.github },
                { icon: "IN", iconUrl: SOCIAL_ICONS.LinkedIn, label: "LinkedIn", value: "linkedin.com/in/benedict-u", href: siteConfig.socials.linkedin },
                { icon: "MY", label: "Location", value: "Kuala Lumpur, Malaysia", href: null },
              ] as const
            ).map(({ icon, label, value, href, ...social }) => {
              const inner = (
                <div style={card({ borderRadius: "10px", padding: "14px", display: "flex", alignItems: "center", gap: "10px" })}>
                  <div
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "8px",
                      background: `color-mix(in srgb, ${C.purple} 12%, transparent)`,
                      border: `1px solid color-mix(in srgb, ${C.purple} 35%, transparent)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "11px",
                      fontWeight: 900,
                      color: C.purple,
                      flexShrink: 0,
                    }}
                  >
                    {"iconUrl" in social ? (
                      <span
                        aria-hidden="true"
                        style={{
                          width: "15px",
                          height: "15px",
                          background: C.purple,
                          WebkitMask: `url(${social.iconUrl}) center / contain no-repeat`,
                          mask: `url(${social.iconUrl}) center / contain no-repeat`,
                        }}
                      />
                    ) : (
                      icon
                    )}
                  </div>
                  <div>
                    <p style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: C.green, marginBottom: "2px" }}>
                      {label}
                    </p>
                    <p style={{ fontSize: "12px", fontWeight: 700, color: C.text2 }}>{value}</p>
                  </div>
                </div>
              );
              return href ? (
                <a key={label} href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                  {inner}
                </a>
              ) : (
                <div key={label}>{inner}</div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
