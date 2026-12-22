"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import data from "../../assets/about/paco-data.webp";
import designer from "../../assets/about/paco-designer.webp";
import camera from "../../assets/about/paco-camera.webp";
import BuildPiece from "./BuildPiece";

// Letters near the mouse thin from the base weight toward PEAK (DM Sans is variable, 100-1000).
const NAME = "Paco Lau";
const BASE = 800, PEAK = 200;

const CAST = [
  { src: data, label: "Data", href: "/data" },
  { src: designer, label: "Design", href: "/design" },
  { src: camera, label: "Photography", href: "/photography" },
];
const row = "h-full grid grid-cols-3 gap-2 landscape:gap-7";
const fill = "h-full [&>.piece-content]:h-full"; // lets a BuildPiece fill its box

/** My name over three close-up drawings, each popping out of its own panel and linking to its page. Pinned so Recent Works slides over it.
 *  Two cursors build it: one types the name, one pulls up the panels with the drawings in them. Upright screens stack the name. */
export default function HeroSection() {
  const letters = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let centers: number[][] = [];
    const weight = NAME.split("").map(() => BASE), target = [...weight];
    let mouse: number[] | null = null, frame = 0;
    // Measured at rest; the hero is pinned, so viewport positions hold while scrolling
    const measure = () => {
      centers = letters.current.map(el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    };
    const tick = () => {
      const reach = window.innerWidth * 0.2;
      let moving = false;
      weight.forEach((w, k) => {
        const d = mouse && centers[k] ? Math.hypot(mouse[0] - centers[k][0], mouse[1] - centers[k][1]) : Infinity;
        target[k] = BASE + (PEAK - BASE) * Math.max(0, 1 - d / reach) ** 2;
        weight[k] += (target[k] - w) * 0.15;
        if (Math.abs(target[k] - weight[k]) > 0.5) moving = true;
        letters.current[k].style.fontWeight = String(Math.round(weight[k]));
      });
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!frame) frame = requestAnimationFrame(tick); };
    // Only while the pointer is over the hero itself, not the projects panel sliding up over it
    const onMove = (e: PointerEvent) => {
      mouse = window.scrollY < window.innerHeight && !(e.target as Element).closest("#projects") ? [e.clientX, e.clientY] : null;
      kick();
    };
    const onLeave = () => { mouse = null; kick(); };
    document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const word = (text: string, from: number) => (
    <span className="block landscape:inline">
      {text.split("").map((c, k) => <span key={k} ref={el => { if (el) letters.current[from + k] = el; }}>{c}</span>)}
    </span>
  );

  return (
    <section
      className="h-svh sticky top-0 overflow-hidden flex flex-col px-4 sm:px-8 md:px-12 lg:px-16 pt-24"
      style={{
        backgroundColor: "#F5F0E8",
        backgroundImage: "radial-gradient(circle, rgba(24,26,24,0.18) 1.5px, transparent 1.5px)",
        backgroundSize: "36px 36px",
        zIndex: 1, // Recent Works (z 10) slides over it
      }}
    >
      <div className="flex flex-col landscape:flex-row landscape:items-end justify-between gap-4">
      <BuildPiece id="hero-name" how="type" className="w-fit">
        <h1
          aria-label={NAME}
          className="text-[#181a18] select-none whitespace-nowrap -ml-[0.05em] text-[min(42vw,24svh)] landscape:text-[min(12vw,21svh)]"
          style={{ fontWeight: BASE, lineHeight: 0.84, letterSpacing: "-0.06em" }}
        >
          {word("Paco ", 0)}{word("Lau", 5)}
        </h1>
      </BuildPiece>
      <BuildPiece id="hero-intro" how="write" delay={0.9} duration={0.6} cursor={false} className="self-end">
        <p className="landscape:mb-[0.25em] text-right font-medium text-[#181a18] text-[clamp(1rem,1.7vw,1.6rem)]" style={{ lineHeight: 1.25 }}>
          A curious data scientist with<br />a designer&apos;s eye for the little things
        </p>
      </BuildPiece>
      </div>

      <div className="relative flex-1 min-h-0 mt-4">
        <div className="absolute inset-0">
          <BuildPiece id="hero-cast" how="hop" delay={0.3} duration={1.5} className={fill}>
            <div className={row}>
              {CAST.map(({ src, label, href }) => (
                <Link key={label} href={href} className="hero-cell cast">
                  <div className="hero-panel" />
                  <div className="hero-figure">
                    <Image src={src} alt="" loading="eager" sizes="36vw" className="h-full w-auto max-w-none shrink-0" />
                  </div>
                  <span className="hero-label">{label}</span>
                </Link>
              ))}
            </div>
          </BuildPiece>
        </div>
      </div>
    </section>
  );
}
