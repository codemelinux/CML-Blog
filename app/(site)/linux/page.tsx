// Developer: Benedict O.
import type { Metadata } from "next";
import { CategoryPage } from "@/components/category-page";
import { parsePageParam } from "@/lib/pagination";

export const metadata: Metadata = {
  title: "Linux & Systems",
  description: "Deep dives into Linux internals, debugging workflows, and the OS-layer knowledge that makes production problems legible.",
};

// Renders the Linux & Systems pillar landing page from the shared category template, honouring the ?page= pager param
export default async function LinuxPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page } = await searchParams;
  return (
    <CategoryPage
      pillar="systems"
      eyebrow="Linux & Systems"
      heading="Terminal-level systems thinking"
      description="Deep dives into Linux internals, debugging workflows, and the OS-layer knowledge that makes production problems legible."
      basePath="/linux"
      page={parsePageParam(page)}
    />
  );
}
