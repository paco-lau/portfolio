"use client";

import { useState } from "react";

import grad26Banner from "../../assets/photography/grad-26-banner.jpg";
import { projects as allProjects, DATA_FILTERS, DESIGN_CATEGORIES } from "../lib/projects";
import Print from "./Print";
import { Ball, Words, Peek, useTennisBall } from "./TennisBall";
import LetsTalk from "./LetsTalk";

// The projects pinned on the Data and Design pages, pulled from the shared list so dates
// and titles stay in one place; tags limited to the page each one is pinned on.
const featured = (num: string, tags: string[]) => {
  const p = allProjects.find(p => p.num === num)!;
  return { ...p, categories: p.categories.filter(c => tags.includes(c)) };
};

// One pick per discipline. `says` is what I say when it's hovered.
const projects = [
  // Shorter than on the Data page, so it stays on one line
  { ...featured("12", DATA_FILTERS), title: "UC Berkeley SSL Auroral Image Classification", discipline: "Data", says: "Stargazing, but with Python and machine learning." },
  { ...featured("05", DESIGN_CATEGORIES), discipline: "Design", says: "For those with 247 tabs open." },
  {
    num: "photography", title: "UC Berkeley Class of '26", sub: "Spring 2026",
    banner: grad26Banner,
    categories: ["Graduation Photography"],
    hover: "View gallery",
    discipline: "Photography", says: "Watch out for the champagne!",
  },
];

export default function ProjectsCard() {
  const [hovered, setHovered] = useState<number | null>(null);
  const { ref: sectionRef, done } = useTennisBall();

  return (
    <div
      id="projects"
      ref={sectionRef}
      className="relative z-10 overflow-clip rounded-t-[48px] px-4 sm:px-8 md:px-12 lg:px-16 pt-14 pb-20"
      style={{
        backgroundColor: "#2a2c2a",
        minHeight: "100vh",
      }}
    >
      {/* Lets the mouse through to me, as I'm behind it (Peek) */}
      <div className="wins pointer-events-none *:pointer-events-auto">
      <h2
        className="font-bold text-white mb-10 w-fit whitespace-nowrap"
        style={{ fontSize: "clamp(1.25rem, 6.8vw * var(--zoom-fix), 9rem)", lineHeight: 1 }}
      >
        Some of my<br />biggest{" "}
        <span data-rally="reel" className={`relative inline-block ${done ? "" : "[clip-path:inset(-0.12em_-0.05em)]"}`}>
        {!done && <Words />}
        <span data-rally="word" className="relative inline-block text-[#7EC8E3]">
          wins
          <span
            data-rally="line"
            className="absolute left-0 bottom-0 h-[clamp(3px,0.8vw,8px)] w-full origin-left rounded-full bg-[#7EC8E3]"
          />
        </span>
        </span>
        :
      </h2>

      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {projects.map(({ num, title, sub, banner, categories, hover, discipline }, i) => (
          <div key={num} data-rally="card" onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(i)} onBlur={() => setHovered(null)}>
          <div className="card-flip">
          <Print href={num === "photography" ? "/photography/graduation" : `/work/${num}`} title={title} sub={sub} banner={banner} tags={categories} sticker={`Featured in ${discipline}`} hover={hover} i={i} />
          </div>
          </div>
        ))}
        {/* I only talk once the heading has settled: the words before "wins" are longer, and could run into the bubble */}
        <Peek lines={projects.map(p => p.says)} saying={done ? hovered : null} />
        {!done && <Ball />}
      </div>
      </div>

      {/* CTA */}
      <LetsTalk />
    </div>
  );
}
