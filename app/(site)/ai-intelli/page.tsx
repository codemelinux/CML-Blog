import type { Metadata } from "next";
import { CategoryPage } from "@/components/category-page";

export const metadata: Metadata = {
  title: "AI & Intelligence",
  description: "LLM features, AI systems design, and the engineering decisions that make machine intelligence reliable in production.",
};

export default function AiIntelliPage() {
  return (
    <CategoryPage
      pillar="intelligence"
      accentColor="var(--purple)"
      eyebrow="AI & Intelligence"
      heading="Engineering AI systems that hold up."
      description="LLM features, AI systems design, and the engineering decisions that make machine intelligence reliable in production."
    />
  );
}
