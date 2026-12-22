"use client";

import AboutWall from "./AboutWall";
import BuildPiece from "./BuildPiece";
import CanvasTitle from "./CanvasTitle";
import CtaButton from "./CtaButton";
import { flightMove } from "./flightMove";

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
            I was born &amp; raised in Hong Kong, went to high school in the Bay Area, and am now studying Data Science &amp; Economics at UC Berkeley. I&apos;m drawn to the overlap between how things work and how they look. I build <span style={{ color: "#2A82A8" }}>websites</span>, find patterns in <span style={{ color: "#2A82A8" }}>data</span>, shoot <span style={{ color: "#2A82A8" }}>photos</span>, and think a lot about <span style={{ color: "#2A82A8" }}>design</span>.
          </p>
          <p className="about-text text-[#181a18] leading-relaxed mt-4" style={{ maxWidth: "650px" }}>
            I like taking a messy problem, finding what the data is actually saying, and turning it into something people can use.
          </p>
          {/* Mobile: shorter version */}
          <p className="about-text md:hidden text-[#181a18] leading-relaxed mt-4" style={{ maxWidth: "650px" }}>
            Outside of class: tennis, Pokémon cards, and food. Reach out if any of that resonates!
          </p>
          <p className="hidden md:block text-[#181a18] leading-relaxed mt-4 about-text" style={{ maxWidth: "650px" }}>
            Beyond academics, I play tennis, collect Pokémon cards, and eat my way through Berkeley&apos;s restaurant scene. If you&apos;re working on something at the intersection of data, design, or social impact, or just want to grab coffee, reach out!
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
