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

/** Where a hover is: how far each letter has changed and the whole word has (0-1), the cursor (it lags a little), whether it's on the title and how much it counts (0-1), and the time */
export type Hover = { letters: number[]; word: number; x: number; y: number; over: boolean; near: number; t: number; dt: number };

/** What a title does while hovered, spreading out from the cursor */
export type HoverMove = {
  /** I join in, once per hover */
  cheer: (section: Element) => void;
  /** Returns what draws it; `letter` draws one letter as it is */
  plan: (at: { font: string; base: number; ends: number[]; place: (el: Element) => Spot; g: CanvasRenderingContext2D; letter: (i: number) => void; title: string }) => (s: Hover) => void;
};

const PAD = 40, BELOW = 100; // room on the other sides

const load = (src: string) => {
  const img = new Image();
  img.src = src;
  return img.decode().then(() => img);
};

/** Lays a canvas over a title, `right` past its end (or to the page's edge). Everything is measured as if the title were 144px, with 0,0 at its top left corner; `u` is its real size */
function lay(heading: HTMLElement, c: HTMLCanvasElement, right?: number) {
  const title = heading.textContent!, { fontWeight, fontFamily } = getComputedStyle(heading), box = heading.getBoundingClientRect(), u = box.height / 144;
  const g = c.getContext("2d")!, sharp = Math.min(devicePixelRatio, 2), font = `${fontWeight} 144px ${fontFamily}`;
  g.font = font;
  const width = g.measureText(title).width, above = Math.max(PAD, (box.top + scrollY) / u);
  const ends = [...title].map((_, i) => g.measureText(title.slice(0, i + 1)).width);
  const place = (el: Element) => {
    const r = el.getBoundingClientRect();
    return { x: (r.left + r.width / 2 - box.left) / u, y: (r.top + r.height / 2 - box.top) / u, w: r.width / u, h: r.height / u };
  };
  const camera = document.querySelector("[data-camera]"), below = Math.max(BELOW, camera ? place(camera).y + 170 - 144 : 0); // room for Photography's flash, which is under the title on phones
  // An empty inline block sits on the baseline: where the browser really put it, so nothing jumps at the hand-over
  const foot = heading.appendChild(document.createElement("span"));
  foot.style.display = "inline-block";
  const base = (Math.round(foot.getBoundingClientRect().bottom) - box.top) / u;
  foot.remove();

  const pad = Math.round(PAD * u) / u; // whole pixels, or the canvas blurs
  const wide = pad + (right === undefined ? (document.documentElement.clientWidth - box.left) / u : width + right), tall = above + 144 + below;
  c.width = wide * u * sharp;
  c.height = tall * u * sharp;
  c.style.width = `${c.width / sharp}px`;
  c.style.inset = `${-above * u}px auto auto ${-pad * u}px`;
  g.setTransform(u * sharp, 0, 0, u * sharp, pad * u * sharp, above * u * sharp);
  return { title, g, u, font, base, ends, above, place, clear: () => g.clearRect(-pad, -above, wide, tall) };
}

const drawn = new Set<TitleMove>(); // since the page loaded

/** A title that draws itself on a canvas on every visit, or just the first with `once`. The real h1 stays put, hidden until the drawing hands over to it. */
export default function CanvasTitle({ children, move, hover, once = false, className, style }: { children: React.ReactNode; move: TitleMove; hover?: HoverMove; once?: boolean; className: string; style: React.CSSProperties }) {
  const [done, setDone] = useState(once && drawn.has(move));
  const h1 = useRef<HTMLHeadingElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (once && drawn.has(move)) return;
    let frame = 0, left = false;
    Promise.all([Promise.all((move.art ?? []).map(load)), document.fonts.ready]).then(([art]) => {
      if (left) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setDone(true);

      const heading = h1.current!, c = canvas.current!;
      const { title, u, ends, clear, ...at } = lay(heading, c, move.right), { g } = at;
      const show = (letters: boolean[], opacity = 1) => {
        heading.style.opacity = String(opacity);
        heading.style.clipPath = `path("M0 0${letters.map((on, i) => on ? `M${(ends[i - 1] ?? -PAD) * u} -99H${ends[i] * u}V999H${(ends[i - 1] ?? -PAD) * u}Z` : "").join("")}")`;
      };
      const draw = move.plan(title, { ...at, ends, art, show });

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
        clear();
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
      {done && hover && <TitleHover title={h1} move={hover} />}
    </div>
  );
}

/** Plays a move over a title while it's hovered, or for a moment when it's tapped */
export function TitleHover({ title, move }: { title: React.RefObject<HTMLHeadingElement | null>; move: HoverMove }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const heading = title.current!, c = canvas.current!, stop = new AbortController();
    let frame = 0, tap = 0, mouse = { x: 0, y: 0 }, over = false, since = 0;
    let hide: ((on: boolean) => void) | undefined;

    const start = () => {
      const { title: text, u, ends, clear, ...at } = lay(heading, c), { g, font, base } = at;
      const letter = (i: number) => { g.font = font; g.fillStyle = `rgb(${INK})`; g.fillText(text[i], ends[i] - g.measureText(text[i]).width, base); };
      const draw = move.plan({ ...at, ends, letter, title: text });
      const s: Hover = { letters: ends.map(() => 0), word: 0, x: 0, y: 0, over, near: 0, t: 0, dt: 0 };
      const swap = hide = (on: boolean) => {
        heading.style.opacity = on ? "0" : "";
        c.style.display = on ? "" : "none";
      };

      let last = 0;
      const tick = (now: number) => {
        const dt = s.dt = last ? Math.min(0.05, (now - last) / 1000) : 0, box = heading.getBoundingClientRect(), x = (mouse.x - box.left) / u, y = (mouse.y - box.top) / u;
        const follow = last && over ? 1 - Math.exp(-dt * 16) : last ? 0 : 1;
        last = now;
        since += dt;
        s.t += dt;
        s.x = mix(s.x, x, follow);
        s.y = mix(s.y, y, follow);
        s.over = over;
        s.near = clamp(s.near + (over ? dt : -dt) / 0.35);
        s.word = clamp(s.word + (over ? dt : -dt) / 0.45);
        s.letters = s.letters.map((v, i) => since < Math.abs(mix(ends[i - 1] ?? 0, ends[i], 0.5) - s.x) / 1400 ? v : clamp(v + (over ? dt / 0.38 : -dt / 0.42)));
        clear();
        draw(s);
        if (!over && !s.word && s.letters.every(v => !v)) {
          swap(false);
          c.width = 0; // frees its memory
          frame = 0;
        } else {
          swap(true);
          frame = requestAnimationFrame(tick);
        }
      };
      tick(performance.now());
    };

    const enter = (e: PointerEvent | MouseEvent) => {
      mouse = { x: e.clientX, y: e.clientY };
      if (over) return;
      over = true;
      since = 0;
      move.cheer(heading.closest("section, main")!);
      if (!frame) start();
    };
    const leave = () => { over = false; since = 0; };
    const on = (type: string, act: (e: PointerEvent) => void) => heading.addEventListener(type, act as EventListener, { signal: stop.signal });
    on("pointermove", e => { if (e.pointerType !== "touch") enter(e); });
    on("pointerleave", e => { if (e.pointerType !== "touch") leave(); });
    on("click", e => {
      if (e.pointerType !== "touch") return;
      enter(e);
      clearTimeout(tap);
      tap = window.setTimeout(leave, 1600);
    });
    return () => { stop.abort(); cancelAnimationFrame(frame); clearTimeout(tap); hide?.(false); };
  }, [title, move]);

  return <canvas ref={canvas} aria-hidden="true" className="absolute z-10 max-w-none pointer-events-none" style={{ display: "none" }} />;
}
