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
import { clamp, mix } from "./CanvasTitle";
import CtaButton from "./CtaButton";
import { LAND, LOOSE, PLUGGED, SETTLED, drawCord, ink, rough, settling, type Point } from "./phoneCord";

const SIZES = "(min-width: 1676px) 620px, (min-width: 1024px) 37vw, (min-width: 539px) 420px, 78vw";
const POSES = [waiting, surprised, talking, hopeful, cheering, confused];
const LINES = ["I’m free to talk!", "Oh!", "Hello?", <>Psst&hellip;<br />just click it.</>, "Yay!", <>Hello&hellip;<br />is anyone there?</>]; // waiting, ringing, picked up, still not clicked, clicked, and puzzled, which takes turns with still not clicked
const RINGS = 1.3, NUDGE = RINGS + 3, TURN = 3.2, CHEER = 0.9; // seconds into hovering: when I pick up, after two rings, and when I hint at clicking. TURN: how long I say each hint. CHEER: how long I celebrate a click before the page opens

let plugged = false; // since the page loaded

/** The end of the home page: I'm waiting beside my phone, and its curly cord runs to the "Get in Touch" button.
 *  The first time I'm scrolled to, I hop up and the cord leaps over and plugs into the button, which is gray until then.
 *  Hovering the button makes the cord wiggle and the phone ring, which surprises me, then I pick up. After a while without a click I look hopeful and say to click it, then puzzled that nobody's there, in turns, and it hops. A click makes me cheer, with confetti, before the contact page opens. Until then it's hung up, so it's clear the button starts the call.
 *  Below 1024px I'm under the button, and my bubble is above my head.
 *  The bubble uses the ink filters in Peek (TennisBall.tsx), which is on the same page. */
export default function LetsTalk() {
  const [step, setStep] = useState(0), [ready, setReady] = useState(plugged); // whether I can talk yet
  const section = useRef<HTMLDivElement>(null), words = useRef<HTMLDivElement>(null), button = useRef<HTMLDivElement>(null), me = useRef<HTMLDivElement>(null);
  const plug = useRef<HTMLSpanElement>(null), bell = useRef<HTMLImageElement>(null), jump = useRef<HTMLDivElement>(null), cord = useRef<HTMLCanvasElement>(null), ring = useRef<(on: boolean) => void>(() => {}), send = useRef<(go: () => void) => void>(() => {});
  const router = useRouter();

  // Layout, so it stops as the section is removed: the ResizeObserver would otherwise draw once more without it
  useLayoutEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pen = cord.current!.getContext("2d")!, navy = ink(pen, [60, 67, 90]), red = ink(pen, [222, 92, 78]), confetti = [red, ink(pen, [242, 190, 69]), ink(pen, [126, 200, 227])];
    let clicked: (() => void) | undefined; // before I'd arrived: where it goes
    let frame = 0, hovered = false, on = false, sent = false, cheer = 0, power = 0, time = 0, rung = 0, last = 0, coils = 0, later = 0, intro = plugged || still ? Infinity : -1; // intro: how long I've been arriving, -1 until I'm scrolled to; power: how much the cord wiggles, 0-1; rung: how long the button has been hovered; later: the hint without motion, or the page change; cheer: how long since the click

    const draw = () => {
      const { left, top, width, height } = section.current!.getBoundingClientRect(), from = button.current!.querySelector(".cta-pill")!.getBoundingClientRect(), to = plug.current!.getBoundingClientRect();
      const size = me.current!.offsetWidth, thick = Math.max(7.5, size * 0.02), stacked = innerWidth < 1024;
      const sharp = Math.min(2, devicePixelRatio), cols = Math.floor(width * sharp), rows = Math.floor(height * sharp);
      if (cord.current!.width !== cols || cord.current!.height !== rows) Object.assign(cord.current!, { width: cols, height: rows });
      pen.setTransform(sharp, 0, 0, sharp, 0, 0);
      pen.clearRect(0, 0, width, height);
      if (intro < LOOSE) return;

      const end: Point = [to.left - left, to.top - top];
      const pop = parseFloat(button.current!.style.scale) || 1, midX = from.left - left + from.width / 2, midY = from.top - top + from.height / 2; // the cord holds still while the button pops
      coils = drawCord(pen, navy, red, { end, midX, midY, wide: from.width / pop, high: from.height / pop, size, thick, stacked, intro, time, power, coils });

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

    // Me below the edge and the button gray, then how I arrive. Once it's over, everything's back to how it is without it
    const arrive = () => {
      const over = intro >= SETTLED, up = 1 - (1 - clamp(intro / LAND)) ** 3, on = intro - PLUGGED, landed = intro - LAND * 0.7, lit = clamp(on / 0.12);
      for (const el of [jump.current!, bell.current!]) el.style.translate = over ? "" : `0 ${104 * (1 - up)}%`;
      const squash = landed > 0 && !over ? 0.1 * Math.exp(-5 * landed) * Math.sin(15 * landed) : 0;
      jump.current!.style.scale = squash ? `${1 - squash / 2} ${1 + squash}` : "";
      Object.assign(button.current!.style, over ? { filter: "", scale: "" } : { filter: `grayscale(${1 - lit}) contrast(${mix(0.5, 1, lit)}) brightness(${mix(1.37, 1, lit)})`, // solid, so the plug doesn't show through
        scale: on > 0 ? `${1 + 0.2 * Math.exp(-6 * on) * Math.sin(16 * on) * settling(on)}` : "" });
      if (over) { intro = Infinity; coils = 0; plugged = true; setReady(true); if (clicked) send.current(clicked); else if (hovered) heed(); }
    };

    const tick = (now: number) => {
      const passed = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (on || intro < PLUGGED + 0.35 || intro === Infinity) time += passed; // the lines stop redrawing as the jolt dies down
      power = Math.min(1, Math.max(0, power + (on ? passed : -passed) * 5));
      intro += passed * (clicked ? 2.4 : hovered ? 1.7 : 1); // hurries if the button's already hovered or clicked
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
      if (intro < Infinity) arrive();
      draw();
      frame = on || power || intro < Infinity ? requestAnimationFrame(tick) : 0;
    };
    const run = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } };
    const heed = () => {
      setStep(hovered ? still ? 2 : 1 : 0);
      clearTimeout(later);
      if (hovered && still) later = window.setInterval(() => setStep(now => now === 3 ? 5 : 3), TURN * 1000);
      on = hovered && !still;
      rung = 0;
      if (on) run();
    };
    ring.current = to => {
      if (sent || to === hovered) return; // clicking also focuses the button, which shouldn't ring again
      hovered = to;
      if (intro === Infinity) heed(); // it can't ring until it's plugged in
      else if (intro < 0) { intro = 0; run(); }
    };
    send.current = go => {
      if (still) return go();
      if (sent) return;
      if (intro < Infinity) { // plug in first
        clicked = go;
        intro = Math.max(0, intro);
        return run();
      }
      sent = on = true;
      rung = Infinity; // no more ringing or hinting
      setStep(4);
      later = window.setTimeout(go, CHEER * 1000);
      run();
    };

    arrive();
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || intro >= 0) return;
      intro = 0;
      run();
    }, { threshold: 0.35 });
    if (intro < 0) seen.observe(me.current!);
    const sized = new ResizeObserver(draw);
    [section, words].forEach(el => sized.observe(el.current!));
    return () => { clearTimeout(later); sized.disconnect(); seen.disconnect(); cancelAnimationFrame(frame); };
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
          <div key={i} className={`speech-sway absolute bottom-[calc(100%+20px)] left-[36%] w-max origin-bottom-left pointer-events-none transition-[opacity,scale] duration-250 ease-[cubic-bezier(0.3,1.5,0.5,1)] motion-reduce:transition-none lg:bottom-[62%] lg:left-auto lg:right-[92%] lg:origin-[120%_90%] ${ready && step === i ? "talking" : "scale-50 opacity-0"}`}>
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
