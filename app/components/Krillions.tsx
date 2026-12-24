"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Diver from "./Diver";

export type Krillion = { date: string; question: string; answer: string };

// Like the gold krill in the game: curled up, with its tail tucked under and its antennae swept back
const BODY = "M-33 -5C-26 -12 -16 -17 -4 -18C16 -20 31 -8 31 10C31 26 18 37 0 36L-2 24C8 24 14 17 12 10C10 5 2 4 -8 5C-18 6 -24 1 -33 -5Z";
const TAIL = "M0 28C-7 14 -18 11 -21 16C-21 24 -12 30 0 30ZM0 30C-10 28 -21 30 -22 35C-17 42 -6 40 1 35Z";
const FEELERS = "M-22 -11C-27 -28 -16 -41 5 -42M-17 -13C-18 -26 -6 -33 11 -30M-14 5L-19 14M-8 5L-11 15M-2 5L-3 14";
const SCARED = "M-23 -11C-31 -22 -33 -34 -30 -45M-17 -13C-20 -25 -17 -37 -10 -46M-8 5L-10 15M-2 5L-1 14"; // its antennae shoot up

// What I say when someone keeps dragging a krill, more fed up each time
const LINES = ["Hey! Put my krill down!", "Again?! I just told you!", "They have families,\nyou know.", "That's it. I'm calling\nkrill control."];
const GASP = LINES.push("Put them back\nin the water!\nThey can't breathe!") - 1, FED_UP = GASP - 1;
const SURFACE = 0.2; // how far down the tank the water starts

// The drops when one lands in the water: how far to the side and up each goes, and its size (px)
const SPLASH = [[-46, 16, 8], [-31, 40, 13], [-13, 27, 9], [3, 54, 12], [17, 33, 8], [32, 46, 10], [49, 20, 12]];

/** A gold krill for each one in a krillion answer, swimming around its box (.krill in globals.css). Hovering one stops it, and clicking it shows the question and my answer.
 *  They can be dragged around the tank, which scares them, and out of the water, where they gasp. After about 2 seconds of it I swim over to complain (Diver.tsx), and leave once it's let go */
export default function Krillions({ items }: { items: Krillion[] }) {
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<{ n: number; x: number; y: number; up: boolean }>(); // which one, and where its note goes

  const drag = useRef<{ x: number; y: number; left: number; top: number; room: DOMRect; krill: DOMRect; moved: boolean }>(null);
  const [held, setHeld] = useState<number>(), [air, setAir] = useState(false), [out, setOut] = useState(false), [line, setLine] = useState(-1);
  const told = useRef(0); // how many times I've complained

  const [here, setHere] = useState(false), swimming = useRef(true); // whether I've arrived. The timers only need to know as they start, so they get a ref

  // Each visit they start somewhere else, spread out across the tank and facing either way. `far` is how far right, 0-1
  useLayoutEffect(() => {
    const first = Math.random();
    box.current!.querySelectorAll<HTMLElement>(".krill").forEach((krill, n, all) => {
      const far = (first + n / all.length) % 1, lap = Math.random() < 0.5 ? 0.45 - 0.42 * far : 0.52 + 0.42 * far; // swimming left, or back right (krill-swim), but never mid-turn
      krill.style.setProperty("--start", `calc(var(--lap) * ${-lap})`);
    });
  }, []);

  // I set off early, as it takes me 1.5 seconds to swim over. If it's let go before I'm there, I turn back
  useEffect(() => {
    const away = swimming.current;
    const later = held === undefined ? setTimeout(() => setOut(false), away ? 0 : 1800) : setTimeout(() => { setOut(true); setLine(air ? GASP : Math.min(told.current, FED_UP)); }, away ? (air ? 150 : 600) : air ? 500 : 2000);
    return () => clearTimeout(later);
  }, [held, air]);
  useEffect(() => { if (here && line !== GASP) told.current++; }, [here, line]);
  const arrive = useCallback((yes: boolean) => { swimming.current = !yes; setHere(yes); }, []);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!(e.target as Element).closest("[data-krillion]")) setOpen(undefined); };
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(undefined); };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", escape); };
  }, [open]);

  // A dragged krill is moved with margins, as the swimming has the rest
  const press = (e: React.PointerEvent<HTMLElement>) => {
    if (e.button) return;
    const { marginLeft, marginTop } = getComputedStyle(e.currentTarget);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, left: parseFloat(marginLeft), top: parseFloat(marginTop), room: box.current!.getBoundingClientRect(), krill: e.currentTarget.getBoundingClientRect(), moved: false };
  };
  const move = (n: number, e: React.PointerEvent<HTMLElement>) => {
    const d = drag.current, { style } = e.currentTarget;
    if (!d || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const x = e.clientX - d.x, y = e.clientY - d.y, { room, krill } = d;
    if (!d.moved && Math.hypot(x, y) < 6) return; // still a click
    if (!d.moved) { d.moved = true; setOpen(undefined); setHeld(n); }
    style.transition = "none";
    const down = Math.max(room.top - krill.top, Math.min(room.bottom - krill.bottom, y));
    style.marginLeft = `${d.left + Math.max(room.left - krill.left, Math.min(room.right - krill.right, x))}px`;
    style.marginTop = `${d.top + down}px`;
    setAir(krill.top + krill.height / 2 + down < room.top + room.height * SURFACE);
  };
  /** It swims on from where it was dropped: its swim skips to the moment it's that far across, facing the same way, then it slowly drifts to its usual depth. Out of the water, it falls back in first */
  const release = ({ currentTarget: krill }: React.PointerEvent<HTMLElement>) => {
    if (!drag.current?.moved) return;
    setHeld(undefined); setAir(false);
    const swim = krill.getAnimations().find(a => (a as CSSAnimation).animationName === "krill-swim"), { style } = krill;
    if (!swim) return; // reduced motion: it stays there
    const { left, top } = krill.getBoundingClientRect(), lap = swim.effect!.getComputedTiming().duration as number, now = swim.currentTime as number, start = now - now % lap, half = now % lap < lap / 2 ? 0.01 : 0.51;
    style.marginLeft = style.marginTop = "0px";
    const at = (t: number) => { swim.currentTime = t; return krill.getBoundingClientRect(); };
    const off = (t: number) => Math.abs(at(t).left - left);
    const best = Array.from({ length: 90 }, (_, i) => start + lap * (half + i / 90 * 0.45)).map(t => [t, off(t)]).sort((a, b) => a[1] - b[1])[0][0], from = at(best);
    style.marginLeft = `${left - from.left}px`; style.marginTop = `${top - from.top}px`;
    krill.getBoundingClientRect(); // so it drifts from here
    style.transition = air ? "margin 0.7s cubic-bezier(0.5, 0, 0.7, 1.4)" : "margin 7s ease-in-out";
    style.marginLeft = style.marginTop = "0px";
  };

  const show = (n: number, krill: Element) => {
    if (open?.n === n) return setOpen(undefined);
    const b = box.current!.getBoundingClientRect(), k = krill.getBoundingClientRect(), up = k.top - b.top > b.bottom - k.bottom; // on the side with more room
    setOpen({ n, x: k.left + k.width / 2 - b.left, y: up ? b.bottom - k.top + 6 : k.bottom - b.top + 6, up });
  };

  return (
    <div ref={box} className="tank absolute inset-0 [container-type:size]">
      {/* The krill are drawn with the map's marker: a wobbly line */}
      <svg className="absolute size-0" aria-hidden="true">
        <filter id="marker-krill" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="3.2" xChannelSelector="R" yChannelSelector="G" /></filter>
      </svg>
      <Diver out={out} mood={held === undefined ? "calm" : line === GASP && air ? "panicking" : "pointing"} onHere={arrive}>
        {LINES.map((says, i) => (
          <div key={says} className={`speech-sway absolute bottom-[calc(100%+20px)] left-[15%] w-max origin-bottom-left transition-[opacity,scale] duration-250 ease-[cubic-bezier(0.3,1.5,0.5,1)] motion-reduce:transition-none ${out && here && line === i ? "talking" : "scale-50 opacity-0"}`}>
            <div className="speech"><svg viewBox="0 0 34 30" className="left-[22%]! bottom-[-20px]! rotate-90" style={{ width: 22 }}><path d="M0 -20C5 4 17 20 38 27 24 36 8 35 0 25" /></svg></div>
            <p className="relative px-4 py-2.5 text-[15px] leading-snug font-bold whitespace-pre">{says}</p>
          </div>
        ))}
      </Diver>
      {items.map(({ answer }, n) => (
        <button key={answer} type="button" data-krillion aria-label={`One in a krillion answer ${n + 1}`} aria-expanded={open?.n === n} data-cursor={open?.n === n ? undefined : "Click or drag me!"} data-held={held === n || undefined} data-air={(held === n && air) || undefined}
          onClick={e => { if (!drag.current?.moved) show(n, e.currentTarget); drag.current = null; }} onPointerDown={press} onPointerMove={e => move(n, e)} onLostPointerCapture={release}
          className="krill p-2 outline-none" style={{ "--lap": `${22 + n % 3 * 7}s`, "--deep": `${n % 3 * 14}cqh`, "--rest": `${15 + n % 3 * 30}cqw`, "--drop": `${1.1 + n * 0.4}s` } as React.CSSProperties}>
          <svg viewBox="-38 -47 74 92" aria-hidden="true" fill="none" stroke="#3a4157" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-16 overflow-visible sm:w-20">
            <g filter="url(#marker-krill)">
              <path strokeWidth="6" d={held === n ? SCARED : FEELERS} /><path stroke="#F2BE45" strokeWidth="2.4" d={held === n ? SCARED : FEELERS} />
              <path className="krill-skin" fill="#F2BE45" d={TAIL} />
              <path className="krill-body krill-skin" fill="#F2BE45" d={BODY} />
              <path stroke="#fff3c4" strokeWidth="2.6" d="M-12 -12Q-6 -14 -1 -14M9 -14L12 -13M23 -7L25 -4" />
              <path strokeWidth="2.2" d="M4 -18C0 -10 0 -2 3 5M18 -14C14 -7 11 -1 9 5M29 -1C22 1 17 4 13 9M30 15C24 14 18 13 13 14M22 29C18 25 15 22 10 20M9 35C8 31 7 27 4 24" />
              {held === n
                ? <><circle cx="-14" cy="-6" r="7.5" fill="#fff" strokeWidth="2.4" /><circle cx="-15.5" cy="-5.5" r="2" fill="#3a4157" stroke="none" /><path className="krill-mouth" fill="#DE5C4E" strokeWidth="2.6" d="M-26 0C-28 7 -26 12 -22 12C-18 12 -16 7 -18 2Q-22 -1 -26 0Z" /></>
                : <><circle cx="-15" cy="-5" r="4" fill="#3a4157" stroke="none" /><circle cx="-16.5" cy="-6.5" r="1.3" fill="#fff" stroke="none" /></>}
            </g>
            {held === n && <path fill="#7EC8E3" strokeWidth="2.4" d="M8 -27C4 -33 8 -36 11 -40C14 -35 16 -31 13 -27Q10 -24 8 -27ZM22 -21C20 -25 23 -28 26 -31C28 -27 29 -24 27 -21Q24 -18 22 -21Z" />}
          </svg>
          <span className="splash" aria-hidden="true">{SPLASH.map(([x, y, size]) => <i key={x} style={{ "--x": x, "--y": y, width: size, height: size } as React.CSSProperties} />)}</span>
        </button>
      ))}
      <div aria-live="polite">
        {open && (
          <div data-krillion className="absolute z-10 w-68 -translate-x-1/2 rounded-2xl border-3 border-[#3a4157] overflow-hidden bg-[#fffdf8] leading-snug sm:w-80"
            style={{ left: `clamp(var(--half), ${open.x}px, 100% - var(--half))`, [open.up ? "bottom" : "top"]: open.y, "--half": "min(50%, 10.75rem)" } as React.CSSProperties}>
            <p className="flex items-center justify-between border-b-3 border-[#3a4157] bg-[#F2BE45] px-4 py-1.5 font-extrabold">One in a krillion <span className="text-sm font-semibold">{items[open.n].date}</span></p>
            <div className="px-4 pt-2.5 pb-3">
              <p className="text-[15px]">{items[open.n].question}</p>
              <p className="mt-1.5 flex items-baseline gap-2 text-sm"><span className="opacity-65">I said</span> <span className="text-3xl leading-none font-extrabold tracking-[-0.03em]">{items[open.n].answer}.</span></p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
