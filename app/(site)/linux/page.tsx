// Developer: Benedict O.
import type { Metadata } from "next";
import { CategoryPage } from "@/components/category-page";

export const metadata: Metadata = {
  title: "Linux & Systems",
  description: "Deep dives into Linux internals, debugging workflows, and the OS-layer knowledge that makes production problems legible.",
};

// Renders the Linux & Systems pillar landing page from the shared category template
export default function LinuxPage() {
  return (
    <CategoryPage
      pillar="systems"
      eyebrow="Linux & Systems"
      heading="Terminal-level systems thinking"
      description="Deep dives into Linux internals, debugging workflows, and the OS-layer knowledge that makes production problems legible."
    />
  );
}
