// Developer: Benedict O.
"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

interface CommandToken {
  id: string;        // stable key for rendering and active highlight state
  code: string;      // exact shell token from the Episode 10 move command
  label: string;     // short plain name shown above the explanation
  detail: string;    // what to verify before running this piece of the command
}

// Real Episode 10 command broken into four parts so readers can inspect before running
const COMMAND_TOKENS: readonly CommandToken[] = [
  {
    id: "cmd",
    code: "mv -n",
    label: "No-overwrite move",
    detail: "No-overwrite flag: keeps existing destination files safe, though skipped files still need a check."
  },
  {
    id: "end-opts",
    code: "--",
    label: "Option boundary",
    detail: "End of options: stops filenames starting with a dash from being read as flags."
  },
  {
    id: "source",
    code: "~/Downloads/*.pdf",
    label: "Wildcard match",
    detail: "Wildcard match: list this folder first with ls -1 so you know every file it selects."
  },
  {
    id: "dest",
    code: "~/Downloads/Organised/Documents/",
    label: "Destination folder",
    detail: "Destination path: verify what arrived and what stayed behind in Downloads afterward."
  }
];

// Three questions from Episode 10 to ask before confirming any batch file change
const CHECK_QUESTIONS: readonly string[] = [
  "Which folder does this touch?",
  "Which files match?",
  "How would you recover?"
];

const HOLD_DURATION_MS = 900;     // full press-and-hold time to finish inspecting
const RELEASE_DECAY_MS = 350;     // gentle ease-down duration when released early
const EPISODE_TEN_HREF = "/blog/check-ai-linux-commands-before-running-them";

// Returns a clamped number between 0 and 1
function clampUnit(value: number): number {
  return Math.min(1, Math.max(0, value));
}

// Inserts soft break opportunities after slashes so long paths wrap at folder boundaries
function formatBreakablePath(text: string): React.ReactNode {
  const parts = text.split("/");
  return parts.map((part, index) => (
    <span key={`${part}-${index}`}>
      {part}
      {index < parts.length - 1 ? (
        <>
          /<wbr />
        </>
      ) : null}
    </span>
  ));
}

// Interactive Reading Room moment letting visitors hold to inspect a real Episode 10 command
export function InspectCommandMoment() {
  const [progress, setProgress] = useState(0);            // 0..1 hold fill displayed on the bar and button
  const [isHolding, setIsHolding] = useState(false);      // tracks active pointer or key press
  const [isInspected, setIsInspected] = useState(false);  // locks breakdown cards visible once complete
  const [activeTokenId, setActiveTokenId] = useState<string>("source"); // highlighted token detail after inspection
  const [isSettled, setIsSettled] = useState(false);      // retires stagger delays once reveal finishes
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  const progressRef = useRef(0);          // authoritative numeric progress used inside rAF without stale closures
  const manualDoneRef = useRef(false);    // remembers whether the visitor personally completed the inspection
  const holdingRef = useRef(false);       // avoids extra state reads during pointer/key cancellation
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef(0);

  // Cancels any active progress animation frame and resets frame timing
  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    lastFrameRef.current = 0;
  }, []);

  // Steps progress forward while held or gently downward when released early
  const stepProgress = useCallback(function tick(now: number) {
    const prev = lastFrameRef.current || now;
    // Cap dt so switching tabs mid-hold never jumps progress abruptly
    const dt = Math.min(80, now - prev);
    lastFrameRef.current = now;

    if (holdingRef.current) {
      const next = clampUnit(progressRef.current + dt / HOLD_DURATION_MS);
      progressRef.current = next;
      setProgress(next);

      if (next >= 1) {
        holdingRef.current = false;
        manualDoneRef.current = true;
        setIsHolding(false);
        setIsInspected(true);
        stopLoop();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
      return;
    }

    const next = clampUnit(progressRef.current - dt / RELEASE_DECAY_MS);
    progressRef.current = next;
    setProgress(next);
    if (next <= 0) {
      stopLoop();
      return;
    }
    rafRef.current = requestAnimationFrame(tick);
  }, [stopLoop]);

  // Begins filling hold progress unless already inspected or under reduced motion
  const startHold = useCallback(() => {
    if (isInspected || isReducedMotion) return;
    holdingRef.current = true;
    setIsHolding(true);
    if (rafRef.current === null) {
      lastFrameRef.current = 0;
      rafRef.current = requestAnimationFrame(stepProgress);
    }
  }, [isInspected, isReducedMotion, stepProgress]);

  // Releases the hold and eases progress back down if inspection did not finish
  const endHold = useCallback(() => {
    if (!holdingRef.current) return;
    holdingRef.current = false;
    setIsHolding(false);
    if (progressRef.current < 1 && rafRef.current === null) {
      lastFrameRef.current = 0;
      rafRef.current = requestAnimationFrame(stepProgress);
    }
  }, [stepProgress]);

  // Completes inspection immediately for visitors who prefer a single click or keyboard press
  const revealAll = useCallback(() => {
    stopLoop();
    holdingRef.current = false;
    manualDoneRef.current = true;
    progressRef.current = 1;
    setIsHolding(false);
    setProgress(1);
    setIsInspected(true);
  }, [stopLoop]);

  // Resets the command back to its uninspected state so visitors can try the hold again
  const resetInspection = useCallback(() => {
    stopLoop();
    holdingRef.current = false;
    manualDoneRef.current = false;
    progressRef.current = 0;
    setIsHolding(false);
    setIsInspected(false);
    setIsSettled(false);
    setProgress(0);
    setActiveTokenId("source");
  }, [stopLoop]);

  // Syncs instant final state with live prefers-reduced-motion changes in both directions
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Applies reduced-motion state without overriding a visitor's completed manual inspection
    const applyPreference = (reduced: boolean) => {
      setIsReducedMotion(reduced);
      if (reduced) {
        stopLoop();
        holdingRef.current = false;
        progressRef.current = 1;
        setIsHolding(false);
        setProgress(1);
        setIsInspected(true);
        setIsSettled(true);
      } else if (!manualDoneRef.current) {
        // Flipping reduced motion back off restores the interactive prompt unless already completed
        progressRef.current = 0;
        setProgress(0);
        setIsInspected(false);
        setIsSettled(false);
      }
    };

    applyPreference(mql.matches);

    const handleMediaChange = (event: MediaQueryListEvent) => applyPreference(event.matches);
    const handleBroadcast = (event: Event) => {
      const detail = (event as CustomEvent<{ reduced?: boolean }>).detail;
      if (typeof detail?.reduced === "boolean") applyPreference(detail.reduced);
    };

    mql.addEventListener("change", handleMediaChange);
    window.addEventListener("cml:reduced-motion", handleBroadcast);
    return () => {
      mql.removeEventListener("change", handleMediaChange);
      window.removeEventListener("cml:reduced-motion", handleBroadcast);
      stopLoop();
    };
  }, [stopLoop]);

  // Retires card stagger delays once the sequential reveal finishes so hover responses stay instant
  useEffect(() => {
    if (!isInspected || isReducedMotion) return;
    const timer = window.setTimeout(() => setIsSettled(true), 600);
    return () => window.clearTimeout(timer);
  }, [isInspected, isReducedMotion]);

  // Handles Space and Enter press-and-hold on the inspect button for keyboard visitors
  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if ((event.key === " " || event.key === "Enter") && !event.repeat) {
      event.preventDefault();
      startHold();
    }
  }

  // Handles Space and Enter release on the inspect button
  function handleKeyUp(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      endHold();
    }
  }

  const percent = Math.round(progress * 100);
  const rootClass = [
    "cml-inspect",
    isInspected ? "is-inspected" : "",
    isSettled ? "is-settled" : ""
  ].filter(Boolean).join(" ");

  return (
    <section className={rootClass} aria-labelledby="inspect-moment-heading">
      {/* Subtle cropped strip of the hero ending frame ties the workbench back to the opening scene */}
      <div className="cml-inspect-banner" aria-hidden="true">
        <img src="/hero/hero-ending.jpg" alt="" className="cml-inspect-banner-img" loading="lazy" />
        <div className="cml-inspect-banner-shade" />
      </div>

      <div className="cml-inspect-body">
        {/* Heading and short prompt explaining the real Episode 10 habit */}
        <div className="cml-inspect-head cml-reveal-item">
          <div>
            <p className="cml-inspect-kicker">Try it yourself · Episode 10</p>
            <h2 id="inspect-moment-heading">Inspect before you run</h2>
            <p className="cml-inspect-lead">
              An AI reply gave this move command for a Downloads folder. Check every piece before letting it touch real files.
            </p>
          </div>
          <div className="cml-inspect-controls">
            {!isInspected ? (
              <>
                <button
                  type="button"
                  className={`cml-inspect-hold ${isHolding ? "is-holding" : ""}`}
                  onPointerDown={startHold}
                  onPointerUp={endHold}
                  onPointerLeave={endHold}
                  onPointerCancel={endHold}
                  onKeyDown={handleKeyDown}
                  onKeyUp={handleKeyUp}
                  onBlur={endHold}
                  aria-describedby="inspect-progress-label"
                >
                  <span
                    className="cml-inspect-hold-fill"
                    aria-hidden="true"
                    style={{ transform: `scaleX(${progress})` }}
                  />
                  <span className="cml-inspect-hold-label">
                    {isHolding ? `Inspecting ${percent}%` : "Hold to inspect command"}
                  </span>
                </button>
                <button type="button" className="cml-inspect-skip" onClick={revealAll}>
                  Reveal all
                </button>
              </>
            ) : (
              <button type="button" className="cml-inspect-skip" onClick={resetInspection}>
                Reset check
              </button>
            )}
            <span id="inspect-progress-label" className="sr-only">
              {isInspected ? "Command inspection complete." : `Inspection progress ${percent} percent.`}
            </span>
          </div>
        </div>

        {/* Shell command display with clickable token segments once revealed */}
        <div className="cml-inspect-command cml-reveal-item" role="group" aria-label="Episode 10 move command">
          <span className="cml-inspect-prompt" aria-hidden="true">$</span>
          <div className="cml-inspect-tokens">
            {COMMAND_TOKENS.map((token) => {
              const isSelected = isInspected && activeTokenId === token.id;
              return (
                <button
                  key={token.id}
                  type="button"
                  className={`cml-inspect-token ${isSelected ? "is-active" : ""}`}
                  onClick={() => {
                    if (!isInspected) revealAll();
                    setActiveTokenId(token.id);
                  }}
                  aria-pressed={isSelected}
                >
                  {token.code}
                </button>
              );
            })}
          </div>
        </div>

        {/* Progress track that visibly fills and eases back smoothly on early release */}
        <div className="cml-inspect-meter" aria-hidden="true">
          <span className="cml-inspect-meter-fill" style={{ transform: `scaleX(${progress})` }} />
        </div>

        {/* Sequential token breakdown cards lit up once inspection finishes */}
        <div className="cml-inspect-grid" aria-live="polite">
          {COMMAND_TOKENS.map((token) => {
            const isSelected = isInspected && activeTokenId === token.id;
            return (
              <button
                key={token.id}
                type="button"
                className={`cml-inspect-card ${isSelected ? "is-active" : ""}`}
                onClick={() => {
                  if (!isInspected) revealAll();
                  setActiveTokenId(token.id);
                }}
              >
                <span className="cml-inspect-card-code">{formatBreakablePath(token.code)}</span>
                <span className="cml-inspect-card-label">{token.label}</span>
                <span className="cml-inspect-card-detail">{token.detail}</span>
              </button>
            );
          })}
        </div>

        {/* Closing checklist and direct link to the full Episode 10 walkthrough */}
        <div className="cml-inspect-footer">
          <ul className="cml-inspect-questions" aria-label="Three questions before running a batch command">
            {CHECK_QUESTIONS.map((question, index) => (
              <li key={question}>
                <span className="cml-inspect-qnum" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span>{question}</span>
              </li>
            ))}
          </ul>
          <Link href={EPISODE_TEN_HREF} className="cml-inspect-link">
            Read the full Episode 10 walkthrough <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
