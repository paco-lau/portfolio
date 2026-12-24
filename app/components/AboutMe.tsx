"use client";

import AboutWall from "./AboutWall";
import BuildPiece from "./BuildPiece";
import CanvasTitle from "./CanvasTitle";
import { hop } from "./CastHops";
import CtaButton from "./CtaButton";
import { flyThrough } from "./PlaneWindow";
import { flightMove } from "./flightMove";

/** A word in the text that makes its character on the shelves (`data-cast` in AboutWall) hop: over and over while hovered, or twice when tapped. Without `who`, it's all of them, and the word looks like plain text. */
function Jump({ who, children }: { who?: "cal" | "tennis" | "pokemon" | "pizza"; children: React.ReactNode }) {
  const Tag = who ? "button" : "span";
  const casts = () => [...document.querySelectorAll(who ? `[data-cast="${who}"]` : "[data-cast]")];
  const jump = (times?: number) => casts().forEach((cast, i) => hop(cast, times, [0, 225, 110, 340][i])); // scattered when it's everyone
  const tap = (e: React.MouseEvent) => {
    if ((e.nativeEvent as PointerEvent).pointerType === "mouse") return; // it's already jumping
    casts()[0]?.scrollIntoView({ block: "nearest", behavior: "smooth" }); // on phones the shelves can be below the screen
    jump(2);
  };
  return (
    <Tag
      type={who && "button"}
      onPointerEnter={e => { if (e.pointerType === "mouse") jump(Infinity); }}
      onPointerLeave={e => { if (e.pointerType === "mouse") jump(); }}
      onClick={tap}
      className={who && "cursor-pointer underline decoration-dotted decoration-2 decoration-[#7EC8E3] underline-offset-4"}
    >
      {children}
    </Tag>
  );
}

/** "Hi, I'm Paco" intro + wall of photos and drawings for /about. */
export default function AboutMe() {
  return (
    <>
      <CanvasTitle move={flightMove} once className="about-heading font-bold text-[#181a18] mb-4" style={{ lineHeight: 1 }}>
        Hi, I&apos;m <span style={{ color: "#7EC8E3" }}><Jump>Paco</Jump></span>.
      </CanvasTitle>

      <div className="flex flex-col md:flex-row gap-8 md:gap-12 md:items-start pb-12 md:pb-16">
        <div className="flex-1 min-w-0">
          {/* Accent bar; the title's cities stand on it */}
          <BuildPiece id="about-bar" how="draw" duration={0.4} cursor={false}><div data-title-line className="about-accent-bar" style={{ width: "100%", maxWidth: "42rem", height: "3px", backgroundColor: "#181a18", borderRadius: "999px", marginTop: 0, marginBottom: "2rem" }} /></BuildPiece>
          <BuildPiece id="about-text" how="write" delay={0.4} duration={0.8} cursor={false}>
          <p className="about-text text-[#181a18] leading-relaxed" style={{ maxWidth: "650px" }}>
            I was born &amp; raised in Hong Kong, went to high school in the Bay Area, and am now studying Data Science &amp; Economics at <Jump who="cal">UC Berkeley</Jump>. I&apos;m drawn to the overlap between how things work and how they look. I build <span className="font-bold" style={{ color: "#45A5CB" }}>websites</span>, find patterns in <span className="font-bold" style={{ color: "#45A5CB" }}>data</span>, shoot <span className="font-bold" style={{ color: "#45A5CB" }}>photos</span>, and think a lot about <span className="font-bold" style={{ color: "#45A5CB" }}>design</span>.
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
            <div className="flex flex-wrap gap-3">
              <CtaButton href="/RESUME-for-portfolio.pdf" newTab><span><span className="max-[359px]:hidden">View </span>Résumé</span></CtaButton>
              <CtaButton href="#off-the-clock" secondary onNavigate={flyThrough}><span className="sm:hidden">Off the clock</span><span className="max-sm:hidden">See me off the clock</span></CtaButton>
            </div>
          </BuildPiece>
        </div>
        <AboutWall />
      </div>
    </>
  );
}
