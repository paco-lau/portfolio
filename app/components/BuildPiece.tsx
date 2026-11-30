"use client";

import { useEffect, useRef, useState } from "react";
import { AgentCursor } from "./BuildIntro";

// Pieces already built on this page load, so coming back to a page doesn't replay them
const built = new Set<string>();

type How = "type" | "carry" | "stretch" | "focus" | "straighten" | "pop" | "raise" | "draw" | "write" | "toss" | "unroll" | "deal" | "sprinkle" | "shove" | "design" | "shoot";

// Extra cursors, for moves that take more than one
const HELPERS: Partial<Record<How, number>> = { carry: 1, toss: 2 };

/** Continues the hero's build intro down the page: when scrolled into view, a cursor builds the content.
 *  Each `how` is a different move; the motion is in globals.css (.piece-*). `delay` in seconds. */
export default function BuildPiece({ id, how, delay = 0, className = "", children }: { id: string; how: How; delay?: number; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"waiting" | "building" | "done">(built.has(id) ? "done" : "waiting");

  useEffect(() => {
    if (state !== "waiting") return;
    // A quarter of it showing, or of the screen filled (a tall piece on a short screen may never show a quarter)
    const start = how === "raise" ? 0 : 0.25; // the footer starts at its first pixel
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && (e.intersectionRatio >= start || e.intersectionRect.height >= innerHeight * start)) setState("building");
    }, { threshold: [0, 0.05, 0.1, 0.15, 0.2, 0.25] });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [state, how]);

  // Ends with the animation itself, not a timer, so a slow device never cuts it short
  const finish = (e: React.AnimationEvent) => {
    if (e.target !== e.currentTarget) return; // an animation inside the content
    built.add(id);
    setState("done");
  };

  return (
    <div ref={ref} className={`relative ${state === "done" ? "" : `piece piece-${state} piece-${how}`} ${className}`} style={{ "--delay": `${delay}s` } as React.CSSProperties}>
      <div className="piece-content" onAnimationEnd={finish}>{children}</div>
      {state === "building" && (
        <div className="piece-agents" aria-hidden="true">
          <span className="piece-cursor"><AgentCursor blue={how !== "raise"} /></span>
          {(how === "design" || how === "shoot") && <span className="piece-frame"><i /><i /><i /><i /></span>}
          {how === "type" && <span className="caret" />}
          {Array.from({ length: HELPERS[how] ?? 0 }, (_, i) => <span key={i} className="piece-cursor piece-helper"><AgentCursor blue={false} /></span>)}
        </div>
      )}
    </div>
  );
}
