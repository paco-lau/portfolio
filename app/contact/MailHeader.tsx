"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import base from "../../assets/contact/mailbox/base.webp";
import letterImage from "../../assets/contact/mailbox/letter.webp";
import flagImage from "../../assets/contact/mailbox/flag.webp";
import arms from "../../assets/contact/mailbox/arms.webp";
import head from "../../assets/contact/mailbox/head.webp";
import birdBody from "../../assets/contact/mailbox/bird-body.webp";
import birdFold from "../../assets/contact/mailbox/bird-fold.webp";
import birdLegs from "../../assets/contact/mailbox/bird-legs.webp";
import birdMail from "../../assets/contact/mailbox/bird-mail.webp";
import birdWing from "../../assets/contact/mailbox/bird-wing.webp";
import BuildPiece from "../components/BuildPiece";
import { TitleHover } from "../components/CanvasTitle";
import { envelopeHover, pose } from "./envelopeHover";

const TITLE = "Contact";
const SPEED = 2.6 / 2.3; // the moves below are timed for 2.6s; played in 2.3s
const TOWED = 0.4; // size of the letters while they're towed

// My arm: 17 poses from hand up to the mailbox slot, 3 pushing the letter in, then hand up and open (7 per row in arms.webp)
const AT_SLOT = 16, OPEN = 20;
// Where the hand is in the first 17, in % of the drawing
const HANDS: Point[] = [[59.5, 48.5], [60, 48.9], [60.5, 49.3], [61, 49.8], [61.4, 50.3], [61.8, 50.8], [62.2, 51.3], [62.5, 51.8], [62.8, 52.3], [63.1, 52.9], [63.3, 53.5], [63.5, 54.1], [63.7, 54.7], [63.8, 55.3], [63.9, 55.9], [64, 56.6], [64.1, 57.3]];
// The letter's middle (% of the drawing) and tilt while that hand holds it
const held = (i: number) => {
  const turn = -46 * (1 - i / AT_SLOT), a = turn * Math.PI / 180;
  return { x: HANDS[i][0] + 7.71 * Math.cos(a) + 2.24 * Math.sin(a), y: HANDS[i][1] + 7.28 * Math.sin(a) - 2.12 * Math.cos(a), turn: turn - 8 };
};

type Point = [x: number, y: number];
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
const overshoot = (t: number) => t && 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;

/** A smooth line through the points; returns its length and where you are (and the angle) after `s` px along it. */
function flightPath(points: Point[]) {
  const line: Point[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, d] = [points[i - 1] ?? points[i], points[i], points[i + 1], points[i + 2] ?? points[i + 1]];
    for (let t = 0; t < 1; t += 1 / 16) {
      const at = (k: 0 | 1) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t ** 2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3);
      line.push([at(0), at(1)]);
    }
  }
  line.push(points[points.length - 1]);
  const far = [0];
  for (let i = 1; i < line.length; i++) far.push(far[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const length = far[far.length - 1];

  return { length, at(s: number) {
    const i = Math.max(1, far.findIndex(f => f >= Math.min(s, length)));
    const [[x0, y0], [x1, y1]] = [line[i - 1], line[i]];
    const f = (Math.min(s, length) - far[i - 1]) / (far[i] - far[i - 1]); // below 0 before the start: straight on backwards
    return { x: mix(x0, x1, f), y: mix(y0, y1, f), angle: Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI };
  } };
}

/** The mail bird, drawn around 0,0. Its wing is up in flight (and flaps by stretching) and folded once it sits;
 *  the legs stay tucked in until it lands. */
function Bird({ perched = false }: { perched?: boolean }) {
  return (
    <>
      {!perched && <image className="mail" href={birdMail.src} x="-17" y="14.5" width="41.5" height="40" />}
      <image className="legs" href={birdLegs.src} x="-11.0" y="14.5" width="27.75" height="21.25" transform={perched ? undefined : "scale(0)"} />
      <image href={birdBody.src} x="-53.25" y="-30.75" width="112.5" height="54.25" />
      {!perched && <image className="wing" href={birdWing.src} x="-37" y="-44" width="49.5" height="55" />}
      <image className="fold" href={birdFold.src} x="-38.25" y="-6.25" width="52.75" height="24.5" opacity={perched ? 1 : 0} />
    </>
  );
}

/** Contact's title and drawing, played on every visit. A bird tows the title in through a loop-de-loop, the letters fling out into place,
 *  and it tosses me the letter on its way to my mailbox. I catch it and post it, and the flag goes up. The real h1 stays put (hidden while the towed letters stand in for it). */
export default function MailHeader() {
  const [done, setDone] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const drawing = useRef<HTMLDivElement>(null);
  const flight = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (done) return;
    let frame = 0;
    let left = false;
    const land = () => setDone(true);

    document.fonts.ready.then(() => {
      if (left) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return land();

      // Everything is placed relative to the title, in px at its largest size (144px), then scaled to its size now
      const layer = flight.current!;
      const from = layer.getBoundingClientRect(), h1 = title.current!.getBoundingClientRect(), me = drawing.current!.getBoundingClientRect();
      const u = h1.height / 144;
      const byTitle = ([x, y]: Point): Point => [h1.left - from.left + x * u, h1.top - from.top + y * u];
      const byDrawing = ([x, y]: Point): Point => [me.left - from.left + x * me.width, me.top - from.top + y * me.height];
      const loop = Array.from({ length: 13 }, (_, i): Point => {
        const a = Math.PI / 2 - (i / 12) * 2 * Math.PI;
        return [366 + 90 * Math.cos(a) + (i - 6) * 2.5, 60 + 90 * Math.sin(a)];
      });
      const path = flightPath([
        ...([[-184, 134], [-4, 134], [186, 150], ...loop] as Point[]).map(byTitle),
        ...([[556, 140], [736, 107]] as Point[]).map(byTitle).filter(([x]) => x < byDrawing([-0.18, 0])[0]), // on phones the title reaches over me, so it turns down to me sooner
        ...([[-0.18, 0.32], [0.07, 0.09], [0.4, 0.03], [0.72, 0.135], [0.827, 0.342]] as Point[]).map(byDrawing), // behind my head, down to the mailbox
      ]);

      const text = title.current!.firstChild!;
      const letters = [...layer.querySelectorAll<HTMLElement>("[data-i]")].map(el => {
        const range = document.createRange();
        range.setStart(text, +el.dataset.i!);
        range.setEnd(text, +el.dataset.i! + 1);
        const r = range.getBoundingClientRect();
        return { el, half: r.width / 2, x: r.left - from.left + r.width / 2 };
      });
      const top = h1.top - from.top, last = letters[letters.length - 1].x;
      const bird = layer.querySelector(".bird")!, wing = layer.querySelector(".wing")!, fold = layer.querySelector(".fold")!, legs = layer.querySelector(".legs")!, mail = layer.querySelector(".mail")!, rope = layer.querySelector(".rope")!;
      const size = me.width / 300;
      const part = (name: string) => drawing.current!.querySelector<HTMLElement>(`[data-part=${name}]`)!;
      const arm = part("arm"), flag = part("flag"), letter = part("letter");
      let toss: { at: number; x: number; y: number } | undefined;

      let t = 0, before = 0;
      const draw = (now: number) => {
        t += before ? Math.min(0.05, (now - before) / 1000) * SPEED : 0;
        before = now;
        // Steady through the loop, slowing down to land
        const q = clamp(t / 2.55);
        const s = path.length * (q < 0.8 ? q * 1.06 : mix(0.848, 1, 1 - (1 - (q - 0.8) / 0.2) ** 1.6));

        letters.forEach(({ el, half, x }, i) => {
          const tow = path.at(s - (last - x) * TOWED - 95 * u);
          const k = clamp((t - 1.28 - (letters.length - 1 - i) * 0.028) / 0.62); // let go: the last letter first
          const w = ease(k);
          const grown = w * overshoot(k); // a little too big, then back
          el.style.transform = `translate(${mix(tow.x, x, w) - half}px, ${mix(tow.y - h1.height / 2, top, w) - Math.sin(k * Math.PI) * 22 * u}px) rotate(${tow.angle * (1 - w)}deg) scale(${mix(TOWED, 1, grown)})`;
          el.style.opacity = "1";
        });
        rope.setAttribute("points", t < 1.28 ? [30, 45, 60, 78].map(d => path.at(s - d * u)).map(p => `${p.x},${p.y}`).join(" ") : "");

        const landing = clamp(1 - (path.length - s) / (130 * size));
        const { x, y, angle } = path.at(s);
        if (!toss && x > me.left - from.left + me.width * 0.66) toss = { at: t, x: (x + 4 * size - me.left + from.left) / me.width * 100, y: (y + 37 * size - me.top + from.top) / me.height * 100 };

        // Seconds since the toss: caught at 0.46, swung down from 0.68, pushed in from 1.14, flag up at 1.44, hand back up by 1.94
        const since = toss ? (t - toss.at) / SPEED : -1;
        const hop = landing === 1 ? Math.sin(clamp((since - 1.44) / 0.3) * Math.PI) * 13 * size : 0;
        bird.setAttribute("transform", `translate(${x} ${y - hop}) rotate(${mix(angle, 0, landing)}) scale(${size * mix(1, 0.8, landing)})`);
        const down = clamp(landing * 2 - 1); // out from under the body over the last bit of the way
        legs.setAttribute("transform", `translate(0 ${18 * (1 - down)}) scale(1 ${down})`);
        const sitting = landing === 1 && !hop;
        fold.setAttribute("opacity", sitting ? "1" : "0");
        wing.setAttribute("opacity", sitting ? "0" : "1");
        wing.setAttribute("transform", `scale(1 ${landing === 1 ? 0.4 : 0.225 + 0.775 * Math.sin(t * 12 * Math.PI)})`);
        mail.setAttribute("opacity", toss ? "0" : "1");

        if (toss) {
          const reach = since < 0.68 ? 0.13 * Math.sin(clamp((since - 0.46) / 0.22) * Math.PI) // gives a little on the catch
            : since < 1.14 ? ease((since - 0.68) / 0.46)
            : since < 1.44 ? 1 + 0.3 * clamp((since - 1.14) / 0.12)
            : 1.3 * (1 - ease(clamp((since - 1.44) / 0.5)));
          const i = since < 0.43 || since > 1.94 ? OPEN : reach > 1 ? AT_SLOT + Math.round((reach - 1) * 10) : Math.round(reach * AT_SLOT);
          arm.style.backgroundPosition = pose(i);

          const hand = held(since < 0.46 ? 0 : Math.min(i, AT_SLOT));
          const k = clamp(since / 0.46), pushed = ease(clamp((since - 1.14) / 0.28)) * 21;
          const lx = mix(toss.x, hand.x, k) + pushed, ly = mix(toss.y, hand.y, k) - 58 * k * (1 - k);
          letter.style.transform = `translate(${lx - 51.2}%, ${ly - 48.3}%) rotate(${mix(0, hand.turn + 360, k)}deg) scale(${mix(0.62, 1, k)})`;
          letter.style.opacity = since < 1.44 ? "1" : "0";
          letter.parentElement!.style.clipPath = since > 1.14 ? "inset(-50% 18.9% -50% -50%)" : ""; // out of sight past the slot's edge

          flag.style.transform = `rotate(${90 * (1 - overshoot(clamp((since - 1.4) / 0.34)))}deg)`;
        }

        if (since < 2) frame = requestAnimationFrame(draw);
        else land();
      };
      frame = requestAnimationFrame(draw);
    });

    return () => { left = true; cancelAnimationFrame(frame); };
  }, [done]);

  const sizes = "(min-width: 640px) 21vw, 28vw";
  const type = { color: "#181a18", fontWeight: 700, lineHeight: 1, fontSize: "clamp(min(19vw * var(--zoom-fix), 4.75rem), 10vw * var(--zoom-fix), 9rem)" };

  return (
    <>
      <div className="relative w-fit">
        <h1 ref={title} className={`whitespace-nowrap ${done ? "" : "motion-safe:opacity-0"}`} style={type}>{TITLE}</h1>
        {done && <TitleHover title={title} move={envelopeHover} />}
      </div>

      {!done && (
        <div ref={flight} aria-hidden="true" className="absolute inset-0 pointer-events-none">
          {[...TITLE].map((letter, i) => letter !== " " && <span key={i} data-i={i} className="absolute left-0 top-0 opacity-0" style={type}>{letter}</span>)}
          <svg className="absolute inset-0 w-full h-full overflow-visible">
            <polyline className="rope" fill="none" stroke="#3a4157" strokeWidth="3" />
            <g className="bird" transform="translate(-999)"><Bird /></g>
          </svg>
        </div>
      )}

      {/* Hops up from behind the dark card, which covers his legs (the bottom fifth of the drawing).
          He and the mailbox are centered about where the drawings on Data, Design and Photography are */}
      <div ref={drawing} className="absolute bottom-0 right-4 sm:right-10 md:right-16 lg:right-auto lg:left-[calc(4rem+min(65vw,981px))] translate-y-1/5 w-[28vw] sm:w-[min(21vw,300px)]">
        <BuildPiece id="contact-mailbox" how="hop" delay={0.5} duration={1} cursor={false} replay>
          <div>
            <div className="cast relative" data-cursor="Contact Paco">
              {/* The drawing in layers, back to front, so the arm, letter and flag can move */}
              {done && <div aria-hidden="true" className="part absolute inset-0"><svg viewBox="-52 -45 108 70" className="overflow-visible absolute left-[68.8%] top-[22.7%] w-[28.8%]"><Bird perched /></svg></div>}
              <Image src={base} alt="Cartoon of Paco waving next to his mailbox" loading="eager" sizes={sizes} className="relative w-full h-auto" />
              {!done && <div className="absolute inset-0"><Image data-part="letter" src={letterImage} alt="" loading="eager" sizes={sizes} className="opacity-0" style={{ transformOrigin: "51.2% 48.3%" }} /></div>}
              <Image data-part="flag" src={flagImage} alt="" loading="eager" sizes={sizes} className="absolute inset-0" style={done ? undefined : { transformOrigin: "91.3% 53.6%", transform: "rotate(90deg)" }} />
              <div className="part absolute inset-0"><div data-part="arm" className="absolute left-[39.67%] top-[42.52%] w-[31.67%] h-[23.62%]" style={{ backgroundImage: `url(${arms.src})`, backgroundSize: "700% 300%", backgroundPosition: pose(OPEN) }} /></div>
              <Image src={head} alt="" loading="eager" sizes={sizes} className="absolute inset-0" />
            </div>
          </div>
        </BuildPiece>
      </div>
    </>
  );
}
