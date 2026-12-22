// Developer: Benedict O.
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { TOPICS } from "@/lib/siteNavigation";

interface HeroTerminalProps {
  featuredHref: string;
  featuredTitle: string;
}

interface TerminalLink {
  href: string;
  label: string;
}

interface TerminalEntry {
  id: number;
  command: string;
  message: string;
  links?: readonly TerminalLink[];
}

const COMMANDS = ["help", "ls", "latest", "topics", "about", "clear", "open"] as const;
const MAX_ENTRIES = 24;
const PROMPT = "benedict@kl:~$";

// Returns a compact blog terminal with local commands, history, and keyboard completion.
export function HeroTerminal({ featuredHref, featuredTitle }: HeroTerminalProps) {
  const router = useRouter();
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(0);
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [showIntroduction, setShowIntroduction] = useState(true);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const draftRef = useRef(""); // Restores unfinished input after browsing command history.

  // Side effect: keep new command output in view without moving the page or stealing focus.
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [entries]);

  // Appends a bounded response so a long terminal session cannot expand the hero or grow indefinitely.
  function appendEntry(command: string, message: string, links?: readonly TerminalLink[]): void {
    const entry = { id: nextId.current++, command, message, links };
    setEntries((current) => [...current, entry].slice(-MAX_ENTRIES));
  }

  // Resolves supported blog commands and returns no value; input never executes as shell code.
  function submitCommand(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const command = input.trim();
    // Ignore empty submissions while keeping the reader in the prompt.
    if (!command) return;
    const [name, ...args] = command.toLowerCase().split(/\s+/);
    setHistory((current) => [...current, command].slice(-MAX_ENTRIES));
    setHistoryIndex(null);
    setInput("");
    setShowIntroduction(false);
    draftRef.current = "";

    // Accept only named destinations, keeping terminal navigation inside the blog.
    const destinations: Record<string, TerminalLink> = {
      blog: { href: "/blog", label: "Articles" },
      latest: { href: featuredHref, label: featuredTitle },
      code: { href: "/code", label: "Code" },
      linux: { href: "/linux", label: "Linux & Systems" },
      ai: { href: "/ai-intelli", label: "AI & Intelligence" },
      about: { href: "/about", label: "About Benedict" }
    };

    // Explain unsupported arguments instead of silently treating them as valid commands.
    if (args.length && name !== "open") {
      appendEntry(command, `Try ${name} without arguments. Type help for commands.`);
      return;
    }

    switch (name) {
      case "help":
        appendEntry(command, "help — commands\nls — articles and topics\nlatest — newest guide\ntopics — browse subjects\nabout — meet Benedict\nopen blog|latest|code|linux|ai|about\nclear — clear output\n↑ ↓ history · Tab completes · Ctrl+L clears");
        break;
      case "ls":
        appendEntry(command, "The journal", [destinations.blog, ...TOPICS.map((topic) => ({ href: topic.href, label: topic.label }))]);
        break;
      case "latest":
        appendEntry(command, "Latest guide", [destinations.latest]);
        break;
      case "topics":
        appendEntry(command, "Choose a subject", TOPICS.map((topic) => ({ href: topic.href, label: topic.label })));
        break;
      case "about":
        appendEntry(command, "Practical notes by Benedict O. Ugbaja, a software engineer in Kuala Lumpur.", [destinations.about]);
        break;
      case "open": {
        const destination = args.length === 1 && Object.hasOwn(destinations, args[0]) ? destinations[args[0]] : undefined;
        if (destination) {
          appendEntry(command, `Opening ${destination.label}…`);
          router.push(destination.href);
        } else {
          appendEntry(command, "Choose: open blog, latest, code, linux, ai, or about.");
        }
        break;
      }
      case "clear":
        setEntries([]);
        break;
      default:
        appendEntry(command, "Command not found. Type help to see the blog commands.");
    }
  }

  // Updates the editable prompt and leaves history browsing when the reader types.
  function changeInput(event: ChangeEvent<HTMLInputElement>): void {
    setInput(event.target.value);
    setHistoryIndex(null);
  }

  // Handles history and completion while preserving normal Tab navigation when no match exists.
  function handleKeys(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.nativeEvent.isComposing) return;
    // Limit the clear shortcut to this prompt so the browser keeps its usual shortcut elsewhere.
    if (event.ctrlKey && event.key.toLowerCase() === "l") {
      event.preventDefault();
      setEntries([]);
      setShowIntroduction(false);
      return;
    }
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      if (!history.length) return;
      event.preventDefault();
      if (historyIndex === null) draftRef.current = input;
      const next = event.key === "ArrowUp"
        ? Math.max(0, (historyIndex ?? history.length) - 1)
        : Math.min(history.length, (historyIndex ?? history.length) + 1);
      setHistoryIndex(next === history.length ? null : next);
      setInput(history[next] ?? draftRef.current);
    }
    if (event.key === "Tab" && !event.shiftKey && input.trim()) {
      const matches = COMMANDS.filter((command) => command.startsWith(input.toLowerCase()));
      // Complete only a unique partial command; completed words let Tab move focus normally.
      if (matches.length === 1 && matches[0] !== input) {
        event.preventDefault();
        setInput(matches[0]);
        setHistoryIndex(null);
      }
    }
  }

  // Focuses the prompt after touch submission without opening the keyboard on page load.
  function focusPrompt(): void {
    inputRef.current?.focus();
  }

  return (
    <aside className="cml-hero-terminal" aria-label="Interactive CodeMeLinux terminal">
      <div className="cml-terminal-bar">
        <span className="cml-terminal-dots" aria-hidden="true"><i /><i /><i /></span>
        <span>codemelinux — journal</span>
      </div>
      {/* A bounded output area preserves the compact hero while retaining command history */}
      <div className="cml-terminal-log" ref={logRef} role="log" aria-label="Terminal output" aria-live="polite" aria-relevant="additions" tabIndex={0}>
        {showIntroduction && <>
          <p className="cml-terminal-hint">A shortcut into the journal. Type <kbd>help</kbd> to begin.</p>
          <Link href={featuredHref} className="cml-terminal-feature">
            <span className="cml-terminal-label">Latest guide</span>
            <span className="cml-terminal-title">{featuredTitle} <span aria-hidden="true">↗</span></span>
          </Link>
        </>}
        {entries.map((entry) => (
          <div className="cml-terminal-entry" key={entry.id}>
            <p className="cml-terminal-command"><span>{PROMPT}</span> {entry.command}</p>
            <p className="cml-terminal-response">{entry.message}</p>
            {entry.links && <ul className="cml-terminal-links">{entry.links.map((link) => <li key={link.href}><Link href={link.href}>{link.label} <span aria-hidden="true">↗</span></Link></li>)}</ul>}
          </div>
        ))}
      </div>
      {/* A real form supports Enter, phone keyboards, and an explicitly labelled prompt */}
      <form className="cml-terminal-form" onSubmit={submitCommand} onClick={focusPrompt}>
        <label htmlFor="hero-terminal-input" className="sr-only">Terminal command</label>
        <span className="cml-terminal-input-prompt" aria-hidden="true">{PROMPT}</span>
        <div className="cml-terminal-input-wrap">
          <input id="hero-terminal-input" ref={inputRef} value={input} onChange={changeInput} onKeyDown={handleKeys} maxLength={160} autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="go" aria-describedby="hero-terminal-help" />
          {!input && <span className="cml-terminal-cursor" aria-hidden="true" />}
        </div>
        <button type="submit" className="cml-terminal-run" aria-label="Run terminal command">↵</button>
      </form>
      <p id="hero-terminal-help" className="cml-terminal-help">Try help, topics, or open latest</p>
    </aside>
  );
}
