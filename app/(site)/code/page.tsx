// Developer: Benedict O.
import type { Metadata } from "next";
import { CategoryPage } from "@/components/category-page";
import { parsePageParam } from "@/lib/pagination";

export const metadata: Metadata = {
  title: "Code",
  description: "Developer tooling, small scripts, and the craft decisions that make software easier to build and maintain.",
};

// Renders the Code pillar landing page from the shared category template, honouring the ?page= pager param
export default async function CodePage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page } = await searchParams;
  return (
    <CategoryPage
      pillar="code"
      eyebrow="Code"
      heading="Software craft, from the inside out"
      description="Developer tooling, small scripts, and the craft decisions that make software easier to build and maintain."
      basePath="/code"
      page={parsePageParam(page)}
    />
  );
}
