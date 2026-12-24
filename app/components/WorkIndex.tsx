"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import BuildPiece from "./BuildPiece";
import CanvasTitle from "./CanvasTitle";
import { clusterMove } from "./clusterMove";
import { clusterHover, shapeHover } from "./hoverMoves";
import { shapeMove } from "./shapeMove";
import ProjectGridCard from "./ProjectGridCard";
import type { Project } from "../lib/projects";

const ease = [0.22, 1, 0.36, 1] as const;

const heading = { className: "font-bold text-[#181a18]", style: { fontSize: "clamp(min(19vw * var(--zoom-fix), 4.75rem), 10vw * var(--zoom-fix), 9rem)", lineHeight: 1 } };

const [RED, YELLOW, BLUE] = ["#DE5C4E", "#F2BE45", "#7EC8E3"];
const PINS = [YELLOW, BLUE, RED, BLUE, YELLOW, RED, YELLOW, BLUE], TILT = [-2, 1.5, -1, 2, -1.5, 1, -2, 1.5]; // the filters' notes, the pins mixed up like the prints' tape

/** Title and a giant corkboard, shared by the Design and Data pages: the filters are notes pinned along its top, above the projects' taped-up prints.
 *  When a filter is picked, the prints it leaves out fall off and the rest slide together; the ones it brings back are taped up again. The board keeps the height it has with every print, except on phones, where that would be a lot of empty cork. */
export default function WorkIndex({ title, drawing, items, categories, emptyText, pinned }: {
  title: "Data" | "Design";
  /** cartoon of me peeking over the board */
  drawing: { src: StaticImageData; alt: string };
  items: Project[];
  /** num of the project to show first, with the Featured badge, on this page */
  pinned: string;
  categories: string[];
  emptyText: string;
}) {
  const [active, setActive] = useState("All");
  const prints = useRef<HTMLDivElement>(null), [full, setFull] = useState({ all: 0, row: 0 }); // px, how tall every print together is, and each row of them
  const pick = (cat: string, note: HTMLElement) => {
    const all = prints.current!;
    if (active === "All") setFull({ all: all.offsetHeight, row: (all.firstElementChild as HTMLElement).offsetHeight });
    setActive(cat);
    note.scrollIntoView({ block: "nearest", inline: "center" });
  };

  // At another width that height is wrong
  useEffect(() => {
    let width = innerWidth;
    const onResize = () => { if (innerWidth !== width) { width = innerWidth; setFull({ all: 0, row: 0 }); } };
    addEventListener("resize", onResize);
    return () => removeEventListener("resize", onResize);
  }, []);

  const pagePinned = items.map(p => ({ ...p, pinned: p.num === pinned }));
  const base = active === "All" ? pagePinned : pagePinned.filter(p => p.categories.includes(active));
  const sorted = [...base.filter(p => p.pinned), ...base.filter(p => !p.pinned)];
  const order = [pinned, ...items.map(p => p.num).filter(num => num !== pinned)]; // so each print keeps its tape and tilt when it moves

  return (
    <>
      {/* Hero */}
      <section className="bg-[#F5F0E8] px-4 sm:px-8 md:px-12 lg:px-16 pt-28 pb-10 lg:pb-7 relative overflow-x-clip">
        <div className="relative">
        <CanvasTitle move={title === "Data" ? clusterMove : shapeMove} hover={title === "Data" ? clusterHover : shapeHover} {...heading}>{title}</CanvasTitle>

        {/* Hops up from behind the board, which covers the bottom 28% of him. Below lg he stands on it instead */}
        <div className="absolute right-0 -bottom-10 max-lg:[clip-path:inset(-3rem_-3rem_0)] lg:right-auto lg:left-[min(71.7vw,1033px)] lg:-bottom-7 lg:translate-y-[28%]">
          <BuildPiece id={`cast-${title}`} how="hop" delay={0.8} duration={1} cursor={false} replay>
            <div>
              <div className="cast" data-cursor={`${title === "Data" ? "Data Scientist" : "Designer"} Paco`}>
                <Image {...drawing} alt={drawing.alt} loading="eager" sizes="(min-width: 1024px) 275px, 130px" className="h-[calc(min(19vw,4.75rem)+68px)] md:h-[calc(10vw+44px)] lg:h-[min(20vw,284px)] w-auto max-w-none" />
              </div>
            </div>
          </BuildPiece>
        </div>
        </div>

      </section>

      {/* In front of the drawing */}
      <div className="relative z-10 bg-[#F5F0E8] px-4 sm:px-6 md:px-10 pb-32">
        <div className="corkboard px-3 pt-6 pb-10 sm:px-5 lg:px-8 min-h-[70vh]">
          <div role="group" aria-labelledby="filter-by" className="mb-7 lg:flex lg:items-center lg:gap-x-3">
            <p id="filter-by" className="shrink-0 pt-1 text-lg font-bold text-[#181a18]">Filter by:</p>
            {/* One row that slides sideways where it doesn't fit, up to the frame */}
            <div className="-mx-3 flex gap-x-3 overflow-x-auto px-3 py-3 [scrollbar-width:none] motion-safe:scroll-smooth sm:-mx-5 sm:gap-x-5 sm:px-5 lg:mx-0 lg:gap-x-2 lg:px-2 xl:gap-x-5">
            {categories.map((cat, i) => (
              <button key={cat} onClick={e => pick(cat, e.currentTarget)} aria-pressed={active === cat} className="note" style={{ "--pin": PINS[i % 8], "--tilt": `${TILT[i % 8]}deg` } as React.CSSProperties}>
                <span className="drawn" />
                <span className="relative">{cat}</span>
              </button>
            ))}
            </div>
          </div>

          <MotionConfig reducedMotion="user">
          <div ref={prints} className="relative grid content-start grid-cols-1 sm:min-h-(--full) sm:auto-rows-(--row) sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 md:gap-x-9" style={{ "--full": `${full.all}px`, "--row": full.row ? `minmax(${full.row}px, auto)` : "1fr" } as React.CSSProperties}>
            <AnimatePresence mode="popLayout">
              {sorted.map(p => (
                <motion.div key={p.num} layout="position" exit={{ zIndex: 5, y: 420, rotate: 14, opacity: 0, transition: { duration: 0.5, ease: "easeIn", opacity: { delay: 0.3, duration: 0.2 } } }} transition={{ duration: 0.35, ease }}>
                  {/* Only the tags that belong to this page */}
                  <ProjectGridCard {...p} categories={p.categories.filter(c => categories.includes(c))} i={order.indexOf(p.num) + (title === "Data" ? 3 : 2)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          </MotionConfig>

          {base.length === 0 && <p className="text-lg font-bold">{emptyText}</p>}
        </div>
      </div>
    </>
  );
}
