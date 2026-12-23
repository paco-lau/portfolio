"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { clamp, ease, mix } from "./CanvasTitle";

/** My head with its prop on, and for a scene, the two apart: the head without it, then the prop. If my eyes move, also the whole head without eyes, then the eyes.
 *  All but the first are on a canvas 30% wider than the head */
export type Head = [whole: StaticImageData, bare?: StaticImageData, prop?: StaticImageData, blank?: StaticImageData, eyes?: StaticImageData];

export function PropHead({ head, sizes, className }: { head: Head; sizes: string; className: string }) {
  return (
    <span data-scene="head" className={`relative block shrink-0 origin-bottom ${className}`}>
      {head.map((src, i) => <Image key={i} data-scene={["whole", "bare", "prop", "blank", "eyes"][i]} src={src!} alt="" loading={i ? "eager" : "lazy"} sizes={i ? "146px" : sizes} className={i ? "scene-layer" : "w-full h-auto"} />)}
    </span>
  );
}

/** How far through `from`-`to` (seconds) it is at `t`, 0-1 */
const part = (t: number, from: number, to: number) => clamp((t - from) / (to - from));
const out = (t: number) => 1 - (1 - t) ** 3;
const back = (t: number) => t && 1 + 2.1 * (t - 1) ** 3 + 1.1 * (t - 1) ** 2; // a little too far, then back
const arc = (t: number) => Math.sin(Math.PI * clamp(t)); // up and down again
/** A squash that wobbles out, from t = 0 */
const wobble = (t: number, fade = 11) => t < 0 ? 0 : Math.sin(t * 22) * Math.exp(-t * fade);

const LINE = 0.75; // seconds for one entry to come in

type Scene = (root: HTMLElement) => { duration: number; draw: (t: number) => void };

/** The parts of a scene (data-scene), and ways to move the ones they share */
function parts(root: HTMLElement) {
  const all = (name: string) => [...root.querySelectorAll<HTMLElement>(`[data-scene="${name}"]`)];
  const [prop] = all("prop"), [bare] = all("bare"), [head] = all("head"), whole = head.querySelector<HTMLElement>('[data-scene="whole"]')!, [title] = all("title"), lines = all("line");
  return {
    all, prop, head, title, lines, size: head.offsetWidth / 96, // sizes below are for a head 96px wide
    /** Shows the head in one piece, or apart */
    joined: (yes: boolean, seen = 1) => { whole.style.opacity = yes ? "1" : "0"; bare.style.opacity = yes ? "0" : "1"; prop.style.opacity = yes ? "0" : String(seen); },
    squash: (by: number, tilt = 0, down = 0) => { head.style.transform = `translateY(${down}px) rotate(${tilt}deg) scale(${1 + by * 0.6}, ${1 - by})`; },
    rise: (t: number) => { title.style.opacity = String(clamp(t * 2)); title.style.transform = `translateY(${10 * (1 - out(t))}px)`; },
    line: (i: number, t: number, x: number, y: number) => {
      const words = lines[i].firstElementChild as HTMLElement, left = 1 - back(t);
      words.style.opacity = String(out(clamp(t * 1.4)));
      words.style.transform = `translate(${x * left}px, ${y * left}px)`;
      lines[i].style.setProperty("--rule", String(out(t)));
    },
  };
}

const SCENES: Record<"toss" | "read" | "write" | "nod", Scene> = {
  /** Education: I throw my cap, it flips, and lands back on my head */
  toss: root => {
    const { prop, joined, squash, rise, line, lines, size } = parts(root), THROW = 0.28, LAND = 1.22;
    prop.style.transformOrigin = "50% 24%";
    return { duration: 2.3, draw: t => {
      const n = part(t, THROW, LAND), crouch = 0.13 * arc(part(t, 0, THROW)), after = t - LAND;
      joined(t <= 0 || after > 0.8);
      prop.style.transform = `translate(${10 * size * arc(n)}px, ${size * (crouch * 30 - 368 * n * (1 - n) - 8 * arc(part(after, 0.02, 0.24)))}px) rotate(${-198 * ease(n) - 162 * n}deg)`;
      squash(crouch + 0.13 * wobble(after) - (after < 0 ? 0.1 * wobble(t - THROW, 9) : 0));
      rise(part(t, 0.05, 0.55));
      lines.forEach((_, i) => { const at = i ? LAND - 0.05 : THROW; line(i, part(t, at, at + LINE), 0, i ? -14 : 16); });
    } };
  },

  /** Experience: my glasses slide on, my eyes light up and read each line as it comes in, then look back up */
  read: root => {
    const { all, prop, joined, squash, rise, line, lines, size } = parts(root), [bare] = all("bare"), [blank] = all("blank"), [eyes] = all("eyes"), DELAY = 0.2, LAND = 0.42, READ = 0.7, EACH = 0.28, end = READ + EACH * lines.length;
    return { duration: DELAY + end + 0.6, draw: now => {
      const t = now - DELAY, n = ease(part(t, 0.05, LAND)), read = part(t, READ, end), sweep = Math.min(2.999, read * 3), across = sweep % 1, reading = ease(part(t, READ - 0.18, READ)) * (1 - ease(part(t, end + 0.15, end + 0.4)));
      joined(false, clamp(part(t, 0.05, LAND) * 3));
      prop.style.transform = `translate(${-10 * size * (1 - n)}px, ${-46 * size * (1 - n)}px) rotate(${-24 * (1 - n)}deg)`;
      bare.style.opacity = t > LAND ? "0" : "1";
      blank.style.opacity = eyes.style.opacity = t > LAND ? "1" : "0";
      // Three slow sweeps from left to right, a little lower all the time. In % of the canvas
      const x = sweep >= 1 && across < 0.35 ? mix(1.4, -2.4, ease(across / 0.35)) : mix(-2.4, 1.4, sweep < 1 ? across : (across - 0.35) / 0.65);
      eyes.style.transform = `translate(${x * reading}%, ${mix(1.4, 3, read) * reading}%)`;
      squash(0.05 * wobble(t - LAND), 3 * reading, 1.5 * reading);
      rise(part(t, 0, 0.5));
      lines.forEach((_, i) => line(i, part(t, READ + i * EACH, READ + i * EACH + LINE), -34, 0));
    } };
  },

  /** Employment: the pencil leaves my ear, writes the title, rules the lines between the jobs, and goes back */
  write: root => {
    const { prop, head, title, joined, squash, line, lines } = parts(root), DELAY = 0.45;
    const from = root.getBoundingClientRect(), box = (el: HTMLElement) => { const { left, top, width, height } = el.getBoundingClientRect(); return { x: left - from.left, y: top - from.top, w: width, h: height }; };
    type Point = [number, number];
    const face = box(head), word = box(title), ear: Point = [face.x + face.w * 0.7125, face.y + face.w * 0.595], base = word.y + word.h * 0.72; // ear: where the pencil's point rests
    const go = (a: Point, b: Point, lift = 0) => (n: number): Point => [mix(a[0], b[0], ease(n)), mix(a[1], b[1], ease(n)) - lift * arc(n)];
    // Each stroke: when it starts and ends, and where the point is. The rules are drawn in turns from the left and the right
    const strokes: { at: number; to: number; spot: (n: number) => Point }[] = [];
    const add = (seconds: number, spot: (n: number) => Point) => { const at = strokes.at(-1)?.to ?? 0.12; strokes.push({ at, to: at + seconds, spot }); };
    let last: Point = [word.x + word.w + 4, base];
    add(0.3, go(ear, [word.x, base], 26));
    add(0.85, n => [mix(word.x, word.x + word.w + 4, n), base - word.h * 0.2 + word.h * 0.24 * Math.sin(n * 46)]);
    const writing = strokes[1];
    const rules = lines.slice(1).map((el, i) => {
      const { x, y, w } = box(el), ends: Point[] = [[x, y], [x + w, y]], [a, b] = i % 2 ? ends : ends.reverse();
      add(0.2, go(last, a));
      add(0.38, go(a, b));
      el.style.setProperty("--from", i % 2 ? "0" : "100%");
      last = b;
      return strokes.at(-1)!;
    });
    add(0.5, go(last, ear, 40));
    const home = strokes.at(-1)!;
    prop.style.transformOrigin = "66.35% 57.3%"; // the pencil's point

    return { duration: DELAY + home.to + 0.4, draw: now => {
      const t = now - DELAY, stroke = strokes.findLast(s => t >= s.at), n = stroke ? part(t, stroke.at, stroke.to) : 0, [x, y] = stroke ? stroke.spot(n) : ear;
      joined(!stroke || t >= home.to);
      const big = mix(1, 1.7, ease(part(t, strokes[0].at, strokes[0].to)) - ease(part(t, home.at, home.to)));
      prop.style.transform = `translate(${x - ear[0]}px, ${y - ear[1]}px) rotate(${stroke === writing ? 5 * Math.sin(n * 46) : 0}deg) scale(${big})`;
      title.style.opacity = "1";
      title.style.clipPath = `inset(-10px ${100 - 102 * part(t, writing.at, writing.to)}% -10px -4px)`;
      squash(0.1 * wobble(t - home.to));
      lines.forEach((el, i) => {
        const at = i ? rules[i - 1].at : writing.to - 0.25;
        line(i, part(t, at, at + LINE), 0, 16);
        if (i) el.style.setProperty("--rule", String(ease(part(t, at, rules[i - 1].to))));
      });
    } };
  },

  /** Skills: I nod in my hard hat, which bounces the skills in, nearest first. Then the strongest get highlighted */
  nod: root => {
    const { all, head, squash } = parts(root), NOD = 0.3, SWEEP = 0.9, EACH = 0.06;
    const middle = (el: HTMLElement) => { const r = el.getBoundingClientRect(); return [r.left, r.top + r.height / 2]; };
    const [x, y] = middle(head), skills = all("skill").map((el, i) => { const at = middle(el); return { el, wait: NOD + Math.min(1.1, Math.hypot(at[0] - x, at[1] - y) / 1500), tilt: i % 2 ? 5 : -5 }; });
    const marks = [...root.querySelectorAll<HTMLElement>('[data-scene="skill"] .marker')];
    return { duration: SWEEP + marks.length * EACH + 0.6, draw: t => {
      squash(0.13 * arc(part(t, 0.08, 0.55)));
      skills.forEach(({ el, wait, tilt }) => {
        const k = part(t, wait, wait + 0.8), hop = arc(k * 1.35);
        el.style.opacity = String(clamp(k * 2.5));
        el.style.transform = `translateY(${-26 * hop * (1 - k * 0.4)}px) rotate(${tilt * hop}deg)`;
      });
      marks.forEach((el, i) => { el.style.backgroundSize = `${100 * ease(part(t, SWEEP + i * EACH, SWEEP + i * EACH + 0.3))}% 100%`; });
    } };
  },
};

const played = new Set<string>(); // once per page load

/** Plays a scene with my head and what I'm wearing, once, when it's scrolled into view (or when what matches `watch` is). Its parts are marked with data-scene. */
export function PropScene({ how, watch, children }: { how: keyof typeof SCENES; watch?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(played.has(how));

  useEffect(() => {
    if (done) return;
    const root = ref.current!;
    let frame = 0;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(frame);
    }
    const finish = () => {
      played.add(how);
      cancelAnimationFrame(frame);
      removeEventListener("resize", resized);
      for (const el of root.querySelectorAll<HTMLElement>('[data-scene], [data-scene="line"] > *, .marker')) for (const name of ["opacity", "transform", "transform-origin", "clip-path", "background-size", "--rule", "--from"]) el.style.removeProperty(name);
      setDone(true);
    };
    // Not for height alone: a phone's address bar slides away while scrolling
    const width = innerWidth, resized = () => { if (innerWidth !== width) finish(); };
    SCENES[how](root).draw(0);
    const start = () => {
      const { duration, draw } = SCENES[how](root); // measured again, in case the fonts or the window changed
      addEventListener("resize", resized);
      let t = 0, last = Infinity;
      const tick = (now: number) => {
        t += clamp((now - last) / 50) * 0.05;
        last = now;
        if (t >= duration) return finish();
        draw(t);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    // A quarter of it showing, or of the screen filled
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || (e.intersectionRatio < 0.25 && e.intersectionRect.height < innerHeight * 0.25)) return;
      seen.disconnect();
      start();
    }, { threshold: [0, 0.05, 0.1, 0.15, 0.2, 0.25] });
    seen.observe(watch ? root.querySelector(watch)! : root);
    return () => { seen.disconnect(); removeEventListener("resize", resized); cancelAnimationFrame(frame); };
  }, [done, how, watch]);

  return <div ref={ref} className={done ? "" : "scene"}>{children}</div>;
}
