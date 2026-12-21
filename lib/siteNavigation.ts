// Developer: Benedict O.
// Shared destinations keep the header, archives, search, and footer consistent.
export const TOPICS = [
  { pillar: "code", href: "/code", label: "Code", description: "Developer tools, scripts, and the craft of building software." },
  { pillar: "systems", href: "/linux", label: "Linux & Systems", description: "Linux internals and practical production debugging." },
  { pillar: "intelligence", href: "/ai-intelli", label: "AI & Intelligence", description: "LLM integration, evaluation, and reliable AI systems." }
] as const;

export const PRIMARY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Articles" }
] as const;
