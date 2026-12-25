"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import cloud1 from "../../assets/flight/cloud-1.webp";
import cloud2 from "../../assets/flight/cloud-2.webp";
import cloud3 from "../../assets/flight/cloud-3.webp";
import cloudTop from "../../assets/flight/cloud-top.webp";
import frame from "../../assets/flight/window.webp";
import plane from "../../assets/footer/paper-plane.webp";
import { clamp, ease, mix } from "./CanvasTitle";

const FLY = 0.7; // how long it takes to get through the window, in screens scrolled
const DRAWN = [cloud1, cloud2, cloud3];
// Each cloud: its middle (% of the screen from the center) and size. Bigger ones are closer, so they rush by faster
const CLOUDS = [[-4, -18, 0.5], [15, -1, 0.62], [-8, 10, 0.8], [20, 19, 0.75], [-29, -24, 0.8], [34, -28, 0.9], [-38, 17, 1.1], [41, 6, 1.1]];

const THERE = 1.4, THROUGH = 2.6; // seconds the button's flight takes to reach the window, and from there to land
/** A smooth way from `a` to `b` over `time` seconds, leaving and arriving at the given speeds (px a second), at `t` 0-1 */
export const glide = (a: number, b: number, leave: number, arrive: number, time: number, t: number) => mix(a, b, t * t * (3 - 2 * t)) + time * (leave * t * (1 - t) ** 2 - arrive * t * t * (1 - t));

/** For the button to Off the clock: the paper plane pulls the dark section up (PaperPull), then it scrolls to the window, slows down to fly through it without stopping, and lands there. Scrolling, touching or typing takes over */
export function flyThrough(e: { preventDefault: () => void }) {
  if (!document.querySelector<HTMLElement>(".flight")!.offsetHeight) return; // reduced motion: there's no window, so it's a plain jump
  e.preventDefault();
  document.querySelector("[data-pull]")!.dispatchEvent(new CustomEvent("pull", { detail: fly }));
}

/** `leave`: how fast it's already going */
function fly(leave: number) {
  const flight = document.querySelector<HTMLElement>(".flight")!, end = document.querySelector<HTMLElement>(".flight-end")!;
  const from = scrollY, began = performance.now(), stop = new AbortController();
  const step = (now: number) => {
    if (stop.signal.aborted) return;
    const at = Math.max(0, now - began) / 1000, window = scrollY + flight.getBoundingClientRect().top;
    const landing = scrollY + end.getBoundingClientRect().top - parseFloat(getComputedStyle(end).scrollMarginTop);
    const speed = 1.2 * (landing - window) / THROUGH; // at the window
    scrollTo({ top: at < THERE ? glide(from, window, leave, speed, THERE, at / THERE) : glide(window, landing, speed, 0, THROUGH, clamp((at - THERE) / THROUGH)), behavior: "instant" });
    if (at < THERE + THROUGH && flight.isConnected) requestAnimationFrame(step); else stop.abort();
  };
  for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) addEventListener(type, () => stop.abort(), { signal: stop.signal, passive: true });
  requestAnimationFrame(step);
}

/** Between my skills and Off the clock: a plane window comes up, and scrolling flies through it into the sky, until the clouds at the top of Off the clock (CloudTop) roll in over it.
 *  The wall around the window is the page's own color, and grows with it. Its height is in globals.css (`.flight`) */
export default function PlaneWindow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current!, find = (name: string) => [...box.querySelectorAll<HTMLElement>(`[data-flight="${name}"]`)];
    const [win] = find("window"), [paper] = find("plane"), clouds = find("cloud");
    const update = () => {
      const { top, bottom, width } = box.getBoundingClientRect(), height = innerHeight;
      if (top > height || bottom < 0) return;
      const flown = -top / height, through = clamp(flown / FLY), unit = win.offsetWidth / frame.width;
      const far = 1.15 * Math.hypot(width / 2 / (400 * unit), height / 2 / (520 * unit)); // big enough for the glass (800 by 1040 in the drawing) to reach past the corners of the screen
      win.style.transform = `scale(${far ** ease(through)})`;
      win.style.visibility = through === 1 ? "hidden" : "";

      const deep = ease(clamp(flown / (FLY + 0.7)));
      CLOUDS.forEach(([x, y, size], i) => {
        const spread = 1 + deep * (1.1 + size * 1.5);
        clouds[i].style.transform = `translate(${x * spread * width / 100}px, ${y * spread * height / 100}px) scale(${size * mix(1, 1.7, deep)})`;
      });
      const along = clamp((flown + 0.45) / (FLY + 0.85)); // it's already crossing as the window comes up
      paper.style.transform = `translate(${mix(-0.2, 0.65, along ** 2) * width}px, ${(0.02 - 0.24 * along) * height + Math.sin(along * 9) * 10}px) rotate(-8deg) scale(${mix(0.6, 1.5, along)})`;
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);

  const middle = "absolute inset-0 m-auto";
  return (
    <div ref={ref} aria-hidden="true" className="flight">
      <div className="sticky top-0 h-svh overflow-clip bg-[#7EC8E3]">
        {CLOUDS.map((_, i) => <Image key={i} data-flight="cloud" src={DRAWN[i % 3]} alt="" unoptimized className={`${middle} h-auto w-[clamp(210px,33vw,560px)]`} />)}
        <Image data-flight="plane" src={plane} alt="" sizes="180px" className={`${middle} h-auto w-[clamp(72px,9vw,130px)]`} />
        <div data-flight="window" className={`${middle} aspect-[1050/1293] h-[min(72svh,100vw)]`}>
          {/* The wall, whose hole is hidden under the frame */}
          <svg viewBox="-525 -646 1050 1293" className="absolute inset-0 size-full overflow-visible"><path fill="#2a2c2a" fillRule="evenodd" d="M-9000-9000H9000V9000H-9000ZM-61-569H61A388 388 0 0 1 449-181V181A388 388 0 0 1 61 569H-61A388 388 0 0 1-449 181V-181A388 388 0 0 1-61-569Z" /></svg>
          <Image src={frame} alt="" unoptimized className="relative size-full" />
        </div>
      </div>
    </div>
  );
}

/** The clouds along the top of Off the clock. They're the page's own cream, so there's no seam */
export const CloudTop = () => <Image src={cloudTop} alt="" unoptimized className="pointer-events-none absolute bottom-[calc(100%-1px)] left-1/2 h-auto w-[max(100%,1300px)] max-w-none -translate-x-1/2 motion-reduce:hidden" />;
