// Developer: Benedict O.
import type { Metadata } from "next";
import { CategoryPage } from "@/components/category-page";

export const metadata: Metadata = {
  title: "Code",
  description: "Developer tooling, small scripts, and the craft decisions that make software easier to build and maintain.",
};

// Renders the Code pillar landing page from the shared category template
export default function CodePage() {
  return (
    <CategoryPage
      pillar="code"
      eyebrow="Code"
      heading="Software craft, from the inside out"
      description="Developer tooling, small scripts, and the craft decisions that make software easier to build and maintain."
    />
  );
}
