"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import ball from "../../assets/hero/ball.webp";
import camera from "../../assets/hero/camera.webp";
import card from "../../assets/hero/card.webp";
import chart from "../../assets/hero/chart.webp";
import flag from "../../assets/hero/flag.webp";
import glass from "../../assets/hero/glass.webp";
import pencil from "../../assets/hero/pencil.webp";
import pennant from "../../assets/hero/pennant.webp";
import photo from "../../assets/hero/photo.webp";
import pizza from "../../assets/hero/pizza.webp";
import record from "../../assets/hero/record.webp";
import swatches from "../../assets/hero/swatches.webp";
import { clamp, ease, mix } from "./CanvasTitle";

// [drawing, height, when it falls, where it lands as % of the screen and its tilt, which panel it's for, its place around the middle of that group and tilt there]
const THINGS: [StaticImageData, number, number, number, number, number, number, number, number, number][] = [
  [chart, 170, 0.05, 78, 37, -14, 0, -88, -92, -4], [pennant, 190, 0.22, 17, 77, 16, 0, 92, -88, 6], [ball, 130, 0.3, 42, 28, 0, 0, -84, 92, 0], [glass, 180, 0.12, 62, 81, -20, 0, 88, 96, 8],
  [pencil, 200, 0, 28, 40, 30, 1, -88, -90, 0], [swatches, 180, 0.34, 85, 71, 24, 1, 92, -86, -4], [record, 170, 0.18, 11, 44, 0, 1, -88, 94, 0], [card, 185, 0.27, 51, 52, -22, 1, 90, 96, 6],
  [camera, 165, 0.38, 36, 73, 12, 2, -90, -88, -5], [photo, 185, 0.08, 70, 55, 18, 2, 92, -84, 5], [flag, 190, 0.2, 87, 42, -10, 2, -90, 96, -4], [pizza, 185, 0.42, 23, 58, -26, 2, 92, 98, 10],
];
const DURATION = 2.75; // seconds
const NAVBAR = 2.2; // when the navbar starts to drop in, as my name lands

/** How far through `from`-`to` (seconds) it is at `t`, 0-1 */
const part = (t: number, from: number, to: number) => clamp((t - from) / (to - from));
/** Past the end by a bit, then back */
const back = (t: number, by: number) => t && 1 + (by + 1) * (t - 1) ** 3 + by * (t - 1) ** 2;
const bounce = (t: number) => {
  const [from, up] = t < 0.364 ? [0, 0] : t < 0.727 ? [0.5455, 0.75] : t < 0.909 ? [0.8182, 0.9375] : [0.9545, 0.9844];
  return 7.5625 * (t - from) ** 2 + up;
};

/** Measures the finished hero and returns what draws the opening over it at `t` seconds */
function plan(hero: HTMLElement, find: (query: string) => HTMLElement[]) {
  const { width, height } = hero.getBoundingClientRect();
  const letters = find("h1 span span"), [tagline] = find("p"), figures = find(".hero-figure"), labels = find(".hero-label"), things = find(".opening img");
  const drop = figures.map(el => height - el.firstElementChild!.getBoundingClientRect().top); // the drawing, not its box: the beret sticks out above it
  const panels = find(".hero-panel").map(el => {
    const { left, top, width: w, height: h } = el.getBoundingClientRect(), y = (height - top) * 0.41;
    return { el, w, h, y, left, top, round: parseFloat(getComputedStyle(el).borderTopLeftRadius), r: Math.min(w * 0.46, y * 0.92) }; // r: a circle that still fits when it grows 5% too far
  });
  const messy = Math.max(0.45, Math.min(width / 1440, height / 900)); // the size of things in the mess, against the numbers above
  things.forEach((el, i) => { el.style.height = `${THINGS[i][1] * messy}px`; });

  return (t: number) => {
    things.forEach((el, i) => {
      const [, , wait, x, y, tilt, group, dx, dy, tilt2] = THINGS[i], p = panels[group], small = p.r / 200;
      const fall = part(t, wait, wait + 0.62), sort = back(part(t, 1.12 + wait * 0.35, 1.6 + wait * 0.35), 1.1), away = ease(part(t, 1.9 + group * 0.07, 2.12 + group * 0.07));
      const cx = p.left + p.w / 2, cy = p.top + p.y;
      const px = mix(mix(width * x / 100, cx + dx * small, sort), cx, away), py = mix(mix(mix(-160 * messy, height * y / 100, bounce(fall)), cy + dy * small, sort), cy, away);
      el.style.transform = `translate(${px}px, ${py}px) translate(-50%, -50%) rotate(${mix(tilt + (1 - fall) ** 3 * (i % 2 ? 140 : -140), tilt2, sort)}deg) scale(${mix(1, small / messy, sort) * mix(1, 0.25, away)})`;
      el.style.opacity = String(1 - part(away, 0.55, 1));
    });
    // A circle rounds up each group, then stretches into the panel
    panels.forEach(({ el, w, h, y, r, round }, i) => {
      const n = i * 0.07, grow = r * back(part(t, 1.6 + n, 1.95 + n), 1.2), fill = ease(part(t, 1.92 + n, 2.22 + n)), side = mix(w / 2 - grow, 0, fill);
      el.style.clipPath = fill === 1 ? "" : `inset(${mix(y - grow, 0, fill)}px ${side}px ${mix(h - y - grow, 0, fill)}px round ${mix(grow, round, fill)}px)`;
      figures[i].style.transform = `translateY(${(1 - back(part(t, 2.02 + i * 0.08, 2.5 + i * 0.08), 0.7)) * drop[i]}px)`;
      labels[i].style.transform = `scale(${back(part(t, 2.35 + i * 0.06, 2.6 + i * 0.06), 2)})`;
    });
    letters.forEach((el, i) => {
      const from = 1.75 + i * 0.05;
      el.style.top = `${(1 - back(part(t, from, from + 0.24), 1.8)) * 0.35}em`;
      el.style.opacity = String(part(t, from, from + 0.07));
      if (el.className && t > from + 0.12) el.classList.add("peeking"); // as if hovered (not the space, which has no class)
    });
    tagline.style.clipPath = `inset(-10px ${100 - 100 * ease(part(t, 2.3, 2.7))}% -10px 0)`;
  };
}

let played = false; // once per page load

/** The home page's opening: my things fall in a mess, get sorted into three groups, and each group turns into a panel of the hero around it.
 *  My name lands with the things behind its letters out, as if hovered.
 *  Until it starts, the hero is hidden, and until it ends the page can't scroll. The navbar drops in just before the end (globals.css, `.opening`). A click or key hurries it to the end, and
 *  scrolling or swiping pushes it along: the further, the more it skips ahead, and the faster, the faster it goes. */
export default function Opening() {
  const [done, setDone] = useState(played);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const box = ref.current, hero = box.parentElement!, stop = new AbortController();
    const find = (query: string) => [...hero.querySelectorAll<HTMLElement>(query)];
    let frame = 0, speed = 1, ahead = 0, finger = 0; // ahead: seconds scrolled for but not played yet

    const finish = () => {
      stop.abort();
      cancelAnimationFrame(frame);
      played = true;
      find("h1 span span, p, .hero-panel, .hero-figure, .hero-label").forEach(el => ["top", "opacity", "clip-path", "transform"].forEach(name => el.style.removeProperty(name)));
      setDone(true);
      // My things duck back behind my name one by one, a hint that hovering it does something
      const mouse = matchMedia("(hover: hover)").matches;
      find(".peeking").forEach((el, i) => setTimeout(() => { if (!mouse || !el.matches(":hover")) el.classList.remove("peeking"); }, i * 60));
    };
    const start = () => {
      if (stop.signal.aborted) return;
      if (scrollY > 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
      const draw = plan(hero, find);
      let t = 0, last = Infinity;
      const tick = (now: number) => {
        const step = clamp((now - last) / 50) * 0.05; // a stall while the page loads pauses it, rather than skipping ahead
        const push = Math.min(ahead * (1 - Math.exp(-step / 0.12)), step * 9); // caught up on smoothly, and never too fast to see
        ahead -= push;
        t += step * speed + push;
        last = now;
        if (t >= DURATION) return finish();
        draw(t);
        box.dataset.playing = "";
        box.toggleAttribute("data-navbar", t >= NAVBAR);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    for (const type of ["click", "keydown"]) addEventListener(type, () => { speed = 6; }, { signal: stop.signal, passive: true });
    addEventListener("wheel", e => { ahead += Math.abs(e.deltaY) * (e.deltaMode ? 16 : 1) / 700; }, { signal: stop.signal, passive: true }); // some mice count lines, not pixels
    addEventListener("touchstart", e => { finger = e.touches[0].clientY; }, { signal: stop.signal, passive: true });
    addEventListener("touchmove", e => { const y = e.touches[0].clientY; ahead += Math.abs(y - finger) / 250; finger = y; }, { signal: stop.signal, passive: true }); // a swipe is shorter than a scroll
    addEventListener("resize", finish, { signal: stop.signal }); // it's measured for the old size
    const slow = setTimeout(finish, 2500); // on a slow connection, just show the hero
    Promise.all([document.fonts.ready, ...(find("img") as HTMLImageElement[]).map(img => img.decode())]).then(start, finish).finally(() => clearTimeout(slow));
    return () => { stop.abort(); clearTimeout(slow); cancelAnimationFrame(frame); };
  }, []);

  if (done) return null;
  return (
    <div ref={ref} className="opening absolute inset-0 z-10 pointer-events-none" aria-hidden="true">
      {THINGS.map(([src]) => <Image key={src.src} src={src} alt="" unoptimized loading="eager" className="absolute top-0 left-0 w-auto max-w-none opacity-0 will-change-transform" />)}
    </div>
  );
}
