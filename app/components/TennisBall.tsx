"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import eyes from "../../assets/about/paco-peek-eyes.webp";
import ouch from "../../assets/about/paco-peek-ouch.webp";
import paco from "../../assets/about/paco-peek.webp";
import ball from "../../assets/hero/ball.webp";
import { clamp, ease, mix, overshoot } from "./CanvasTitle";

const WORDS = ["sparks", "ideas", "goals"], LINE = 1.24; // LINE: from one word to the next, in em
const SERVE = 0.25, GAP = 0.45, ROLL = 0.32, HITS = [1, 2, 3].map(n => SERVE + n * GAP), OPEN = HITS[2] + 0.6, DURATION = OPEN + 1.2; // seconds. GAP: between bounces, so also how long each word stays; ROLL: how long a word takes to change; OPEN: when my eyes open again after the hit

/** How far through `from`-`to` (seconds) it is at `t`, 0-1 */
const part = (t: number, from: number, to: number) => clamp((t - from) / (to - from));

/** What a hit does to whatever was under it: down, then springs back (px, `t` seconds after) */
const dip = (t: number) => t > 0 ? 40 * Math.exp(-6.5 * t) * Math.sin(12 * t) : 0;

type Point = [number, number];
/** How far my eyes move (% of the drawing) to look at a point on the screen, or straight ahead */
function aim(eyes: HTMLElement, at?: Point): Point {
  if (!at) return [0, 0];
  const box = eyes.parentElement!.getBoundingClientRect();
  const x = at[0] - box.left - box.width * 0.5, y = at[1] - box.top - box.height * 0.77, far = Math.max(Math.hypot(x, y), box.width * 0.6);
  return [3 * x / far, 2.5 * y / far];
}
const turn = (eyes: HTMLElement, [x, y]: Point) => { eyes.style.transform = `translate(${x}%, ${y}%)`; };

/** What the cursor says over me: "Ouch!" while I'm hurt */
const label = (me: HTMLElement, hurt: boolean) => { me.dataset.cursor = hurt ? "Ouch!" : "I see you!"; };

/** Measures the section and returns what draws the animation at `t` seconds */
function plan(section: HTMLElement) {
  const all = (name: string) => [...section.querySelectorAll<HTMLElement>(`[data-rally="${name}"]`)];
  const [reel] = all("reel"), words = all("word"), [line] = all("line"), [ball] = all("ball"), cards = all("card"), [me] = all("paco"), [eyes] = all("eyes"), [ouch] = all("ouch");
  const widths = words.map(el => el.offsetWidth), em = parseFloat(getComputedStyle(reel).fontSize);

  // It bounces off the top row of cards twice (the first two cards, or both times on the first when they're stacked), then off my head
  const { left, width } = ball.parentElement!.getBoundingClientRect(), boxes = cards.map(el => el.getBoundingClientRect());
  const size = Math.max(40, Math.min(68, width * 0.055)), height = Math.max(62, Math.min(122, width * 0.1));
  const row = boxes.filter(box => Math.abs(box.top - boxes[0].top) < 2);
  const landsOn = [0, 1].map(i => Math.max(0, row.findLastIndex(box => box.left <= left + width * (i * 2 + 1) / 6)));
  const mine = me.getBoundingClientRect(), hair = 0.84 * mine.height; // hair: how far it is above the cards
  const spots = [[-width / 6, 0], [width / 6, 0], [width / 2, 0], [mine.left + mine.width / 2 - left, -hair], [width * 7 / 6, 0]], arcs = [height, height, hair * 0.5, height * 0.5];
  ball.style.width = `${size}px`;

  let gone: Point = [0, 0], hurt = false; // gone: where I last looked at the ball
  const draw = (t: number, pointer?: Point) => {
    const rolled = HITS.reduce((sum, at) => sum + ease(part(t, at, at + ROLL)), 0), word = Math.min(2, Math.floor(rolled));
    words.forEach((el, i) => { el.style.opacity = "1"; el.style.transform = `translateY(${(i - rolled) * LINE * em}px)`; });
    reel.style.width = `${mix(widths[word], widths[word + 1], rolled - word)}px`;
    line.style.scale = `${ease(part(t, HITS[2] + 0.3, HITS[2] + 0.7))} 1`;

    const n = (t - SERVE) / GAP, from = clamp(n / 3) === 1 ? 3 : Math.max(0, Math.floor(n)), along = n - from, squash = n > 0.5 && n < 3.5 ? clamp(1 - Math.min(along, 1 - along) / 0.09) : 0;
    ball.style.opacity = n > 0 && n < 4 ? "1" : "0";
    const [x1, y1] = spots[from], [x2, y2] = spots[from + 1], x = mix(x1, x2, along), y = mix(y1, y2, along) - size - 4 * arcs[from] * along * (1 - along);
    ball.style.transform = `translate(${x - size / 2}px, ${y + squash * size * 0.1}px) scale(${1 + 0.16 * squash}, ${1 - 0.2 * squash}) rotate(${n * 200}deg)`;

    cards.forEach((el, i) => { el.style.transform = `translateY(${landsOn.reduce((sum, card, hit) => card === i ? sum + dip(t - HITS[hit]) : sum, 0)}px)`; });
    // I pop up from behind the last card in the top row, and watch the ball. The hit shuts my eyes; they open where it went, then slowly turn to the cursor
    me.style.transform = `translateY(${(1 - overshoot(part(t, 0, 0.5))) * hair * 1.04 + dip(t - HITS[2])}px)`;
    const { top } = ball.parentElement!.getBoundingClientRect();
    if (n > 0 && n < 4) gone = aim(eyes, [left + x, top + y + size / 2]);
    const to = aim(eyes, pointer), turned = ease(part(t, OPEN + 0.15, DURATION)), shut = t > HITS[2] && t < OPEN;
    turn(eyes, [mix(gone[0], to[0], turned), mix(gone[1], to[1], turned)]);
    eyes.style.opacity = shut ? "0" : "1";
    ouch.style.opacity = shut ? "1" : "0";
    if (shut !== hurt) label(me, hurt = shut);
  };
  const clear = () => {
    line.style.removeProperty("scale");
    [eyes, ouch].forEach(el => el.style.removeProperty("opacity"));
    label(me, false);
    [reel, me, ...words, ...cards].forEach(el => el.removeAttribute("style"));
  };
  return { draw, clear };
}

let played = false; // once per page load

/** The home page's recent wins: a tennis ball bounces across the tops of the cards, and each bounce changes the heading's last word until it lands on "wins".
 *  I watch the ball from behind the cards, get hit by the last bounce, and from then on watch the cursor.
 *  Put `ref` on the section and mark its parts with data-rally. */
export function useTennisBall() {
  const [done, setDone] = useState(played);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const now = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(now);
    }
    const section = ref.current!, stop = new AbortController(), eyes = section.querySelector<HTMLElement>('[data-rally="eyes"]')!;
    let pointer: Point | undefined, free = played; // free: not watching the ball
    for (const type of ["pointermove", "pointerdown"] as const) addEventListener(type, e => { pointer = [e.clientX, e.clientY]; if (free) turn(eyes, aim(eyes, pointer)); }, { signal: stop.signal, passive: true });
    if (played) return () => stop.abort();

    const resized = new AbortController();
    let frame = 0, { draw, clear } = plan(section);
    draw(0); // the first word is there before it's scrolled to

    const over = () => section.dispatchEvent(new Event("rallied")); // the ball is gone: CharacterCards lets the page scroll again
    const finish = () => { over(); played = free = true; resized.abort(); cancelAnimationFrame(frame); clear(); turn(eyes, aim(eyes, pointer)); setDone(true); };
    const start = () => {
      ({ draw, clear } = plan(section)); // again, in case the fonts or the window changed
      const width = innerWidth; // not for height alone: a phone's address bar slides away while scrolling
      addEventListener("resize", () => { if (innerWidth !== width) finish(); }, { signal: resized.signal });
      let t = 0, last = Infinity;
      const tick = (now: number) => {
        t += clamp((now - last) / 50) * 0.05;
        last = now;
        if (t >= DURATION) return finish();
        draw(t, pointer);
        if (t > SERVE + 4 * GAP) over();
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    // Starts when the tops of the cards come into view, just below the heading, and they've flipped into view (CharacterCards)
    const card = section.querySelector('[data-rally="card"]')!, waiting = new AbortController();
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting && section.closest("[data-up]")) { seen.disconnect(); waiting.abort(); start(); } }, { rootMargin: "0px 0px -12% 0px" });
    seen.observe(card);
    section.addEventListener("flipped", () => { seen.unobserve(card); seen.observe(card); }, { signal: waiting.signal }); // look again
    return () => { stop.abort(); resized.abort(); waiting.abort(); seen.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return { ref, done };
}

/** The words before "wins", as attributes so search engines and screen readers only get the real heading */
export const Words = () => WORDS.map(word => <span key={word} data-rally="word" data-word={word} aria-hidden="true" className="absolute left-0 top-0 opacity-0 before:content-[attr(data-word)]" />);

export const Ball = () => <Image data-rally="ball" src={ball} alt="" unoptimized loading="eager" className="absolute left-0 top-0 z-10 h-auto max-w-none opacity-0 pointer-events-none" />;

/** A click hurts as much as the ball: my eyes shut and my head dips. Clicking again starts it over */
function poke({ currentTarget: me }: React.MouseEvent<HTMLElement>) {
  const [eyes, ouch] = ["eyes", "ouch"].map(name => me.querySelector(`[data-rally="${name}"]`)!);
  ouch.getAnimations().forEach(last => last.cancel()); // so an earlier click doesn't change the label back too soon
  eyes.animate({ opacity: [0, 0] }, 600);
  ouch.animate({ opacity: [1, 1] }, 600).onfinish = () => label(me, false);
  label(me, true);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) me.animate({ transform: Array.from({ length: 21 }, (_, i) => `translateY(${dip(i * 0.03)}px)`) }, 600);
}

const SIZES = "(min-width: 1884px) 450px, (min-width: 484px) calc(19vw + 92px), 38vw";

/** Me, peeking over the last card in the top row, a little taller than the two lines of the heading beside me. My eyes are layers of their own, open and shut.
 *  `lines` are what I can say, in a speech bubble; `saying` is which one. It has to fit beside the heading, which Safari enlarges when zoomed, so the room is measured each time; with too little, I keep quiet */
export function Peek({ lines, saying }: { lines: string[]; saying: number | null }) {
  const me = useRef<HTMLDivElement>(null), [room, setRoom] = useState(0);
  useLayoutEffect(() => {
    if (saying === null) return;
    const heading = me.current!.closest("#projects")!.querySelector("h2")!;
    setRoom(me.current!.getBoundingClientRect().left - 46 - heading.getBoundingClientRect().right - 20); // 46: my bubble's tail, 20: a gap
  }, [saying]);

  return (
    <div data-peek aria-hidden="true" className="absolute right-0 top-0 -z-10 flex w-full justify-end pr-2 pointer-events-none sm:w-1/2 sm:justify-center sm:pr-0 lg:w-1/3">
      <div ref={me} data-rally="paco" data-cursor="I see you!" onClick={poke} className="relative h-fit w-[min(38vw,19vw+92px,450px)] -translate-y-[86%]">
        <Image src={paco} alt="" sizes={SIZES} className="h-auto w-full" />
        <Image data-rally="eyes" src={eyes} alt="" sizes={SIZES} className="absolute inset-0 h-auto w-full transition-transform duration-150 ease-out" />
        <Image data-rally="ouch" src={ouch} alt="" loading="eager" sizes={SIZES} className="absolute inset-0 h-auto w-full opacity-0" />
        {/* Only my outline can be hovered or clicked, not the empty corners around it */}
        <div className="pointer-events-auto absolute inset-0 [clip-path:polygon(38%_0,62%_0,80%_9%,94%_24%,100%_45%,96%_66%,90%_86%,76%_100%,28%_100%,12%_86%,4%_66%,0_45%,5%_28%,14%_16%,26%_7%)]" />
        {lines.map((line, i) => (
          <div key={line} className={`speech-sway absolute bottom-[34%] right-[calc(100%+46px)] hidden w-max max-w-[min(15.5vw,320px,var(--room))] origin-[120%_90%] pointer-events-none transition-[opacity,scale] duration-250 ease-[cubic-bezier(0.3,1.5,0.5,1)] motion-reduce:transition-none xl:block ${saying === i && room > 155 ? "talking" : "scale-50 opacity-0"}`} style={{ "--room": `${Math.max(room, 155)}px` } as React.CSSProperties}>
            <div className="speech"><svg viewBox="0 0 34 30"><path d="M0 -20C5 4 17 20 38 27 24 36 8 35 0 25" /></svg></div>
            <p className="relative px-5 py-3.5 text-[clamp(14px,1.25vw*var(--zoom-fix),22px)] leading-snug font-bold text-[#181a18]">{line}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
