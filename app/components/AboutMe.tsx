"use client";

import { useRef } from "react";
import AboutWall from "./AboutWall";
import BuildPiece from "./BuildPiece";
import CanvasTitle from "./CanvasTitle";
import CtaButton from "./CtaButton";
import { flightMove } from "./flightMove";

const HOP = 450; // ms

/** A word in the text that makes its character on the shelves (`data-cast` in AboutWall) do its hover hop: over and over while hovered, or twice when tapped. */
function Jump({ who, children }: { who: "cal" | "tennis" | "pokemon" | "pizza"; children: React.ReactNode }) {
  const hops = useRef<Animation>(undefined);
  const jump = (times: number) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (hops.current?.playState === "running") return hops.current.effect!.updateTiming({ iterations: times }); // still landing from last time
    // same as cast-jump in globals.css
    hops.current = document.querySelector(`[data-cast="${who}"] img`)?.animate([
      { translate: "0 0", scale: "1", easing: "ease-out" },
      { offset: 0.4, translate: "0 -16px", scale: "0.98 1.03", easing: "ease-in" },
      { offset: 0.75, translate: "0 0", scale: "1.04 0.95", easing: "ease-out" },
      { translate: "0 0", scale: "1" },
    ], { duration: HOP, iterations: times });
  };
  // Finishes the hop it's in, so it never drops out of the air
  const land = () => hops.current?.effect?.updateTiming({ iterations: Math.ceil(Number(hops.current.currentTime) / HOP) || 1 });
  const tap = (e: React.MouseEvent) => {
    if ((e.nativeEvent as PointerEvent).pointerType === "mouse") return; // it's already jumping
    document.querySelector(`[data-cast="${who}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" }); // on phones the shelves can be below the screen
    jump(2);
  };
  return (
    <button
      type="button"
      onPointerEnter={e => { if (e.pointerType === "mouse") jump(Infinity); }}
      onPointerLeave={e => { if (e.pointerType === "mouse") land(); }}
      onClick={tap}
      className="cursor-pointer underline decoration-dotted decoration-2 decoration-[#7EC8E3] underline-offset-4"
    >
      {children}
    </button>
  );
}

/** "Hi, I'm Paco" intro + wall of photos and drawings for /about. */
export default function AboutMe() {
  return (
    <>
      <CanvasTitle move={flightMove} className="about-heading font-bold text-[#181a18] mb-4" style={{ lineHeight: 1 }}>
        Hi, I&apos;m <span style={{ color: "#7EC8E3" }}>Paco</span>.
      </CanvasTitle>

      <div className="flex flex-col md:flex-row gap-8 md:gap-12 md:items-start pb-12 md:pb-16">
        <div className="flex-1 min-w-0">
          {/* Accent bar; the title's cities stand on it */}
          <BuildPiece id="about-bar" how="draw" duration={0.4} cursor={false}><div data-title-line className="about-accent-bar" style={{ width: "100%", maxWidth: "42rem", height: "3px", backgroundColor: "#181a18", borderRadius: "999px", marginTop: 0, marginBottom: "2rem" }} /></BuildPiece>
          <BuildPiece id="about-text" how="write" delay={0.4} duration={0.8} cursor={false}>
          <p className="about-text text-[#181a18] leading-relaxed" style={{ maxWidth: "650px" }}>
            I was born &amp; raised in Hong Kong, went to high school in the Bay Area, and am now studying Data Science &amp; Economics at <Jump who="cal">UC Berkeley</Jump>. I&apos;m drawn to the overlap between how things work and how they look. I build <span className="font-bold" style={{ color: "#7EC8E3" }}>websites</span>, find patterns in <span className="font-bold" style={{ color: "#7EC8E3" }}>data</span>, shoot <span className="font-bold" style={{ color: "#7EC8E3" }}>photos</span>, and think a lot about <span className="font-bold" style={{ color: "#7EC8E3" }}>design</span>.
          </p>
          <p className="about-text text-[#181a18] leading-relaxed mt-4" style={{ maxWidth: "650px" }}>
            I like taking a messy problem, finding what the data is actually saying, and turning it into something people can use.
          </p>
          {/* Mobile: shorter version */}
          <p className="about-text md:hidden text-[#181a18] leading-relaxed mt-4" style={{ maxWidth: "650px" }}>
            Outside of class: <Jump who="tennis">tennis</Jump>, <Jump who="pokemon">Pokémon cards</Jump>, and <Jump who="pizza">food</Jump>. Reach out if any of that resonates!
          </p>
          <p className="hidden md:block text-[#181a18] leading-relaxed mt-4 about-text" style={{ maxWidth: "650px" }}>
            Beyond academics, I play <Jump who="tennis">tennis</Jump>, collect <Jump who="pokemon">Pokémon cards</Jump>, and eat my way through Berkeley&apos;s <Jump who="pizza">restaurant scene</Jump>. If you&apos;re working on something at the intersection of data, design, or social impact, or just want to grab coffee, reach out!
          </p>
          </BuildPiece>
          <BuildPiece id="about-resume" how="pop" delay={0.9} duration={0.6} cursor={false} className="mt-6 w-fit">
            <CtaButton href="/RESUME-for-portfolio.pdf" newTab>View Resume</CtaButton>
          </BuildPiece>
        </div>
        <AboutWall />
      </div>
    </>
  );
}
