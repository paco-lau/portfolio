"use client";

import { useEffect, useRef, useState } from "react";

export type Krillion = { date: string; question: string; answer: string };

// Like the gold krill in the game: curled up, with its tail tucked under and its antennae swept back
const BODY = "M-33 -5C-26 -12 -16 -17 -4 -18C16 -20 31 -8 31 10C31 26 18 37 0 36L-2 24C8 24 14 17 12 10C10 5 2 4 -8 5C-18 6 -24 1 -33 -5Z";
const TAIL = "M0 28C-7 14 -18 11 -21 16C-21 24 -12 30 0 30ZM0 30C-10 28 -21 30 -22 35C-17 42 -6 40 1 35Z";
const FEELERS = "M-22 -11C-27 -28 -16 -41 5 -42M-17 -13C-18 -26 -6 -33 11 -30M-14 5L-19 14M-8 5L-11 15M-2 5L-3 14";

// The drops when one lands in the water: how far to the side and up each goes, and its size (px)
const SPLASH = [[-46, 16, 8], [-31, 40, 13], [-13, 27, 9], [3, 54, 12], [17, 33, 8], [32, 46, 10], [49, 20, 12]];

/** A gold krill for each one in a krillion answer, swimming around its box (.krill in globals.css). Hovering one stops it, and clicking it shows the question and my answer */
export default function Krillions({ items }: { items: Krillion[] }) {
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<{ n: number; x: number; y: number; up: boolean }>(); // which one, and where its note goes

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!(e.target as Element).closest("[data-krillion]")) setOpen(undefined); };
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(undefined); };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", escape); };
  }, [open]);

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
      {items.map(({ answer }, n) => (
        <button key={answer} type="button" data-krillion aria-label={`One in a krillion answer ${n + 1}`} aria-expanded={open?.n === n} data-cursor={open?.n === n ? undefined : "Click me!"} onClick={e => show(n, e.currentTarget)}
          className="krill p-2 outline-none" style={{ "--lap": `${22 + n % 3 * 7}s`, "--start": `${-n * 5 - 3}s`, "--deep": `${n % 3 * 14}cqh`, "--rest": `${15 + n % 3 * 30}cqw`, "--drop": `${1.1 + n * 0.4}s` } as React.CSSProperties}>
          <svg viewBox="-38 -47 74 92" aria-hidden="true" fill="none" stroke="#3a4157" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-16 overflow-visible sm:w-20">
            <g filter="url(#marker-krill)">
              <path strokeWidth="6" d={FEELERS} /><path stroke="#F2BE45" strokeWidth="2.4" d={FEELERS} />
              <path fill="#F2BE45" d={TAIL} />
              <path className="krill-body" fill="#F2BE45" d={BODY} />
              <path stroke="#fff3c4" strokeWidth="2.6" d="M-12 -12Q-6 -14 -1 -14M9 -14L12 -13M23 -7L25 -4" />
              <path strokeWidth="2.2" d="M4 -18C0 -10 0 -2 3 5M18 -14C14 -7 11 -1 9 5M29 -1C22 1 17 4 13 9M30 15C24 14 18 13 13 14M22 29C18 25 15 22 10 20M9 35C8 31 7 27 4 24" />
              <circle cx="-15" cy="-5" r="4" fill="#3a4157" stroke="none" /><circle cx="-16.5" cy="-6.5" r="1.3" fill="#fff" stroke="none" />
            </g>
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
