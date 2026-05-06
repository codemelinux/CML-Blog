"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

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
    <nav ref={navRef} className="site-nav-links" aria-label="Primary navigation">
      {items.map((item) => {
        if (item.children) {
          const isActive = item.children.some(
            (child) => pathname === child.href || pathname.startsWith(`${child.href}/`)
          );
          const isOpen = openLabel === item.label;

          return (
            <div key={item.label} className="site-nav-dropdown">
              <button
                onClick={() => setOpenLabel(isOpen ? null : item.label)}
                aria-haspopup={true}
                aria-expanded={isOpen}
                className={`site-nav-link site-nav-dropdown-trigger${
                  isActive ? " is-active" : ""
                }${isOpen ? " is-open" : ""}`}
              >
                {item.label}
                <span className="site-nav-chevron" aria-hidden="true">
                  v
                </span>
              </button>

              <div
                className={`site-nav-dropdown-menu${isOpen ? " is-open" : ""}`}
                aria-hidden={!isOpen}
              >
                {item.children.map((child) => {
                  const childActive =
                    pathname === child.href || pathname.startsWith(`${child.href}/`);

                  return (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setOpenLabel(null)}
                      className={`site-nav-dropdown-item${childActive ? " is-active" : ""}`}
                      tabIndex={isOpen ? undefined : -1}
                    >
                      {child.label}
                    </Link>
                  );
                })}
              </div>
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
            className={`site-nav-link${isActive ? " is-active" : ""}`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
