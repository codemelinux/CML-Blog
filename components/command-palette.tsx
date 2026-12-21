// Developer: Benedict O.
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Post, Note } from "@/lib/types";

type Item =
  | { kind: "post"; slug: string; title: string; category: string }
  | { kind: "note"; slug: string; title: string }
  | { kind: "nav"; href: string; label: string; sub: string };

const NAV_ITEMS: Item[] = [
  { kind: "nav", href: "/blog", label: "All Writing", sub: "Articles" },
  { kind: "nav", href: "/notes", label: "Discoveries", sub: "Notes" },
  { kind: "nav", href: "/about", label: "About", sub: "Site" }
];

function fuzzy(query: string, text: string) {
  return text.toLowerCase().includes(query.toLowerCase());
}

// Renders the Cmd+K search trigger and overlay; the landing variant only restyles the trigger pill, the open palette stays shared
export function CommandPalette({
  posts,
  notes,
  variant = "default"
}: {
  posts: Pick<Post, "slug" | "title" | "category">[];
  notes: Pick<Note, "slug" | "title">[];
  variant?: "default" | "landing";
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems: Item[] = [
    ...posts.map((p) => ({ kind: "post" as const, slug: p.slug, title: p.title, category: p.category })),
    ...notes.map((n) => ({ kind: "note" as const, slug: n.slug, title: n.title })),
    ...NAV_ITEMS
  ];

  const filtered = query
    ? allItems.filter((item) =>
        item.kind === "nav"
          ? fuzzy(query, item.label)
          : fuzzy(query, item.title)
      )
    : allItems;

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") { e.preventDefault(); setSelected((s) => Math.min(s + 1, filtered.length - 1)); }
    if (e.key === "ArrowUp")   { e.preventDefault(); setSelected((s) => Math.max(s - 1, 0)); }
    if (e.key === "Enter" && filtered[selected]) {
      e.preventDefault();
      const href = getHref(filtered[selected]);
      // Client-side navigation, so opening a result does not reload the whole app
      router.push(href);
      setOpen(false);
    }
  }

  function getHref(item: Item) {
    if (item.kind === "post") return `/blog/${item.slug}`;
    if (item.kind === "note") return `/notes/${item.slug}`;
    return item.href;
  }

  if (!open && variant === "landing") return (
    <button
      onClick={() => setOpen(true)}
      style={{
        display: "flex", alignItems: "center", gap: "7px",
        padding: "8px 14px", borderRadius: "9999px",
        background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.15)",
        cursor: "pointer", fontFamily: "var(--font-jetbrains), monospace",
        fontSize: "12px", color: "rgba(255,255,255,0.9)"
      }}
    >
      {/* Shortcut shown as a small keycap so it reads as a key, not decoration */}
      <kbd style={{
        background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.20)",
        borderRadius: "4px", padding: "1px 5px", fontSize: "10px", fontFamily: "inherit"
      }}>⌘K</kbd>
      Search
    </button>
  );

  if (!open) return (
    <button
      onClick={() => setOpen(true)}
      style={{
        display: "flex", alignItems: "center", gap: "7px",
        padding: "6px 12px", borderRadius: "8px",
        background: "var(--input-bg)", border: "1px solid var(--border)",
        cursor: "pointer", boxShadow: "var(--gloss)",
        fontFamily: "inherit", color: "var(--nav-text)"
      }}
    >
      <span style={{ fontSize: "14px" }}>⌕</span>
      <span style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "12px", fontWeight: 500 }}>Search</span>
      <kbd style={{
        fontFamily: "var(--mono)", fontSize: "9px", color: "var(--nav-text)",
        background: "var(--bg2)", border: "1px solid var(--border)",
        padding: "1px 5px", borderRadius: "3px"
      }}>⌘K</kbd>
    </button>
  );

  return (
    <>
      <div
        onClick={() => setOpen(false)}
        style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
          zIndex: 200, backdropFilter: "blur(4px)",
          display: "flex", alignItems: "flex-start", justifyContent: "center",
          paddingTop: "120px"
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          onKeyDown={onKeyDown}
          role="dialog"
          aria-modal={true}
          aria-label="Search"
          style={{
            width: "min(560px, calc(100vw - 32px))",
            borderRadius: "16px",
            background: "var(--modal-bg)",
            border: "1px solid var(--border)",
            boxShadow: "0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px color-mix(in srgb, var(--purple) 20%, transparent)",
            overflow: "hidden"
          }}
        >
          {/* Search row */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "14px 16px", borderBottom: "1px solid var(--border)" }}>
            <span style={{ fontSize: "16px", color: "var(--sub)" }}>⌕</span>
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
              placeholder="Search articles, notes…"
              aria-label="Search articles and notes"
              style={{
                flex: 1, background: "transparent", border: "none", outline: "none",
                fontFamily: "var(--font-sans, system-ui)", fontSize: "15px",
                fontWeight: 500, color: "var(--text)"
              }}
            />
            <button
              onClick={() => setOpen(false)}
              aria-label="Close search"
              style={{
                fontFamily: "var(--mono)", fontSize: "10px", color: "var(--sub)",
                background: "var(--bg2)", border: "1px solid var(--border)",
                padding: "2px 7px", borderRadius: "4px", cursor: "pointer"
              }}
            >ESC</button>
          </div>

          {/* Results */}
          <div style={{ maxHeight: "360px", overflowY: "auto", padding: "6px 6px 8px" }}>
            {filtered.length === 0 && (
              <p style={{ padding: "16px", color: "var(--sub)", fontFamily: "var(--mono)", fontSize: "12px", textAlign: "center" }}>
                No results
              </p>
            )}
            {filtered.map((item, i) => (
              <Link
                key={getHref(item)}
                href={getHref(item)}
                onClick={() => setOpen(false)}
                style={{
                  display: "flex", alignItems: "center", gap: "12px",
                  padding: "10px 12px", borderRadius: "8px", margin: "2px 0",
                  background: selected === i ? "color-mix(in srgb, var(--purple) 12%, transparent)" : "transparent",
                  textDecoration: "none"
                }}
                onMouseEnter={() => setSelected(i)}
              >
                <span style={{ fontSize: "14px", width: "24px", textAlign: "center", flexShrink: 0 }}>
                  {item.kind === "post" ? "📄" : item.kind === "note" ? "⚡" : "→"}
                </span>
                <span style={{ flex: 1, fontSize: "13px", fontWeight: 500, color: "var(--text)" }}>
                  {item.kind === "nav" ? item.label : item.title}
                </span>
                <span style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "var(--sub)" }}>
                  {item.kind === "post" ? item.category : item.kind === "note" ? "Note" : item.sub}
                </span>
              </Link>
            ))}
          </div>

          {/* Footer hints */}
          <div style={{
            display: "flex", gap: "14px", padding: "10px 16px",
            borderTop: "1px solid var(--border)",
            background: "color-mix(in srgb, var(--bg) 60%, transparent)"
          }}>
            {[["↑↓", "Navigate"], ["↵", "Open"], ["ESC", "Close"]].map(([k, v]) => (
              <span key={k} style={{ display: "flex", alignItems: "center", gap: "5px", fontFamily: "var(--mono)", fontSize: "10px", color: "var(--sub)" }}>
                <kbd style={{ background: "var(--bg2)", border: "1px solid var(--border)", padding: "1px 5px", borderRadius: "3px" }}>{k}</kbd>
                {v}
              </span>
            ))}
          </div>
        </div>
      </div>
      {/* Keep button visible under overlay so layout doesn't shift */}
      <button style={{ visibility: "hidden", padding: "6px 12px" }}>⌕ Search</button>
    </>
  );
}
