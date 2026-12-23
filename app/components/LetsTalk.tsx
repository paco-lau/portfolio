"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import talking from "../../assets/about/paco-call.webp";
import cheering from "../../assets/about/paco-cheer.webp";
import confused from "../../assets/about/paco-confused.webp";
import hopeful from "../../assets/about/paco-hopeful.webp";
import surprised from "../../assets/about/paco-surprised.webp";
import waiting from "../../assets/about/paco-waiting.webp";
import phone from "../../assets/about/phone.webp";
import CtaButton from "./CtaButton";

type Point = [number, number];
const SIZES = "(min-width: 1676px) 620px, (min-width: 1024px) 37vw, (min-width: 539px) 420px, 78vw";
const POSES = [waiting, surprised, talking, hopeful, cheering, confused];
const LINES = ["I’m free to talk!", "Oh!", "Hello?", <>Psst&hellip;<br />just click it.</>, "Yay!", <>Hello&hellip;<br />is anyone there?</>]; // waiting, ringing, picked up, still not clicked, clicked, and puzzled, which takes turns with still not clicked
const RINGS = 1.3, NUDGE = RINGS + 3, TURN = 3.2, CHEER = 0.9; // seconds into hovering: when I pick up, after two rings, and when I hint at clicking. TURN: how long I say each hint. CHEER: how long I celebrate a click before the page opens

/** A small tile of marker ink: the colour, a little blotchy and grainy like my drawings */
function ink(pen: CanvasRenderingContext2D, [red, green, blue]: number[]) {
  const tile = document.createElement("canvas"), side = tile.width = tile.height = 128, on = tile.getContext("2d")!, px = on.createImageData(side, side);
  for (let i = 0; i < side * side; i++) {
    const x = i % side / side * Math.PI * 2, y = Math.floor(i / side) / side * Math.PI * 2;
    const shade = 9 * Math.sin(3 * x + 2 * Math.sin(2 * y)) * Math.sin(4 * y + Math.sin(3 * x)) + (Math.random() - 0.5) * 16;
    px.data.set([red + shade, green + shade, blue + shade, 255], i * 4);
  }
  on.putImageData(px, 0, 0);
  return pen.createPattern(tile, "repeat")!;
}
/** A plug's outline: [out of the socket, across], in cord widths */
const PLUG: Point[] = [[-0.4, -1.05], [0.6, -1.18], [1.45, -1.02], [1.85, -0.66], [2.6, -0.56], [3.2, -0.5], [3.3, 0.1], [3.1, 0.52], [2.5, 0.55], [1.8, 0.74], [1.4, 1.08], [0.5, 1.12], [-0.4, 1.16]];
/** The same random-looking number (-1 to 1) for the same `n` */
const rough = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };

/** The end of the home page: I'm waiting beside my phone, and its curly cord runs to the "Get in Touch" button.
 *  Hovering the button makes the cord wiggle and the phone ring, which surprises me, then I pick up. After a while without a click I look hopeful and say to click it, then puzzled that nobody's there, in turns, and it hops. A click makes me cheer, with confetti, before the contact page opens. Until then it's hung up, so it's clear the button starts the call.
 *  Below 1024px I'm under the button, and my bubble is above my head.
 *  The bubble uses the ink filters in Peek (TennisBall.tsx), which is on the same page. */
export default function LetsTalk() {
  const [step, setStep] = useState(0);
  const section = useRef<HTMLDivElement>(null), words = useRef<HTMLDivElement>(null), button = useRef<HTMLDivElement>(null), me = useRef<HTMLDivElement>(null);
  const plug = useRef<HTMLSpanElement>(null), bell = useRef<HTMLImageElement>(null), jump = useRef<HTMLDivElement>(null), cord = useRef<HTMLCanvasElement>(null), ring = useRef<(on: boolean) => void>(() => {}), send = useRef<(go: () => void) => void>(() => {});
  const router = useRouter();

  // Layout, so it stops as the section is removed: the ResizeObserver would otherwise draw once more without it
  useLayoutEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pen = cord.current!.getContext("2d")!, navy = ink(pen, [60, 67, 90]), red = ink(pen, [222, 92, 78]), confetti = [red, ink(pen, [242, 190, 69]), ink(pen, [126, 200, 227])];
    let frame = 0, hovered = false, on = false, sent = false, cheer = 0, power = 0, time = 0, rung = 0, last = 0, coils = 0, later = 0; // power: how much the cord wiggles, 0-1; rung: how long the button has been hovered; later: the hint without motion, or the page change; cheer: how long since the click

    const draw = () => {
      const { left, top, width, height } = section.current!.getBoundingClientRect(), from = button.current!.querySelector(".cta-pill")!.getBoundingClientRect(), to = plug.current!.getBoundingClientRect();
      const size = me.current!.offsetWidth, thick = Math.max(7.5, size * 0.02), r = thick * 1.2, stacked = innerWidth < 1024;
      const end: Point = [to.left - left, to.top - top];
      // Out of the button's side, or straight down from it when I'm below
      const start: Point = stacked ? [from.left - left + 34, from.bottom - top - 4] : [from.right - left - 4, from.top - top + from.height / 2];
      const along = (far: number): Point => stacked ? [start[0], start[1] + far * thick] : [start[0] + far * thick, start[1]], back = (far: number): Point => [end[0] - far * thick, end[1]], out = along(4.6), into = back(4); // plugged in at both ends, and straight there before it curls
      const across = into[0] - out[0], far = Math.hypot(across, into[1] - out[1]);
      const bends: Point[] = [out, stacked ? [out[0] - 12, out[1] + far * 0.6] : [out[0] + far * 0.31, out[1]], stacked ? [into[0] - size * 0.07 - across * 0.65, into[1] - Math.max(0, size * 0.25 - across)] : [into[0] - far * 0.36, into[1] + size * 0.03], into];
      if (!power || !coils) coils = Math.round(bends.reduce((sum, p, i) => i ? sum + Math.hypot(p[0] - bends[i - 1][0], p[1] - bends[i - 1][1]) : sum, far) / 2 / (r * 3.1));

      const points = Array.from({ length: coils * 18 + 1 }, (_, i) => {
        const t = i / (coils * 18), u = 1 - t, curl = r * Math.min(1, t / 0.035, u / (stacked ? 0.09 : 0.035)) * (1 + 0.12 * Math.sin(i * 0.23)), turned = (i / 9 + (stacked ? 1.8 - t / 2 : 1.3)) * Math.PI; // the first and last curls line up with the plugs
        const [x, y] = [0, 1].map(k => u ** 3 * bends[0][k] + 3 * u * u * t * bends[1][k] + 3 * u * t * t * bends[2][k] + t ** 3 * bends[3][k]);
        const wave = power * r * Math.sin(Math.PI * t) * Math.sin(t * 16 - time * 15);
        return [x + curl * 1.25 * Math.cos(turned), y + curl * Math.sin(turned) + wave];
      });
      points.unshift(...[0, 1, 2, 3, 4].map(along));
      points.push(...[3, 2, 1, 0].map(back));

      // Drawn from one end to the other in short strokes, the red just behind its outline, so each loop passes over the last. Safari can't keep up with many more strokes than this.
      // While ringing it's redrawn a few times a second, like the bubble
      const sharp = Math.min(2, devicePixelRatio), take = Math.floor(time / 0.2) % 3 * 1000, step = 3, cols = Math.floor(width * sharp), rows = Math.floor(height * sharp);
      if (cord.current!.width !== cols || cord.current!.height !== rows) Object.assign(cord.current!, { width: cols, height: rows });
      pen.setTransform(sharp, 0, 0, sharp, 0, 0);
      pen.clearRect(0, 0, width, height);
      pen.lineCap = pen.lineJoin = "round"; // sharp joins shoot out spikes where the cord starts, as its points nearly touch there
      const stroke = (i: number, style: CanvasPattern, wide: number) => {
        if (i < 1 || i >= points.length) return;
        pen.strokeStyle = style;
        pen.lineWidth = wide * (1 + 0.13 * Math.sin(i * 0.31 + take) + 0.09 * rough(i + take));
        pen.beginPath();
        for (let k = i - 1; k < Math.min(i + step, points.length); k++) pen.lineTo(points[k][0] + thick * 0.05 * rough(k + take + 0.3), points[k][1] + thick * 0.05 * rough(k + take + 0.7));
        pen.stroke();
      };
      for (let i = 1; i < points.length + step; i += step) { stroke(i, navy, thick); stroke(i - step, red, thick * 0.46); }
      // The plugs, pushed into the button and the phone, drawn like the cord: an uneven line that runs past where it began, and red a little off it
      for (const [side, seed] of [[along, 0], [back, 50]] as const) {
        const at = ([far, off]: Point, n: number): Point => {
          const [x, y] = side(far + 0.07 * rough(n + seed + take)), o = (off + 0.09 * rough(n + seed + take + 0.5)) * thick;
          return stacked && side === along ? [x + o, y] : [x, y + o];
        };
        const shape = PLUG.map(at), line = [...shape, ...shape.slice(0, 3)].flatMap((p, n, all) => n ? [[(all[n - 1][0] + p[0]) / 2, (all[n - 1][1] + p[1]) / 2], [(all[n - 1][0] + p[0] * 6 + (all[n + 1] ?? p)[0]) / 8, (all[n - 1][1] + p[1] * 6 + (all[n + 1] ?? p)[1]) / 8]] : []);
        pen.fillStyle = red;
        pen.beginPath();
        for (const [x, y] of line) pen.lineTo(x + thick * 0.07, y + thick * 0.09);
        pen.fill();
        pen.strokeStyle = navy;
        const mark = (from: number[], to: number[], n: number) => {
          pen.lineWidth = thick * (0.31 + 0.07 * Math.sin(n * 0.7 + seed) + 0.06 * rough(n + seed + take));
          pen.beginPath();
          pen.moveTo(from[0], from[1]);
          pen.lineTo(to[0], to[1]);
          pen.stroke();
        };
        line.forEach((p, n) => n && mark(line[n - 1], p, n));
        if (!seed) mark(at([1.35, -0.45], 20), at([1.25, 0.5], 21), 22); // a ridge, hidden on the phone's
      }

      // Confetti in marker strokes, bursting from behind my head and falling
      if (sent) for (let k = 0; k < 34; k++) {
        const out = size * (0.72 + 0.22 * rough(k)) * (1 - Math.exp(-5 * cheer)), way = Math.PI * (1.12 - 1.24 * (k + 0.5) / 34), spin = way + 7 * cheer * rough(k + 0.5);
        const box = me.current!, x = box.offsetLeft + size * 0.52 + out * Math.cos(way), y = box.offsetTop + size * 0.42 - out * 0.85 * Math.sin(way) + size * 0.3 * cheer ** 2, long = thick * (0.8 + 0.3 * rough(k + 0.2));
        pen.strokeStyle = confetti[k % 3];
        pen.lineWidth = thick * 0.75;
        pen.beginPath();
        for (const end of [-1, 1]) pen.lineTo(x + end * long * Math.cos(spin), y + end * long * Math.sin(spin));
        pen.stroke();
      }
    };

    const tick = (now: number) => {
      const passed = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += passed;
      power = Math.min(1, Math.max(0, power + (on ? passed : -passed) * 5));
      const before = rung;
      if (on) rung += passed;
      if (before < RINGS && rung >= RINGS) setStep(2);
      const turn = Math.floor((rung - NUDGE) / TURN);
      if (turn >= 0 && turn !== Math.floor((before - NUDGE) / TURN)) setStep(turn % 2 ? 5 : 3);
      const beat = on && rung > NUDGE ? (rung - NUDGE) % 1.6 / 0.6 : 1; // two hops, then a rest
      button.current!.style.translate = beat < 1 ? `0 ${-9 * (1 - beat) * Math.abs(Math.sin(beat * 2 * Math.PI))}px` : "";
      // Ring-ring; I stretch up with a start at the first one, from the waist, so no gap shows below me
      const loud = [0, 0.65].reduce((sum, at) => sum + Math.sin(Math.PI * Math.min(1, Math.max(0, (rung - at) / 0.5))), 0), start = 0.07 * Math.exp(-5 * rung) * Math.sin(16 * rung);
      bell.current!.style.rotate = on && rung < RINGS ? `${5 * loud * Math.sin(rung * 70)}deg` : "";
      if (sent) cheer += passed;
      const up = sent ? 0.07 * Math.abs(Math.sin(cheer / 0.42 * Math.PI)) * Math.exp(-0.9 * cheer) : on && rung < RINGS ? start : 0; // I hop when I cheer
      jump.current!.style.scale = up ? `${1 - up / 2} ${1 + up}` : "";
      draw();
      frame = on || power ? requestAnimationFrame(tick) : 0;
    };
    const run = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } };
    ring.current = to => {
      if (sent || to === hovered) return; // clicking also focuses the button, which shouldn't ring again
      hovered = to;
      setStep(to ? still ? 2 : 1 : 0);
      clearTimeout(later);
      if (to && still) later = window.setInterval(() => setStep(now => now === 3 ? 5 : 3), TURN * 1000);
      on = to && !still;
      rung = 0;
      if (on) run();
    };
    send.current = go => {
      if (still) return go();
      if (sent) return;
      sent = on = true;
      rung = Infinity; // no more ringing or hinting
      setStep(4);
      later = window.setTimeout(go, CHEER * 1000);
      run();
    };

    const sized = new ResizeObserver(draw);
    [section, words].forEach(el => sized.observe(el.current!));
    return () => { clearTimeout(later); sized.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <div ref={section} className="relative flex flex-col gap-26 overflow-clip bg-[#F5F0E8] px-6 pt-16 -mx-4 sm:gap-14 sm:-mx-8 sm:px-10 md:-mx-12 md:px-16 lg:-mx-16 lg:flex-row lg:items-end lg:justify-between lg:gap-0 lg:pt-12" style={{ marginTop: "5rem", marginBottom: "-5rem" }}>
      <div ref={words} className="lg:self-center lg:pb-12">
        <p className="-ml-[0.065em] font-bold text-[#181a18] text-[clamp(3rem,8vw*var(--zoom-fix),4.5rem)] lg:text-[clamp(3.75rem,10vw*var(--zoom-fix)-42px,9rem)]" style={{ lineHeight: 0.98, letterSpacing: "-0.045em" }}>
          Impressed?<br /><span className="text-[#7EC8E3]">Let&rsquo;s talk.</span>
        </p>
        <div ref={button} className="relative z-10 mt-6 w-fit md:mt-9" onMouseEnter={() => ring.current(true)} onMouseLeave={() => ring.current(false)} onFocus={() => ring.current(true)} onBlur={() => ring.current(false)}>
          <CtaButton href="/contact" onNavigate={e => { e.preventDefault(); send.current(() => router.push("/contact")); }}>Get in Touch</CtaButton>
        </div>
      </div>

      <canvas ref={cord} aria-hidden="true" className="absolute inset-0 h-full w-full pointer-events-none" />

      {/* A little below the edge, so the phone can rock without showing its cut-off bottom */}
      <div ref={me} aria-hidden="true" className="relative -mb-2.5 w-[78vw] max-w-[420px] shrink-0 self-end lg:w-[37vw] lg:max-w-[620px]">
        <div ref={jump} className="origin-bottom">
          {POSES.map((src, i) => <Image key={i} src={src} alt="" sizes={SIZES} className={`h-auto w-full ${i ? "absolute inset-0" : ""} ${step === i ? "" : "opacity-0"}`} />)}
        </div>
        <Image ref={bell} src={phone} alt="" sizes={SIZES} className={`absolute inset-0 h-auto w-full origin-[17%_100%] ${step > 1 ? "opacity-0" : ""}`} />
        <span ref={plug} className="absolute left-[8%] top-[92%]" />
        {LINES.map((line, i) => (
          <div key={i} className={`speech-sway absolute bottom-[calc(100%+20px)] left-[36%] w-max origin-bottom-left pointer-events-none transition-[opacity,scale] duration-250 ease-[cubic-bezier(0.3,1.5,0.5,1)] motion-reduce:transition-none lg:bottom-[62%] lg:left-auto lg:right-[92%] lg:origin-[120%_90%] ${step === i ? "talking" : "scale-50 opacity-0"}`}>
            <div className="speech" style={{ borderRadius: 20, borderWidth: 6 }}>
              <svg viewBox="0 0 34 30" className="max-lg:left-[22%]! max-lg:bottom-[-22px]! max-lg:rotate-90" style={{ width: 25, bottom: 10, strokeWidth: 8 }}><path d="M0 -20C5 4 17 20 38 27 24 36 8 35 0 25" /></svg>
            </div>
            <p className="relative px-6 py-4 text-[clamp(15px,1.6vw*var(--zoom-fix),28px)] leading-tight font-extrabold text-[#181a18]">{line}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
