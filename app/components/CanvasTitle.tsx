"use client";

import { useEffect, useRef, useState } from "react";

export const INK = [24, 26, 24], LIGHT_BLUE = [126, 200, 227], DEEP_BLUE = [42, 130, 168], RED = [222, 92, 78], YELLOW = [242, 190, 69];

export const clamp = (t: number) => Math.max(0, Math.min(1, t));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const blend = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(mix(v, b[i], t)))})`;
export const ease = (t: number) => t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
/** A little too far, then back */
export const overshoot = (t: number) => t && 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;

type Spot = { x: number; y: number; w: number; h: number };

/** How a title draws itself, laid out as if it were 144px, with 0,0 at its top left corner */
export type TitleMove = {
  /** seconds */
  duration: number;
  /** room needed to the right of the title */
  right: number;
  /** pictures it draws, loaded first */
  art?: string[];
  /** Prepares the drawing, given the title's font, its baseline and where each letter ends, and returns what draws it at `t` seconds.
   *  `above` is how far up the page's top edge is; `place` finds the middle and size of something else on the page; `show` swaps in letters
   *  of the real title early: once a letter has stopped, even a swap for its twin is a visible twitch */
  plan: (title: string, at: { font: string; base: number; ends: number[]; above: number; place: (el: Element) => Spot; art: HTMLImageElement[]; show: (letters: boolean[], opacity?: number) => void }) => (g: CanvasRenderingContext2D, t: number) => void;
};

const PAD = 40, BELOW = 100; // room on the other sides

const load = (src: string) => {
  const img = new Image();
  img.src = src;
  return img.decode().then(() => img);
};

const drawn = new Set<TitleMove>(); // since the page loaded

/** A title that draws itself on a canvas on every visit, or just the first with `once`. The real h1 stays put, hidden until the drawing hands over to it. */
export default function CanvasTitle({ children, move, once = false, className, style }: { children: React.ReactNode; move: TitleMove; once?: boolean; className: string; style: React.CSSProperties }) {
  const [done, setDone] = useState(once && drawn.has(move));
  const h1 = useRef<HTMLHeadingElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (once && drawn.has(move)) return;
    let frame = 0, left = false;
    Promise.all([Promise.all((move.art ?? []).map(load)), document.fonts.ready]).then(([art]) => {
      if (left) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setDone(true);

      const heading = h1.current!, title = heading.textContent!, { fontWeight, fontFamily } = getComputedStyle(heading), box = heading.getBoundingClientRect(), u = box.height / 144;
      const c = canvas.current!, g = c.getContext("2d")!, sharp = Math.min(devicePixelRatio, 2);
      const font = `${fontWeight} 144px ${fontFamily}`;
      g.font = font;
      const m = g.measureText(title), above = Math.max(PAD, (box.top + scrollY) / u);
      const ends = [...title].map((_, i) => g.measureText(title.slice(0, i + 1)).width);
      const place = (el: Element) => {
        const r = el.getBoundingClientRect();
        return { x: (r.left + r.width / 2 - box.left) / u, y: (r.top + r.height / 2 - box.top) / u, w: r.width / u, h: r.height / u };
      };
      // An empty inline block sits on the baseline: where the browser really put it, so nothing jumps at the hand-over
      const foot = heading.appendChild(document.createElement("span"));
      foot.style.display = "inline-block";
      const base = (Math.round(foot.getBoundingClientRect().bottom) - box.top) / u;
      foot.remove();
      const show = (letters: boolean[], opacity = 1) => {
        heading.style.opacity = String(opacity);
        heading.style.clipPath = `path("M0 0${letters.map((on, i) => on ? `M${(ends[i - 1] ?? -PAD) * u} -99H${ends[i] * u}V999H${(ends[i - 1] ?? -PAD) * u}Z` : "").join("")}")`;
      };
      const draw = move.plan(title, { font, base, ends, above, place, art, show });

      const pad = Math.round(PAD * u) / u; // whole pixels, or the canvas blurs
      const wide = pad + m.width + move.right, tall = above + 144 + BELOW;
      c.width = wide * u * sharp;
      c.height = tall * u * sharp;
      c.style.width = `${c.width / sharp}px`;
      c.style.inset = `${-above * u}px auto auto ${-pad * u}px`;
      g.setTransform(u * sharp, 0, 0, u * sharp, pad * u * sharp, above * u * sharp);

      let t = 0, last = Infinity;
      const tick = (now: number) => {
        t += clamp((now - last) / 50) * 0.05; // a stall while the page loads pauses it, rather than skipping ahead
        last = now;
        if (t >= move.duration) {
          // both at once: a frame with the two on top of each other looks bolder
          heading.style.opacity = "1";
          heading.style.clipPath = "";
          c.style.display = "none";
          drawn.add(move);
          return setDone(true);
        }
        g.clearRect(-pad, -above, wide, tall);
        draw(g, t);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }).catch(() => setDone(true)); // a picture didn't load: just show the title
    return () => { left = true; cancelAnimationFrame(frame); };
  }, [move, once]);

  return (
    <div className="relative w-fit">
      <h1 ref={h1} className={`${className} ${done ? "" : "motion-safe:opacity-0"}`} style={style}>{children}</h1>
      {!done && <canvas ref={canvas} aria-hidden="true" className="absolute z-10 max-w-none pointer-events-none" />}
    </div>
  );
}
