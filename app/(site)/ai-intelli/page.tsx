// Developer: Benedict O.
import type { Metadata } from "next";
import { CategoryPage } from "@/components/category-page";
import { parsePageParam } from "@/lib/pagination";

export const metadata: Metadata = {
  title: "AI & Intelligence",
  description: "LLM features, AI systems design, and the engineering decisions that make machine intelligence reliable in production.",
};

// Renders the AI & Intelligence pillar landing page from the shared category template, honouring the ?page= pager param
export default async function AiIntelliPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page } = await searchParams;
  return (
    <CategoryPage
      pillar="intelligence"
      eyebrow="AI & Intelligence"
      heading="Engineering AI systems that hold up"
      description="LLM features, AI systems design, and the engineering decisions that make machine intelligence reliable in production."
      basePath="/ai-intelli"
      page={parsePageParam(page)}
    />
  );
}
