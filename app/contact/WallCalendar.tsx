"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import paco from "../../assets/about/paco-waiting.webp";
import frame from "../../assets/contact/calendar-frame.webp";
import confetti from "./confetti";

// My Cal.com page. Its hours, length and calendar are set there; anyone may read its free times and book, so there's no key
const EVENT = { username: "paco-lau-ykfcll", eventTypeSlug: "30min" };
const PAGE = `https://cal.com/${EVENT.username}/${EVENT.eventTypeSlug}`;
const cal = async (path: string, version: string, init?: RequestInit) => {
  const res = await fetch(`https://api.cal.com/v2/${path}`, { ...init, headers: { "cal-api-version": version, "Content-Type": "application/json" } });
  if (!res.ok) throw new Error(`Cal.com: ${res.status}`);
  return (await res.json()).data;
};

type Free = Record<string, { start: string }[]>; // by day, like "2027-01-05", in the visitor's time zone
const keyOf = (d: Date) => `${d.getFullYear()}-${`${d.getMonth() + 1}`.padStart(2, "0")}-${`${d.getDate()}`.padStart(2, "0")}`;
const zone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
const say = (d: Date, how: Intl.DateTimeFormatOptions) => d.toLocaleString("en-US", how);
const clock = (start: string) => say(new Date(start), { hour: "numeric", minute: "2-digit" }).split(/\s/); // ["10:30", "AM"]
// "Pacific Time, PST, UTC−8". Places without a short name, like Hong Kong, only get the offset
const zoneName = (d: Date) => [...new Set((["longGeneric", "short", "shortOffset"] as const).map(timeZoneName => say(d, { timeZoneName }).split(/[AP]M /)[1].replace("GMT", "UTC").replace("-", "−")))].join(", ");

// My handwriting, each in a box 20 wide (M and W 24, a colon 10) and 30 tall
const INK: Record<string, string> = {
  0: "M10 3C4 3 3 10 3 15C3 21 5 27 10 27C15 27 17 21 17 15C17 9 15 3 9 3.5",
  1: "M5.5 8C8 7 10 5 11 3C11 11 10.5 19 11 27",
  2: "M4 9C4 2 16 1 16 9C16 15 8 20 4 26.5C8 25.5 13 26 17 26",
  3: "M4 5C9 1 16 3 15 8.5C14.5 12.5 11 14 8 14C13 13.5 17 16.5 16.5 21C16 27.5 7 28.5 3.5 24",
  4: "M12 3C9 9 6 14 3 19C8 18.5 13 19 18 18.5M13 12C13 17 12.5 22 13 27.5",
  5: "M16 3.5C12 4 9 3.5 6 4C5.5 7 5 10 4.5 13.5C9 10.5 16.5 12 16.5 19C16.5 27 8 28.5 3.5 24.5",
  6: "M14 3C8 6 4 12 4 19C4 25 7 27.5 10.5 27.5C14.5 27.5 17 24.5 16.5 20.5C16 16 12 14 9 15C6.5 16 4.5 18 4 20",
  7: "M3.5 4C8 4.5 12 3.5 16.5 4C13 11 10 19 8.5 27.5",
  8: "M14.5 6C12 2 5 3 5 8C5 14 16.5 15 16.5 21.5C16.5 28.5 4 28.5 4 21.5C4 15 14.5 13.5 14.5 6",
  9: "M16 10C15.5 4 10 2 7 4C3 6.5 3 14 8 15.5C12 16 15.5 13 16 9C16.5 16 14.5 22 10 27.5",
  ":": "M5 10.5L5 11M5 21L5 21.5",
  S: "M16 6C13 1.5 5 3 5 8.5C5 14 16 14.5 16 21C16 27.5 7 29 3.5 23.5",
  M: "M3 27C3.5 19 4 11 4.5 3.5C7 9 9.5 14 12 19C14.5 14 17 9 19 3.5C20 11 20.5 19 21 27",
  T: "M3 4.5C8 4 13 4.5 18 4M10.5 4.5C10.5 12 10 20 10.5 27.5",
  W: "M2 4C4 12 5.5 19 7.5 27C9 21 10.5 15 12 10C14 15 15.5 21 17 27C19 19 20.5 12 22 4",
  F: "M5 27.5C5 19 4.5 11 5 4C9 4.5 13 3.5 17 4M5 14.5C9 14.5 11 14 14.5 14.5",
};
// "Today" and the two lines under the date, as the outlines of marker strokes, a little thicker in places
const TODAY = "M3 8.9Q4.5 10.4 6.7 9.9Q9 9.4 11.2 9.1Q13.4 8.8 15.7 8.6Q18 8.4 20.4 8.1Q22.7 7.8 25 7.3Q27.3 6.8 28.4 5.5Q29.5 4.1 28.1 3.1Q26.7 2.2 24.4 2.3Q22.1 2.5 19.8 2.6Q17.6 2.8 15.3 2.8Q13 2.9 10.6 3Q8.2 3.1 5.8 3.4Q3.5 3.6 2.5 5.5Q1.5 7.4 3 8.9ZM14.2 4.6Q12.6 5.8 12.6 8.2Q12.5 10.6 12.3 13Q12.1 15.4 11.8 17.8Q11.6 20.3 11.4 22.7Q11.3 25.2 11.4 27.6Q11.6 30.1 13.1 31.3Q14.6 32.5 16 31.2Q17.4 29.9 17.4 27.6Q17.5 25.2 17.4 22.9Q17.4 20.5 17.5 18.1Q17.5 15.8 17.7 13.4Q17.8 11 18.1 8.6Q18.4 6.2 17 4.8Q15.7 3.5 14.2 4.6ZM33 15.3Q31.5 13.9 28.4 14.5Q25.3 15.1 23 18.1Q20.8 21.2 21.3 25Q21.7 28.8 25 30.9Q28.3 33 31.9 31.8Q35.5 30.7 37.2 27.5Q38.8 24.3 38 20.8Q37.2 17.2 34.3 16Q31.4 14.8 29.8 15.4Q28.2 16 28.9 17.6Q29.6 19.2 31.3 19.9Q33 20.6 33.2 22Q33.4 23.5 32.6 24.8Q31.8 26.1 30.5 26.4Q29.2 26.7 28.3 26Q27.4 25.4 27.3 24.1Q27.2 22.8 27.9 21.7Q28.6 20.5 30.6 20.3Q32.5 20.1 33.5 18.3Q34.5 16.6 33 15.3ZM54.8 18.4Q54.3 16.3 51.6 15.5Q48.9 14.7 45.8 15.6Q42.6 16.5 40.7 19.1Q38.8 21.7 39 25.1Q39.2 28.5 42.1 30.4Q44.9 32.3 48.1 31.4Q51.2 30.4 52.9 28.3Q54.6 26.1 54.3 24.3Q54.1 22.5 52.2 22.7Q50.4 22.9 49.2 24.4Q48 25.8 46.8 26.4Q45.6 27 44.7 26.4Q43.9 25.9 44 24.7Q44.1 23.5 45 22.5Q45.9 21.5 47.2 21.2Q48.5 21 50.1 21.8Q51.7 22.7 53.5 21.6Q55.3 20.4 54.8 18.4ZM53.7 1.6Q52.1 2.8 52 5.5Q52 8.2 51.7 11Q51.5 13.7 51.3 16.5Q51.1 19.3 51.2 22.2Q51.3 25.1 52 27.8Q52.6 30.6 54.3 31.5Q56 32.5 57.2 31Q58.4 29.4 58 26.8Q57.6 24.3 57.4 21.7Q57.1 19.2 57 16.6Q57 14 57.1 11.3Q57.3 8.6 57.6 5.9Q57.9 3.2 56.5 1.8Q55.2 0.5 53.7 1.6ZM73.8 18.1Q73.3 16.2 70.7 15Q68 13.9 64.7 14.5Q61.4 15.2 59.2 17.8Q56.9 20.5 57 24.1Q57 27.8 60.2 29.8Q63.3 31.9 66.5 30.7Q69.7 29.5 71.3 27.2Q72.9 25 72.7 23.2Q72.5 21.5 70.8 21.8Q69.1 22 67.8 23.5Q66.4 25 65.2 25.4Q64 25.9 63.4 25.4Q62.8 24.9 63 23.9Q63.1 22.8 64 21.9Q64.8 20.9 66.1 20.5Q67.4 20.2 69 21Q70.7 21.8 72.5 20.9Q74.3 20.1 73.8 18.1ZM70.4 16.1Q68.6 17.1 68.5 19.5Q68.4 21.8 69 24.5Q69.6 27.1 71.4 28.9Q73.1 30.6 74.9 30.8Q76.6 30.9 76.8 29.2Q76.9 27.4 76 26Q75 24.5 74.9 23.1Q74.7 21.6 75.1 19.7Q75.4 17.9 73.9 16.4Q72.3 15 70.4 16.1ZM78.4 16Q77.2 17.5 77.8 20Q78.4 22.5 80.4 24.8Q82.4 27.1 85.1 27.3Q87.8 27.5 89.2 26.4Q90.5 25.2 89.3 23.8Q88.2 22.5 86.5 22.4Q84.9 22.3 84.1 21.2Q83.3 20.2 83 18.3Q82.8 16.5 81.2 15.5Q79.5 14.5 78.4 16ZM92.3 13.9Q90.4 14.8 89.8 17.3Q89.2 19.9 88.3 22.2Q87.4 24.5 86.3 26.6Q85.1 28.7 83.6 30.6Q82.2 32.5 80.3 34.2Q78.5 36 78.2 37.7Q78 39.5 79.8 39.8Q81.5 40 84 38.5Q86.5 37 88.5 34.7Q90.5 32.5 92 29.9Q93.5 27.3 94.4 24.5Q95.4 21.7 96 18.9Q96.6 16.2 95.3 14.6Q94.1 13 92.3 13.9Z";
const UNDER = "M2.2 5.3Q3.2 6.4 9.9 5.7Q16.6 5 23.3 4.7Q30 4.4 36.7 4.5Q43.4 4.5 50.2 4.6Q56.9 4.7 57.9 3.9Q58.8 3.1 57.9 2.2Q57.1 1.3 50.3 0.8Q43.6 0.3 36.7 0.1Q29.9 -0.1 23.1 0.1Q16.3 0.3 9.5 0.9Q2.8 1.6 2 2.9Q1.2 4.2 2.2 5.3ZM7.2 12.7Q8.2 13.8 15.5 12.8Q22.7 11.9 30 11.8Q37.3 11.7 44.6 12Q51.9 12.3 52.9 11.4Q53.8 10.6 52.9 9.6Q52.1 8.7 44.7 8.3Q37.4 7.8 29.9 7.9Q22.5 7.9 15.1 8.6Q7.8 9.2 7 10.5Q6.2 11.7 7.2 12.7Z";
// Marker circles, in a 60 by 60 box: once around and past the start, then a second pass where the line gets heavier
const RING = "M47.8 11.3C50.6 14 52.8 17.2 54.3 21.5C56.3 27.4 56.6 34.5 53.9 40.3C51.2 46.2 46 50.7 40.2 53C34.4 55.3 27.9 55.7 22 53.8C16 51.9 10.8 47.6 7.8 42.1C4.8 36.6 3.8 30 5.2 23.8C6.5 17.6 10.3 11.8 15.8 8.4C21.2 4.9 27.9 4.2 34.1 5C40.3 5.7 46.6 8.8 51.4 13.6M54.5 38.9C52.9 43.6 49.7 47.7 45.8 50.6C41.8 53.5 37.1 55.2 32.2 55.6C27.4 56 22.4 55.1 18.1 52.8C13.9 50.5 10.3 46.9 8.1 42.6";
const BADGE = "M22 8.1C27.8 4.9 35.8 3.7 42.3 6.9C48.9 10.2 53.5 16.9 54.9 23.9C56.3 31 54.9 38.4 50.8 44.2C46.8 50 40.1 53.7 33.2 54.6C26.3 55.4 19.1 53.8 13.2 49.6C7.3 45.4 3.4 37.9 3.7 30.6C4.1 23.2 8.5 17 13.4 12.3C18.3 7.6 24.5 3.4 32.4 2.4M42.5 51.7C38.2 54.3 33 55.6 27.8 55.4C22.6 55.2 17.3 53.6 12.8 50.5C8.3 47.4 4.8 42.5 3.6 37.1C2.5 31.6 3.7 25.9 6.3 21.4";
// A party hat for the number to wear, and confetti around it, in a 60 by 60 box
const PARTY = [
  ["#F2BE45", "M21.500 18.500L31.500 2.500L39.500 19.500C34 22 26.500 21.500 21.500 18.500Z"],
  ["#DE5C4E", "M27.800 8.500L35.600 11.200L37.300 14.900L25.200 12.600Z"],
  ["#fffdf8", "M31.500 -1C34 -1.200 35.300 .7 35 2.700C34.600 4.800 32.300 5.700 30.400 4.800C28.400 3.800 28 1.300 29.400 0C30 -.6 30.700 -.9 31.500 -1Z"],
  ["#DE5C4E", "M12.9 0.1L17.7 2.2L16.1 5.9L11.3 3.8Z"],
  ["#F2BE45", "M4.8 11.5a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0Z"],
  ["#7EC8E3", "M16.9 9.5L18.6 8.1L22.1 12.5L20.4 13.9Z"],
  ["#DE5C4E", "M10.7 18.4L11.7 20.3L7.3 22.6L6.3 20.7Z"],
  ["#7EC8E3", "M41.6 1.5a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0Z"],
  ["#F2BE45", "M49.2 7.2L51.2 8.5L47.8 13.8L45.8 12.5Z"],
  ["#DE5C4E", "M52.3 3.3L55.8 2.4L56.7 5.7L53.2 6.6Z"],
  ["#DE5C4E", "M42.1 14a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z"],
  ["#7EC8E3", "M53.5 16.9L56.1 19.9L53.5 22.1L50.9 19.1Z"],
  ["#7EC8E3", "M4 31.8L6.8 30.8L8 34.2L5.2 35.2Z"],
  ["#F2BE45", "M52.4 34a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z"],
  ["#F2BE45", "M7.4 45.1L11.4 42.5L13.6 45.9L9.6 48.5Z"],
  ["#DE5C4E", "M15.7 53.5a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0Z"],
  ["#7EC8E3", "M26.8 45.5L27.6 47.5L22.2 49.5L21.4 47.5Z"],
  ["#DE5C4E", "M31.8 52.6L36.1 53.7L35.2 57.4L30.9 56.3Z"],
  ["#F2BE45", "M38 47.3a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0Z"],
  ["#7EC8E3", "M42.2 56.2L43.5 54.5L47.8 57.8L46.5 59.5Z"],
  ["#DE5C4E", "M51 42.9L54.6 45.8L52 49.1L48.4 46.2Z"],
];
const PEN = { fill: "none", stroke: "#3a4157", strokeWidth: 3.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Written({ text, className }: { text: string; className: string }) {
  const width = (s: string) => [...s].reduce((sum, c) => sum + (c === ":" ? 10 : /[MW]/.test(c) ? 24 : 20), 0);
  return (
    <svg viewBox={`-2 0 ${width(text) + 4} 30`} className={className} {...PEN}>
      {[...text].map((c, i) => <path key={i} d={INK[c]} transform={`translate(${width(text.slice(0, i))})`} />)}
    </svg>
  );
}

/** A line across the page (or down it), as thick at any size */
const Rule = ({ down, className }: { down?: boolean; className: string }) => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={`absolute overflow-visible ${className}`} {...PEN} stroke="#c9c6c0" strokeWidth="2.5">
    <path d={down ? "M50 0C90 22 10 40 55 62C85 80 30 90 50 100" : "M0 50C22 90 40 10 62 55C80 85 90 30 100 50"} vectorEffect="non-scaling-stroke" />
  </svg>
);

const useToday = () => useSyncExternalStore(() => () => {}, () => new Date().toDateString(), () => "");

function Month({ today, first, free, picked, onPick }: { today: Date; first: Date; free?: Free; picked?: Date; onPick: (day: Date) => void }) {
  const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const blanks = first.getDay(), rows = Math.ceil((blanks + days) / 7);

  return (
    <div className="relative grid h-full grid-cols-7" style={{ gridTemplateRows: `2.75rem repeat(${rows}, 1fr)` }}>
      {[..."SMTWTFS"].map((d, i) => <span key={i} aria-hidden="true" className="flex items-center justify-center"><Written text={d} className="h-4.5" /></span>)}
      {Array.from({ length: rows }, (_, i) => <div key={i} className="absolute inset-x-0" style={{ top: `calc(2.75rem + (100% - 2.75rem) * ${i / rows} - 3px)` }}><Rule className="inset-x-0 h-1.5 w-full" /></div>)}
      {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="absolute top-11 bottom-0" style={{ left: `calc(${i / 7 * 100}% - 3px)` }}><Rule down className="inset-y-0 h-full w-1.5" /></div>)}
      {Array.from({ length: days }, (_, i) => {
        const day = new Date(first.getFullYear(), first.getMonth(), i + 1), past = day < today, open = !past && !!free?.[keyOf(day)]?.length, closed = !!free && !open;
        const birthday = closed && day.getMonth() === 5 && day.getDate() === 30; // mine: it wears a party hat, and pressing it throws confetti
        return (
          <button key={i} type="button" data-cursor={past ? "Already passed" : !closed ? undefined : birthday ? "It's my birthday! 🎉" : +day === +today ? "I need more notice, sorry!" : "Unavailable"} disabled={!open && !birthday} onClick={e => birthday ? confetti(e.currentTarget) : onPick(day)} aria-label={say(day, { weekday: "long", month: "long", day: "numeric" }) + (birthday ? ", Paco’s birthday" : "")} aria-current={+day === +today ? "date" : undefined}
            className="group relative flex items-center justify-center outline-none" style={i ? undefined : { gridColumnStart: blanks + 1 }}>
            <svg viewBox="0 0 60 60" className={`absolute h-[min(92%,4rem)] overflow-visible ${open ? "group-hover:opacity-100" : ""} group-focus-visible:opacity-100 ${+day === +(picked ?? 0) ? "" : "opacity-0"}`} {...PEN}>
              <path fill="#7EC8E3" d="M31 4C14 3 4 15 5 31C6 47 17 56 32 55C47 54 56 44 55 29C54 14 44 4 27 6" />
            </svg>
            <Written text={`${i + 1}`} className={`relative h-5 transition-opacity sm:h-6.5 ${open || birthday ? "" : "opacity-30"}`} />
            {birthday && <svg viewBox="0 0 60 60" className="absolute h-13 overflow-visible sm:h-17" {...PEN} strokeWidth="2.6" paintOrder="stroke">{PARTY.map(([fill, d]) => <path key={d} fill={fill} d={d} />)}</svg>}
            {+day === +today && !birthday && +day !== +(picked ?? 0) && (
              <span className={`absolute grid h-5 place-items-center ${open ? "group-hover:opacity-0" : ""} group-focus-visible:opacity-0 sm:h-6.5`}>
                <svg viewBox="0 0 98 40" className="absolute bottom-full mb-0.5 h-4 -rotate-4 overflow-visible sm:h-5" fill="#3a4157"><path d={TODAY} /></svg>
                <svg viewBox="0 0 60 14" className="absolute top-full mt-1 h-2 overflow-visible sm:h-3" fill="#3a4157"><path d={UNDER} /></svg>
              </span>
            )}
            {(past || (closed && !birthday && +day !== +today)) && <svg viewBox="0 0 40 30" className="absolute h-6.5 overflow-visible sm:h-8" {...PEN} stroke="#DE5C4E"><path d="M4 26C14 19 25 11 36 4" /></svg>}
          </button>
        );
      })}
    </div>
  );
}

const PILL = "rounded-[1.1rem_1.4rem_1rem_1.5rem/1.4rem_1rem_1.5rem_1.1rem] border-3 border-[#3a4157]"; // looks drawn
const focus = (el: HTMLElement | null) => el?.focus({ preventScroll: true });

/** The same uneven box as PILL, as one line that can be drawn */
const outline = (w: number, h: number) => `M17.5 1.5H${w - 22.5}a21 14.5 0 0 1 21 14.5V${h - 24}a14.5 22.5 0 0 1 -14.5 22.5H24a22.5 16 0 0 1 -22.5 -16V22.5a16 21 0 0 1 16 -21`;

/** A box to fill in. Its label is written and its outline drawn `at` ms after the form opens (.written and .penned in globals.css) */
const Field = ({ at, label, wide, children }: { at: number; label: React.ReactNode; wide?: boolean; children: React.ReactNode }) => (
  <label className={`group text-left ${wide ? "col-span-2" : ""}`} style={{ "--at": `${at}ms` } as React.CSSProperties}>
    <span className="written block w-fit font-semibold">{label}</span>
    <span className="relative mt-1.5 block">
      {children}
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible" {...PEN} strokeWidth="3" ref={el => {
        const sized = new ResizeObserver(([{ contentRect: { width, height } }]) => el!.firstElementChild!.setAttribute("d", outline(width, height)));
        sized.observe(el!);
        return () => sized.disconnect();
      }}><path pathLength="1" className="penned group-focus-within:stroke-[#7EC8E3]" /></svg>
    </span>
  </label>
);

/** Who they are and what it's about, for the time picked. Cal.com makes the event and emails us both */
function Details({ start, onBooked, onTaken }: { start: string; onBooked: (email: string) => void; onTaken: () => void }) {
  const [state, setState] = useState<"" | "sending" | "failed">("");

  const book = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    const form = new FormData(e.currentTarget), value = (name: string) => `${form.get(name)}`.trim();
    setState("sending");
    try {
      await cal("bookings", "2026-02-25", { method: "POST", body: JSON.stringify({ ...EVENT, start: new Date(start).toISOString(), attendee: { name: `${value("first")} ${value("last")}`, email: value("email"), timeZone: zone(), language: "en" }, ...(value("notes") && { bookingFieldsResponses: { notes: value("notes") } }) }) });
      onBooked(value("email"));
    } catch {
      setState("failed");
      onTaken();
    }
  };

  const box = "written block w-full resize-none border-3 border-transparent px-4 py-2 text-base font-medium outline-none";

  return (
    <form onSubmit={book} className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
      <Field at={130} label="First name"><input name="first" required maxLength={100} autoComplete="given-name" ref={focus} className={box} /></Field>
      <Field at={260} label="Last name"><input name="last" required maxLength={100} autoComplete="family-name" className={box} /></Field>
      <Field at={390} label="Email" wide><input name="email" type="email" required maxLength={100} autoComplete="email" className={box} /></Field>
      <Field at={520} label={<>What&apos;s it about? <span className="font-medium opacity-65">(optional)</span></>} wide><textarea name="notes" rows={2} maxLength={1000} className={box} /></Field>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 col-span-2 mt-1">
        <div className="popped"><Pill disabled={state === "sending"} aria-busy={state === "sending"}>{state === "sending" ? "Booking..." : "Book it"}</Pill></div>
        <p role="status" className="flex-1 text-left text-sm font-medium">{state === "failed" && <>That didn&apos;t go through. Pick another time, or <a href={PAGE} target="_blank" rel="noopener noreferrer" className="underline">book on Cal.com</a>.</>}</p>
      </div>
    </form>
  );
}

const Pill = (props: React.ComponentProps<"button">) => (
  <button {...props} className="cta rounded-full text-base leading-snug font-bold">
    <span className="cta-pill relative block rounded-full bg-[#7EC8E3] px-5.5 py-2.5">
      <svg aria-hidden="true" className="cta-line"><rect width="100%" height="100%" rx="21" pathLength="1" /></svg>
      {props.children}
    </span>
  </button>
);

const Arrow = ({ back, ...props }: { back?: boolean } & React.ComponentProps<"button">) => (
  <button type="button" {...props} className="-my-1 grid size-9 shrink-0 place-items-center rounded-full disabled:opacity-35">
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" {...PEN} stroke="#fff"><path d={back ? "M15.5 4C12 7 9 9.5 7 12C9.5 14.5 12.5 17 16 20" : "M8.5 4C12 7 15 9.5 17 12C14.5 14.5 11.5 17 8 20"} /></svg>
  </button>
);

const PAGE_BOX = "absolute inset-0 rounded-b-[20px]";

/** A drawn wall calendar showing the days I'm really free. Picking one tears the page off to show its times, picking a time clears them and draws a form to ask who they are and what it's about, and then it's booked. Beside the links it's as tall as they are */
export default function WallCalendar() {
  const date = useToday(), today = new Date(date || 0);
  const [ahead, setAhead] = useState<number>(); // months from now
  const [free, setFree] = useState<Record<string, Free>>({}); // by month
  const [down, setDown] = useState(false);
  const [day, setDay] = useState<Date>();
  const [torn, setTorn] = useState(0); // how far they are: the month, its page torn off for the times, then the form. The day and time stay, so what's under a page doesn't vanish while it comes back
  const [picked, setPicked] = useState("");
  const [booked, setBooked] = useState("");

  // Next month, in the last week of this one
  const late = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate() - today.getDate() < 7;
  const shown = ahead ?? +late;
  const first = new Date(today.getFullYear(), today.getMonth() + shown, 1), month = keyOf(first);

  const load = (month: string) => {
    const [y, m] = month.split("-").map(Number);
    cal(`slots?${new URLSearchParams({ ...EVENT, timeZone: zone(), start: new Date(y, m - 1, 1).toISOString(), end: new Date(y, m, 1).toISOString() })}`, "2024-09-04")
      .then(days => { setFree(f => ({ ...f, [month]: days })); setDown(false); }, () => setDown(true));
  };
  useEffect(() => { if (date) load(month); }, [date, month]);

  const times = day && free[keyOf(new Date(day.getFullYear(), day.getMonth(), 1))]?.[keyOf(day)];
  const reload = () => { if (day) load(keyOf(new Date(day.getFullYear(), day.getMonth(), 1))); }; // the times just changed
  const done = torn > 1 && booked;
  const again = () => { reload(); setTorn(0); };
  const title = !torn || !day ? <>Book <span className="@max-[600px]:hidden">a </span>30 min<span className="@max-[600px]:hidden"> meeting</span></> : done ? "You're booked!" : say(day, { weekday: "short", month: "short", day: "numeric", year: "numeric" });

  return (
    <div className="@container relative flex h-full flex-col p-1 text-[#181a18]">
      <div className="flex items-center gap-2 rounded-t-[20px] border-b-5 border-[#3a4157] bg-[#DE5C4E] px-4 pt-4 pb-3.5 text-xl font-extrabold tracking-[-0.03em] whitespace-nowrap text-white sm:px-7 sm:text-3xl">
        {torn > 0 && !done && <Arrow back onClick={() => setTorn(torn - 1)} aria-label="Back" data-cursor="Back" />}
        <p aria-live="polite">{title}</p>
        {date && !torn && (
          <div className="-mr-2 ml-auto flex items-center">
            <Arrow back disabled={!shown} onClick={() => setAhead(shown - 1)} aria-label="Previous month" />
            <p aria-live="polite"><span className="@max-[730px]:hidden">{say(first, { month: "long" })}</span><span className="@[730px]:hidden">{say(first, { month: "short" })}</span> {first.getFullYear()}</p>
            <Arrow disabled={shown > 5} onClick={() => setAhead(shown + 1)} aria-label="Next month" />
          </div>
        )}
      </div>

      <div className="relative h-[440px] overflow-hidden rounded-b-[20px] bg-white sm:h-[520px] xl:h-auto xl:min-h-[460px] xl:flex-1">
        <div inert={torn < 2} className={`${PAGE_BOX} flex flex-col overflow-y-auto px-5 py-5 sm:px-8`}>
          {booked && day ? (
            <div className="m-auto max-w-md text-center">
              <div className="relative mx-auto size-40 sm:size-44">
                <div className="absolute inset-[7.5%] overflow-hidden rounded-full bg-[#cfeaf5]"><Image src={paco} alt="Cartoon of Paco smiling" sizes="180px" className="absolute bottom-0 left-1/2 w-[104%] max-w-none -translate-x-[54.4%] translate-y-[3%]" /></div>
                <svg viewBox="0 0 60 60" aria-hidden="true" className="absolute inset-0 overflow-visible" {...PEN} strokeWidth="2.1"><path d={RING} /></svg>
                <svg viewBox="0 0 60 60" aria-hidden="true" className="absolute right-0 bottom-0 size-15 overflow-visible" {...PEN} strokeWidth="3.6">
                  <circle cx="30" cy="30" r="25" fill="#fff" stroke="none" /><circle cx="31.2" cy="31.2" r="24" fill="#7EC8E3" stroke="none" />
                  <path stroke="#6bb9d6" strokeWidth="2.6" d="M14 27C22 21 30 16 39 13M12 39C16 36 20 33 24 31M36 47C41 44 46 40 50 35" />
                  <path d={BADGE} /><path strokeWidth="4.6" d="M16.5 31.5C20 34.5 23.5 38.5 26.5 43.5C30 34 36.5 24.5 45.5 16.5M17.5 31C21 34 24.5 38.5 26.8 42.5C28 39 29.5 36 31 33.5" />
                </svg>
              </div>
              <p className="mt-4 text-xl leading-snug font-bold tracking-[-0.02em] sm:text-2xl">{say(day, { weekday: "long", month: "long", day: "numeric" })} <span className="inline-block">at {clock(picked).join(" ")}</span></p>
              <p className="mt-2 mb-6 font-medium">The invite is on its way to {booked}.<br />Talk soon!</p>
              <Pill type="button" onClick={again}>Book another time</Pill>
            </div>
          ) : picked && (
            <>
              <p className="written w-fit text-lg font-bold">{clock(picked).join(" ")} <span className="font-medium opacity-65">for 30 minutes, on video</span></p>
              <Details key={picked} start={picked} onBooked={setBooked} onTaken={reload} />
            </>
          )}
        </div>

        <div key={+(day ?? 0)} inert={torn !== 1} className={`${PAGE_BOX} overflow-y-auto bg-white px-5 py-5 transition-[opacity,visibility] duration-200 motion-reduce:transition-none sm:px-8 ${torn > 1 ? "invisible opacity-0" : torn ? "delay-150" : "delay-640 duration-0"}`}>
          <p className="text-lg font-bold">Pick a time {day && <span className="font-medium opacity-65 max-sm:block max-sm:text-base">({zoneName(new Date(times?.[0]?.start ?? day))})</span>}</p>
          <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
            {times?.map(({ start }) => {
              const [time, half] = clock(start);
              return <button key={start} type="button" onClick={() => { setBooked(""); setPicked(start); setTorn(2); }} aria-label={`${time} ${half}`} className={`flex items-center justify-center gap-1 py-2 ${torn > 1 && start === picked ? "bg-[#7EC8E3]" : ""} hover:bg-[#7EC8E3] focus-visible:bg-[#7EC8E3] ${PILL}`}><Written text={time} className="h-4 sm:h-5" /><span className="text-xs font-bold sm:text-sm text-[#3a4157]">{half.toLowerCase()}</span></button>;
            })}
          </div>
        </div>

        {/* Picking a day, it comes loose and drops away */}
        <div inert={torn > 0} className={`${PAGE_BOX} origin-top-right bg-[#fffdf8] px-3 pb-3 shadow-[0_0_0_4px_#3a4157] motion-reduce:transition-none sm:px-5 ${torn ? "invisible -translate-x-8 translate-y-[112%] -rotate-9 [transition:translate_0.64s_cubic-bezier(.55,0,.8,.5),rotate_0.64s_cubic-bezier(.55,0,.8,.5),visibility_0s_0.64s]" : "[transition:translate_0.64s_cubic-bezier(.2,.6,.3,1),rotate_0.64s_cubic-bezier(.2,.6,.3,1)]"}`}>
          {date && <Month today={today} first={first} free={free[month]} picked={torn ? day : undefined} onPick={d => { setDay(d); setTorn(1); }} />}
          {down && <p className="absolute inset-x-0 bottom-5 mx-auto w-fit bg-[#fffdf8] px-4 py-2 text-center font-semibold">My free times didn&apos;t load. <a href={PAGE} target="_blank" rel="noopener noreferrer" className="underline">Book on Cal.com</a></p>}
        </div>
      </div>
      {/* Its outline, with a cream edge so it shows on the dark card, goes over the edges and stretches between the corners. Safari skips it over a layer without a background, so it has a clear one */}
      <div className="pointer-events-none absolute -inset-[9px]" style={{ borderStyle: "solid", borderWidth: 0, borderImage: `url(${frame.src}) 80 / 40px stretch`, background: "linear-gradient(#0000, #0000)" }} />
    </div>
  );
}
