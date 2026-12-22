"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import data from "../../assets/about/paco-data.webp";
import designer from "../../assets/about/paco-designer.webp";
import camera from "../../assets/about/paco-camera.webp";
import Opening from "./Opening";

// Letters near the mouse thin from the base weight toward PEAK (DM Sans is variable, 100-1000).
const NAME = "Paco Lau";
const BASE = 800, PEAK = 200;

const CAST = [
  { src: data, label: "Data", href: "/data" },
  { src: designer, label: "Design", href: "/design" },
  { src: camera, label: "Photography", href: "/photography" },
];

/** My name over three close-up drawings, each popping out of its own panel and linking to its page. Pinned so Recent Works slides over it.
 *  My things get sorted into it (Opening). Upright screens stack the name. */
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
        zIndex: 1, // Recent Works (z 10) slides over it
      }}
    >
      <div className="flex flex-col landscape:flex-row landscape:items-end justify-between gap-4">
        <h1
          aria-label={NAME}
          className="text-[#181a18] select-none whitespace-nowrap -ml-[0.05em] text-[min(42vw,24svh)] landscape:text-[min(12vw,21svh)]"
          style={{ fontWeight: BASE, lineHeight: 0.84, letterSpacing: "-0.06em" }}
        >
          {word("Paco ", 0)}{word("Lau", 5)}
        </h1>
        <p className="self-end landscape:mb-[0.25em] text-right font-medium text-[#181a18] text-[clamp(1rem,1.7vw,1.6rem)]" style={{ lineHeight: 1.25 }}>
          A curious data scientist with<br />a designer&apos;s eye for the little things
        </p>
      </div>

      <div className="relative flex-1 min-h-0 mt-4">
        <div className="absolute inset-0 grid grid-cols-3 gap-2 landscape:gap-7">
          {CAST.map(({ src, label, href }) => (
            <Link key={label} href={href} data-cursor={`View ${label.toLowerCase()} work`} data-cursor-eye className="hero-cell cast">
              <div className="hero-panel" />
              <div className="hero-figure">
                <Image src={src} alt="" loading="eager" sizes="36vw" className="h-full w-auto max-w-none shrink-0" />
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
