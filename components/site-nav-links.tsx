"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  href: string;
  label: string;
};

export function SiteNavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <nav style={{ display: "flex", gap: "2px" }} aria-label="Primary navigation">
      {items.map((item) => {
        const isActive =
          item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            style={{
              fontFamily: "var(--font-sans, system-ui)",
              fontSize: "13px",
              fontWeight: 600,
              color: isActive ? "var(--text)" : "var(--nav-text)",
              padding: "6px 13px",
              borderRadius: "7px",
              border: isActive
                ? "1px solid color-mix(in srgb, var(--cyan) 28%, transparent)"
                : "1px solid transparent",
              background: isActive
                ? "linear-gradient(145deg, color-mix(in srgb, var(--cyan) 10%, transparent), color-mix(in srgb, var(--purple) 8%, transparent))"
                : "transparent",
              boxShadow: isActive ? "var(--gloss)" : "none",
              textDecoration: "none",
              transition: "all 0.15s",
            }}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
