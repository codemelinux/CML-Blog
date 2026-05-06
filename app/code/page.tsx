import type { Metadata } from "next";
import { CategoryPage } from "@/components/category-page";

export const metadata: Metadata = {
  title: "Code",
  description: "Developer tooling, small scripts, and the craft decisions that make software easier to build and maintain.",
};

export default function CodePage() {
  return (
    <CategoryPage
      pillar="code"
      accentColor="var(--cyan)"
      eyebrow="Code"
      heading="Software craft, from the inside out."
      description="Developer tooling, small scripts, and the craft decisions that make software easier to build and maintain."
    />
  );
}
