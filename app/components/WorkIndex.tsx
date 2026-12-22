"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import BuildPiece from "./BuildPiece";
import CanvasTitle from "./CanvasTitle";
import { clusterMove } from "./clusterMove";
import { shapeMove } from "./shapeMove";
import Footer from "./Footer";
import ProjectGridCard from "./ProjectGridCard";
import type { Project } from "../lib/projects";

const ease = [0.22, 1, 0.36, 1] as const;

const heading = { className: "font-bold text-[#181a18]", style: { fontSize: "clamp(2rem, 10vw, 9rem)", lineHeight: 1 } };

// Hover tint spreads from where the cursor enters a filter (and drains to where it leaves), like the CTA buttons
const inkFrom = (e: React.MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--ink-x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--ink-y", `${e.clientY - r.top}px`);
};

/** Title + category filters + project grid, shared by the Design and Data pages. */
export default function WorkIndex({ title, drawing, items, categories, emptyText, pinned }: {
  title: "Data" | "Design";
  /** cartoon of me standing on the filters */
  drawing: { src: StaticImageData; alt: string };
  items: Project[];
  /** num of the project to show first, with the Featured badge, on this page */
  pinned: string;
  categories: string[];
  emptyText: string;
}) {
  const [active, setActive] = useState("All");

  const pagePinned = items.map(p => ({ ...p, pinned: p.num === pinned }));
  const base = active === "All" ? pagePinned : pagePinned.filter(p => p.categories.includes(active));
  const sorted = [...base.filter(p => p.pinned), ...base.filter(p => !p.pinned)];

  return (
    <>
      {/* Hero */}
      <section className="bg-[#F5F0E8] px-4 sm:px-8 md:px-12 lg:px-16 pt-28 pb-6 relative overflow-x-clip">
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(24,26,24,0.18) 1.5px, transparent 1.5px)",
            backgroundSize: "36px 36px",
            maskImage: "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
          }}
        />
        <div className="relative">
        <CanvasTitle move={title === "Data" ? clusterMove : shapeMove} {...heading}>{title}</CanvasTitle>

        {/* Exactly where the drawing on Photography stands: hops up from behind the project cards, which cover his legs (cards start 125px
            below the heading). From 1640 to 1980px he is at the gap between two cards, so his legs are clipped there.
            Where the filters may wrap under him (below lg), he stands on them instead */}
        <div className="absolute right-0 -bottom-10 max-lg:[clip-path:inset(-3rem_-3rem_0)] lg:right-auto lg:left-[min(71.7vw,1033px)] lg:-bottom-[105px] lg:translate-y-1/5 min-[1640px]:max-[1980px]:[clip-path:inset(-3rem_-3rem_calc(20%-20px))]">
          <BuildPiece id={`cast-${title}`} how="hop" delay={0.8} duration={1} cursor={false} replay>
            <div>
              <div className="cast">
                <Image {...drawing} alt={drawing.alt} loading="eager" sizes="(min-width: 1024px) 275px, 130px" className="h-[calc(clamp(2rem,10vw,9rem)+68px)] md:h-[calc(10vw+44px)] lg:h-[min(24vw,342px)] w-auto max-w-none" />
              </div>
            </div>
          </BuildPiece>
        </div>
        </div>

        {/* Category filters */}
        <motion.div
          className="flex flex-wrap gap-3 mt-10"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              onMouseEnter={inkFrom}
              onMouseLeave={inkFrom}
              aria-pressed={active === cat}
              className={`filter-pill font-sans cursor-pointer relative overflow-hidden rounded-full border transition-[background-color,border-color,transform] duration-200 ${active === cat ? "bg-[#7EC8E3] border-[#7EC8E3]" : "border-[#181a18]/20 hover:border-[#7EC8E3]"}`}
              style={{ fontSize: "14px", fontWeight: 500, padding: "7px 18px", color: "#181a18" }}
            >
              <span aria-hidden="true" className="filter-ink" />
              <span className="relative">{cat}</span>
            </button>
          ))}
        </motion.div>
      </section>

      {/* Projects grid */}
      <div className="bg-[#F5F0E8] px-4 sm:px-8 md:px-12 lg:px-16 pt-6 pb-32" style={{ minHeight: "60vh" }}>
        {/* key replays the fade-in each time the filter changes; z-10 puts the cards in front of the drawing */}
        <motion.div
          key={active}
          className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease }}
        >
          {sorted.map((p, i) => (
            // Only show tags that belong to this page.
            <ProjectGridCard key={p.num} {...p} categories={p.categories.filter(c => categories.includes(c))} i={i} />
          ))}
        </motion.div>

        {base.length === 0 && (
          <p className="text-[#181a18]/30 text-sm mt-8">{emptyText}</p>
        )}
      </div>

      <Footer />
    </>
  );
}
