"use client";

import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import type { Project } from "../lib/projects";
import Print from "./Print";

let next = 0; // when the next card can go up, so they take turns

/** A project's print, tossed onto the board and taped up as it comes into view (`.stick` in globals.css) */
export default function ProjectGridCard({ num, title, sub, banner, categories, pinned, current, hover, i, featuredIn }: Project & { i: number; featuredIn?: string }) {
  const ref = useRef<HTMLDivElement>(null), up = useInView(ref, { once: true, amount: 0.15 });

  useEffect(() => {
    if (!up) return;
    const now = performance.now(), wait = Math.min(1300, Math.max(0, next - now));
    next = now + wait + 260;
    ref.current!.style.setProperty("--wait", `${wait}ms`);
    ref.current!.dataset.up = "";
  }, [up]);

  return (
    <div ref={ref} className="stick" style={{ "--dir": i % 2 ? 1 : -1 } as React.CSSProperties}>
      <Print href={`/work/${num}`} title={title} sub={sub} banner={banner} tags={categories} hover={hover} i={i} sticker={pinned ? featuredIn ? `Featured in ${featuredIn}` : "Featured" : current ? "In progress" : ""} />
    </div>
  );
}
