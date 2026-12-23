"use client";

import { useEffect, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";

export type Box = [x: number, y: number, width: number, height: number];
const PHONE = "(max-width: 639px)", REACH = 26; // REACH: how far a tap can miss a pin by (px)

/** The map and its pins. Phones can enlarge the parts where the pins are too close to tap (`views`; the first is the whole map), with the buttons under it or by tapping those pins.
 *  A pin's `data-region` is the view it needs, if any. Pins are placed with --bx, --by, --bw and --bh, the part of the map that's showing */
export default function ZoomMap({ views, map, children }: { views: Record<string, Box>; map: ReactNode; children: ReactNode }) {
  const names = Object.keys(views), [view, setView] = useState(names[0]);
  const [x, y, width, height] = views[view];

  // Turning the phone sideways can make it wide enough for the whole map
  useEffect(() => {
    const phone = matchMedia(PHONE), reset = () => { if (!phone.matches) setView(names[0]); };
    phone.addEventListener("change", reset);
    return () => phone.removeEventListener("change", reset);
  });

  const tap = (e: MouseEvent<HTMLElement>) => {
    const far = (el: Element) => { const r = el.getBoundingClientRect(); return r.width ? Math.hypot(r.x + r.width / 2 - e.clientX, r.y + r.height / 2 - e.clientY) : Infinity; };
    const hit = (e.target as Element).closest("button");
    const pin = hit ?? [...e.currentTarget.querySelectorAll("button")].filter(el => far(el) < REACH).sort((a, b) => far(a) - far(b))[0];
    if (pin?.dataset.region && view === names[0] && matchMedia(PHONE).matches) { e.stopPropagation(); setView(pin.dataset.region); }
    else if (!hit) pin?.click();
  };

  return (
    <>
      <div className="group/map relative z-10 mx-1.5" data-view={view} onClickCapture={tap} style={{ aspectRatio: `${width} / ${height}`, "--bx": x, "--by": y, "--bw": width, "--bh": height } as CSSProperties}>
        <svg viewBox={views[view].join(" ")} aria-hidden="true" className="absolute inset-0 size-full rounded-xl" fill="none" strokeLinecap="round" strokeLinejoin="round">{map}</svg>
        {children}
      </div>
      <div className="relative mt-3 flex justify-center gap-2 sm:hidden" role="group" aria-label="Zoom the map">
        {names.map(name => <button key={name} type="button" aria-pressed={view === name} onClick={() => setView(name)} className="min-h-10 rounded-full border-3 border-[#3a4157] px-4 text-sm font-bold aria-pressed:bg-[#7EC8E3]">{name}</button>)}
      </div>
    </>
  );
}
