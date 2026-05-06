import type { Metadata } from "next";
import { CategoryPage } from "@/components/category-page";

export const metadata: Metadata = {
  title: "Linux & Systems",
  description: "Deep dives into Linux internals, debugging workflows, and the OS-layer knowledge that makes production problems legible.",
};

export default function LinuxPage() {
  return (
    <CategoryPage
      pillar="systems"
      accentColor="var(--magenta)"
      eyebrow="Linux & Systems"
      heading="Terminal-level systems thinking."
      description="Deep dives into Linux internals, debugging workflows, and the OS-layer knowledge that makes production problems legible."
    />
  );
}
