"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import plane from "../../assets/about/paper-plane.webp";
import { clamp, ease, mix } from "./CanvasTitle";
import { glide } from "./PlaneWindow";

const PULL = 1.1; // seconds it takes when the button to Off the clock plays it
const TIPS = [[-0.435, -0.305], [-0.25, 0.28]]; // the plane's wingtips in its drawing, from the middle, in plane widths

/** A string from `a` to `b` as a marker would draw it: a little wobbly, and thicker in places */
const marker = (a: number[], b: number[], loose: number, thick: number, seed: number) => {
  const middle = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + loose], long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const across = [(a[1] - b[1]) / long, (b[0] - a[0]) / long];
  const side = (way: number) => Array.from({ length: 41 }, (_, i) => {
    const u = i / 40, off = thick * (0.6 * Math.sin(u * 19 + seed) * Math.sin(Math.PI * u) + way * (0.5 + 0.14 * Math.sin(u * 31 + seed + way)));
    return [0, 1].map(k => ((1 - u) ** 2 * a[k] + 2 * u * (1 - u) * middle[k] + u * u * b[k] + across[k] * off).toFixed(1)).join(" ");
  });
  return `M${[...side(1), ...side(-1).reverse()].join("L")}Z`;
};

/** Around the intro (`children`) on About: scrolling on from its end, a paper plane comes up from behind the dark section and pulls it up over it by two strings, as far as they scroll. The button to Off the clock plays it by itself.
 *  The intro stays put with CSS, and the plane and strings hang on the dark section's top edge, so the scroll carries them: moving them up from here stuttered. The dark section after this needs `motion-safe:-mt-[100svh]`, to cover the room at the end */
export default function PaperPull({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = ref.current!, [intro, shade, edge] = box.children as unknown as HTMLElement[], paper = edge.querySelector("img")!, strings = edge.querySelector("path")!;
    let frame = 0;

    /** How far down the dark section's top edge is on the screen, and how far that is when it starts to cover the intro */
    const measure = () => ({ left: intro.offsetHeight - scrollY, room: Math.min(intro.offsetHeight, innerHeight) });
    const draw = () => {
      const { left, room } = measure(), t = clamp(1 - left / room), seen = t > 0 && t < 1 ? "visible" : "hidden";
      shade.style.opacity = `${0.35 * t}`;
      shade.style.visibility = edge.style.visibility = seen;
      if (seen === "hidden") return;
      const wide = edge.offsetWidth, size = paper.offsetWidth;
      // It comes up from behind the section with a small wiggle
      const x = wide / 2 + size * 0.045 * Math.sin(t * 16), y = size * mix(0.6, -0.95, ease(clamp(t / 0.5 + 0.2)));
      const turn = -86 + 5 * Math.cos(t * 16), angle = turn * Math.PI / 180;
      paper.style.transform = `translate(${x - size / 2}px, ${y - paper.offsetHeight / 2}px) rotate(${turn}deg)`;
      // Each string is tied to a wingtip and a corner of the section, and hangs loose until the plane has pulled it tight
      const loose = size * 0.45 * (1 - ease(clamp(t / 0.6)));
      strings.setAttribute("d", TIPS.map(([along, across], i) => marker(
        [x + size * (along * Math.cos(angle) - across * Math.sin(angle)), y + size * (along * Math.sin(angle) + across * Math.cos(angle))],
        [wide * (i ? 0.92 : 0.08), 8], loose, size * 0.03, i * 2)).join(""));
    };
    const release = () => { cancelAnimationFrame(frame); frame = 0; document.documentElement.removeAttribute("data-held"); };
    /** From flyThrough. `then` carries on from there without stopping, at the speed it's given */
    const pull = (e: Event) => {
      const then = (e as CustomEvent<(speed: number) => void>).detail, { left, room } = measure();
      if (frame) return;
      if (left < room * 0.15) return then(0);
      const from = scrollY, time = PULL * clamp(Math.max(0.6, left / room)), began = performance.now(), arrive = innerHeight;
      const step = (now: number) => {
        const t = clamp((now - began) / 1000 / time);
        scrollTo({ top: t < 1 ? glide(from, from + left, 0, arrive, time, t) : from + left, behavior: "instant" });
        if (t < 1) frame = requestAnimationFrame(step); else { release(); then(arrive); }
      };
      document.documentElement.setAttribute("data-held", "");
      frame = requestAnimationFrame(step);
    };
    const sized = new ResizeObserver(() => { intro.style.setProperty("--tall", `${intro.offsetHeight}px`); draw(); });
    sized.observe(intro);
    const stop = new AbortController(), listen = { passive: true, signal: stop.signal };
    addEventListener("scroll", draw, listen);
    addEventListener("resize", draw, listen);
    box.addEventListener("pull", pull, listen);
    return () => { stop.abort(); sized.disconnect(); release(); };
  }, []);

  return (
    <div ref={ref} data-pull>
      <div className="motion-safe:sticky top-[min(0px,100svh-var(--tall,100svh))]">{children}</div>
      <div aria-hidden="true" className="invisible fixed inset-0 bg-black opacity-0 pointer-events-none" />
      <div aria-hidden="true" className="invisible relative h-svh motion-reduce:hidden pointer-events-none">
        <svg className="absolute inset-0 size-full overflow-visible"><path fill="#3a4157" stroke="#3a4157" strokeWidth="1.5" strokeLinejoin="round" /></svg>
        <Image src={plane} alt="" loading="eager" sizes="230px" className="absolute left-0 top-0 h-auto w-[clamp(120px,18vw,230px)] max-w-none" />
      </div>
    </div>
  );
}
