"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import data from "../../assets/about/paco-data.webp";
import designer from "../../assets/about/paco-designer.webp";
import camera from "../../assets/about/paco-camera.webp";
import ball from "../../assets/hero/ball.webp";
import card from "../../assets/hero/card.webp";
import photo from "../../assets/hero/photo.webp";
import pennant from "../../assets/hero/pennant.webp";
import pizza from "../../assets/footer/pizza.webp";
import record from "../../assets/hero/record.webp";
import swatches from "../../assets/hero/swatches.webp";
import Opening from "./Opening";

// Each word's letters, the thing behind each one (the opening and the footer use them too), and in em: its middle, the line it comes up from (or `down` from) and its width
type Letter = [letter: string, thing?: StaticImageData, x?: number, y?: number, width?: number, down?: boolean];
const NAME: Letter[][] = [
  [["P", record, 0.34, 0.47, 0.27, true], ["a", pizza, 0.27, 0.295, 0.33], ["c", pennant, 0.36, 0.742, 0.33], ["o", ball, 0.305, 0.655, 0.25], [" "]],
  [["L", swatches, 0.37, 0.67, 0.34], ["a", photo, 0.27, 0.35, 0.29], ["u", card, 0.28, 0.63, 0.24]],
];

// The panels line up by my head: its middle in the panel's middle, eyes level. `size` and `nudge`: the photographer's hair is drawn narrower and its head sits left in the picture. The empty strip under its shoes makes up for both, so all our feet are level
const CAST = [
  { src: data, label: "Data", href: "/data" },
  { src: designer, label: "Design", href: "/design" },
  { src: camera, label: "Photography", href: "/photography", size: 1.07, nudge: { marginLeft: "calc(var(--h) * 0.014)", marginBottom: "calc(var(--h) * -0.054)" } },
];

/** My name over three close-up drawings, each popping out of its own panel and linking to its page. Pinned: it lifts off Recent Works (CharacterCards), or on small screens Recent Works slides over it.
 *  My things get sorted into it (Opening), and pop out from behind the letters of my name, which wobble as if redrawn, when the mouse is on them. Upright screens stack the name. */
export default function HeroSection() {
  const timers = useRef(new Map<Element, number>());
  const pop = (e: React.PointerEvent) => { if (e.pointerType === "mouse") { clearTimeout(timers.current.get(e.currentTarget)); e.currentTarget.classList.add("peeking"); } };
  const duck = ({ currentTarget: letter }: React.PointerEvent) => { timers.current.set(letter, window.setTimeout(() => letter.classList.remove("peeking"), 700)); };

  return (
    <section
      className="h-[var(--phone-svh,100svh)] sticky top-0 z-[1] overflow-hidden bg-[#F5F0E8] flex flex-col px-4 sm:px-8 md:px-12 lg:px-16 pt-24 max-lg:portrait:pb-7"
    > {/* pb: lifts the labels clear of a phone's curved corners; the panels still reach the bottom (.hero-panel) */}
      <div className="hero-sheet" />
      <div className="hero-top flex flex-col landscape:flex-row landscape:items-end justify-between gap-4">
        <h1
          aria-label="Paco Lau"
          className="isolate text-[#181a18] select-none whitespace-nowrap -ml-[0.05em] text-[min(42vw*var(--zoom-fix),var(--phone-svh,100svh)*0.24*var(--zoom-fix))] landscape:text-[min(12vw*var(--zoom-fix),var(--phone-svh,100svh)*0.21*var(--zoom-fix))]"
          style={{ fontWeight: 800, lineHeight: 0.84, letterSpacing: "-0.06em" }}
        >
          {NAME.map((word, i) => (
            <span key={i} className="block landscape:inline">
              {word.map(([letter, thing, x, y, width, down], k) => (
                <span key={k} className={thing && "name-letter"} {...(thing && { onPointerEnter: pop, onPointerLeave: duck })}>
                  {thing && <i className={down ? "down" : ""} style={{ left: `${x}em`, width: `${width}em`, ...(down ? { top: `${y}em`, height: "0.5em" } : { top: "-0.5em", height: `${y! + 0.5}em` }) }}><Image src={thing} alt="" unoptimized loading="eager" /></i>}
                  {thing ? <b>{letter}</b> : letter}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className="self-end landscape:mb-[0.25em] text-right font-medium text-[#181a18] text-[clamp(1rem,1.7vw*var(--zoom-fix),1.6rem)]" style={{ lineHeight: 1.25 }}>
          A curious data scientist with<br />a designer&apos;s eye for the little things
        </p>
      </div>

      <div className="relative flex-1 min-h-0 mt-4">
        <div className="absolute inset-0 grid grid-cols-3 gap-2 landscape:gap-7">
          {CAST.map(({ src, label, href, size = 1, nudge }) => (
            <Link key={label} href={href} data-cursor={`View ${label.toLowerCase()} work`} data-cursor-eye className="hero-cell cast">
              <div className="hero-panel" />
              <div className="hero-figure">
                <Image src={src} alt="" loading="eager" sizes="36vw" className="w-auto max-w-none shrink-0" style={{ height: `${src.height / 15 * size}%` /* I'm 1500px tall in every file; the beret is extra */, ...nudge }} />
              </div>
              <span className="hero-label">{label}</span>
            </Link>
          ))}
        </div>
      </div>
      <Opening />
    </section>
  );
}
