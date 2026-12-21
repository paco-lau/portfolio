"use client";

import { useEffect, useRef, useState } from "react";

// Pieces already built on this page load, so coming back to a page doesn't replay them
const built = new Set<string>();
// Counts cursors as they appear, so their colors take turns
let turns = 0;

type How = "type" | "carry" | "stretch" | "focus" | "straighten" | "pop" | "raise" | "draw" | "write" | "hop" | "unroll" | "deal" | "sprinkle" | "shove" | "design" | "shoot" | "fold";

// Every build cursor on the site takes the next [fill, outline] in turn, so each style is a quarter of them
const STYLES = [["#7EC8E3", "#181a18"], ["#ffffff", "#2A82A8"], ["#181a18", "#7EC8E3"], ["#2A82A8", "#ffffff"]];

function AgentCursor({ turn }: { turn: number }) {
  const [fill, stroke] = STYLES[turn % STYLES.length];
  return (
    <svg viewBox="0 0 20 20" width="46" height="46"><path d="M2 1l5.5 16 2.6-6.4L17 8z" fill={fill} stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" /></svg>
  );
}

// Extra cursors, for moves that take more than one
const HELPERS: Partial<Record<How, number>> = { carry: 1 };

/** Builds the page in front of the visitor: when scrolled into view, a cursor builds the content.
 *  Each `how` is a different move; the motion is in globals.css (.piece-*). `delay` and `duration` in seconds; `cursor={false}` keeps the move but hides the cursor. */
export default function BuildPiece({ id, how, delay = 0, duration = how === "type" ? 1.1 : 2.2, cursor = true, className = "", children }: { id: string; how: How; delay?: number; duration?: number; cursor?: boolean; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"waiting" | "building" | "done">(built.has(id) ? "done" : "waiting");
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    if (state !== "waiting") return;
    // A quarter of it showing, or of the screen filled (a tall piece on a short screen may never show a quarter)
    const start = how === "raise" ? 0 : 0.25; // the footer starts at its first pixel
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && (e.intersectionRatio >= start || e.intersectionRect.height >= innerHeight * start)) {
        setState("building");
        if (cursor) { setTurn(turns); turns += 1 + (HELPERS[how] ?? 0); }
        io.disconnect();
      }
    }, { threshold: [0, 0.05, 0.1, 0.15, 0.2, 0.25] });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [state, how, cursor]);

  // Ends with the cursor's animation (the content's, if there's no cursor), not a timer, so a slow device never cuts it short
  const finish = (e: React.AnimationEvent) => {
    if (e.target !== e.currentTarget || e.pseudoElement) return; // an animation inside the content, or a click ring
    built.add(id);
    setState("done");
  };

  return (
    <div ref={ref} className={`relative ${state === "done" ? "" : `piece piece-${state} piece-${how} ${cursor ? "piece-led" : ""}`} ${className}`} style={{ "--delay": `${delay}s`, "--dur": `${duration}s` } as React.CSSProperties}>
      <div className="piece-content" onAnimationEnd={cursor ? undefined : finish}>{children}</div>
      {state === "building" && cursor && (
        <div className="piece-agents" aria-hidden="true">
          <span className="piece-cursor" onAnimationEnd={finish}><AgentCursor turn={turn} /></span>
          {(how === "design" || how === "shoot") && <span className="piece-frame"><i /><i /><i /><i /></span>}
          {how === "type" && <span className="caret" />}
          {Array.from({ length: HELPERS[how] ?? 0 }, (_, i) => <span key={i} className="piece-cursor piece-helper"><AgentCursor turn={turn + 1 + i} /></span>)}
        </div>
      )}
    </div>
  );
}
