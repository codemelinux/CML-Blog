// Developer: Benedict O.
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PRIMARY_LINKS, TOPICS } from "@/lib/siteNavigation";
import type { Post, Note } from "@/lib/types";

type SearchItem = { href: string; title: string; detail: string };
const NAV_ITEMS: SearchItem[] = [
  ...PRIMARY_LINKS.map((link) => ({ href: link.href, title: link.label, detail: "Page" })),
  ...TOPICS.map((topic) => ({ href: topic.href, title: topic.label, detail: "Topic" })),
  { href: "/tags", title: "All tags", detail: "Topics" },
  { href: "/about", title: "About Benedict O. Ugbaja", detail: "Page" }
];

// Renders site search in a native modal with keyboard navigation and focus containment.
export function CommandPalette({ posts, notes }: {
  posts: Pick<Post, "slug" | "title" | "category">[];
  notes: Pick<Note, "slug" | "title">[];
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  // The index includes page and topic names so search supports navigation as well as reading.
  const items: SearchItem[] = [
    ...posts.map((post) => ({ href: "/blog/" + post.slug, title: post.title, detail: "Article · " + post.category })),
    ...notes.map((note) => ({ href: "/notes/" + note.slug, title: note.title, detail: "Quick read" })),
    ...NAV_ITEMS
  ];
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = items.filter((item) => terms.every((term) => (item.title + " " + item.detail).toLowerCase().includes(term)));

  // Opens a fresh search session and returns no value.
  function openSearch() {
    setQuery("");
    setSelected(0);
    setOpen(true);
  }

  // Side effect: registers the global search shortcut once and removes it on unmount.
  useEffect(() => {
    // Toggles search for either platform's shortcut and returns no value.
    function handleShortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setQuery("");
        setSelected(0);
        setOpen((current) => !current);
      }
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  // Side effect: synchronizes the native modal and scroll lock whenever its open state changes.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    inputRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // Side effect: keeps keyboard-selected results visible as the selection or query changes.
  useEffect(() => {
    resultRef.current?.querySelector('[data-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [selected, query]);

  // Handles result navigation without disturbing native Tab and Escape behavior.
  function handleKeys(event: React.KeyboardEvent<HTMLDialogElement>) {
    // Limit arrow handling to the input so Tab-focused links retain normal Enter behavior.
    if (event.target !== inputRef.current) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setSelected((current) => Math.max(0, Math.min(current + direction, results.length - 1)));
    }
    if (event.key === "Enter" && results[selected]) {
      event.preventDefault();
      router.push(results[selected].href);
      setOpen(false);
    }
  }

  return (
    <>
      {/* Magnifier + label span: the icon keeps Search readable when the label collapses at the narrowest widths */}
      <button className="cml-search-trigger" onClick={openSearch} aria-haspopup="dialog" aria-label="Search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-3.8-3.8" /></svg>
        <span className="cml-search-label">Search</span> <kbd>Ctrl / ⌘ K</kbd>
      </button>
      <dialog ref={dialogRef} className="cml-search-dialog" aria-labelledby="cml-search-title" onCancel={() => setOpen(false)} onClose={() => setOpen(false)} onKeyDown={handleKeys} onClick={(event) => {
        // Native dialog backdrops target the dialog; clicks within its panel must not dismiss it.
        if (event.target === event.currentTarget) setOpen(false);
      }}>
        <div className="cml-search-panel">
          <div className="cml-search-head"><h2 id="cml-search-title">Search CodeMeLinux</h2><button onClick={() => setOpen(false)} aria-label="Close search">Close</button></div>
          <input ref={inputRef} type="search" value={query} aria-label="Search articles, notes, and topics" placeholder="Search articles, notes, and topics" onChange={(event) => { setQuery(event.target.value); setSelected(0); }} />
          {/* Results are regular links so keyboard users can also Tab through them. */}
          <div ref={resultRef} className="cml-search-results">
            {results.length === 0 && <p className="cml-empty" role="status">No results. Try another subject or browse the topics.</p>}
            {results.map((item, index) => <Link key={item.href} href={item.href} data-selected={selected === index} onMouseEnter={() => setSelected(index)} onClick={() => setOpen(false)}><span>{item.title}</span><small>{item.detail}</small></Link>)}
          </div>
          <p className="cml-search-hint">↑ ↓ Select · Enter Open · Esc Close</p>
        </div>
      </dialog>
    </>
  );
}
