"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";

type NavItem =
  | { href: string; label: string; children?: never }
  | { href?: string; label: string; children: { href: string; label: string }[] };

export function SiteNavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenLabel(null);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenLabel(null);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      className="site-nav-links"
      style={{ display: "flex", gap: "2px", position: "relative" }}
      aria-label="Primary navigation"
    >
      {items.map((item) => {
        if (item.children) {
          const isActive = item.children.some(
            (child) => pathname === child.href || pathname.startsWith(`${child.href}/`)
          );
          const isOpen = openLabel === item.label;

          return (
            <div key={item.label} style={{ position: "relative" }}>
              <button
                onClick={() => setOpenLabel(isOpen ? null : item.label)}
                aria-haspopup={true}
                aria-expanded={isOpen}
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
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  transition: "all 0.15s",
                }}
              >
                {item.label}
                <span
                  style={{
                    fontSize: "9px",
                    opacity: 0.6,
                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.15s",
                    display: "inline-block",
                  }}
                >
                  ▾
                </span>
              </button>

              {isOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "calc(100% + 8px)",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "var(--bg)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    padding: "6px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                    minWidth: "140px",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 2px 8px rgba(0,0,0,0.2)",
                    backdropFilter: "blur(12px)",
                    zIndex: 100,
                  }}
                >
                  {item.children.map((child) => {
                    const childActive =
                      pathname === child.href || pathname.startsWith(`${child.href}/`);
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setOpenLabel(null)}
                        style={{
                          fontFamily: "var(--font-sans, system-ui)",
                          fontSize: "13px",
                          fontWeight: 600,
                          color: childActive ? "var(--text)" : "var(--nav-text)",
                          padding: "7px 12px",
                          borderRadius: "6px",
                          border: childActive
                            ? "1px solid color-mix(in srgb, var(--cyan) 28%, transparent)"
                            : "1px solid transparent",
                          background: childActive
                            ? "linear-gradient(145deg, color-mix(in srgb, var(--cyan) 10%, transparent), color-mix(in srgb, var(--purple) 8%, transparent))"
                            : "transparent",
                          textDecoration: "none",
                          display: "block",
                          transition: "all 0.15s",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        }

        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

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
