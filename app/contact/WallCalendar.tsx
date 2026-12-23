"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import paco from "../../assets/about/paco-waiting.webp";
import frame from "../../assets/contact/calendar-frame.webp";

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
const TODAY = "M4 7C11 5.5 19 6 27 4.5M15.5 6C15 14 14 22 14.5 30M32 17C26 16 23 21 24 25.5C25 31 33 31.5 35.5 26C37.5 21 35 16.5 30.5 17M53 19.5C48 15.5 41 19 41 25C41.5 31.5 49.5 31 52.5 24.5M55 3C54.5 12 53 21 55.5 30M72 19C67 14.5 59.5 18 59.5 24.5C60 31 68 30 71 23.5M72 17.5C71 22 71.5 27 75 29M80 17C80 22 83 26.5 88 25M93.5 15.5C92 24 88.5 33 80 38";
// Marker circles, in a 60 by 60 box: once around and past the start, then a second pass where the line gets heavier
const RING = "M47.8 11.3C50.6 14 52.8 17.2 54.3 21.5C56.3 27.4 56.6 34.5 53.9 40.3C51.2 46.2 46 50.7 40.2 53C34.4 55.3 27.9 55.7 22 53.8C16 51.9 10.8 47.6 7.8 42.1C4.8 36.6 3.8 30 5.2 23.8C6.5 17.6 10.3 11.8 15.8 8.4C21.2 4.9 27.9 4.2 34.1 5C40.3 5.7 46.6 8.8 51.4 13.6M54.5 38.9C52.9 43.6 49.7 47.7 45.8 50.6C41.8 53.5 37.1 55.2 32.2 55.6C27.4 56 22.4 55.1 18.1 52.8C13.9 50.5 10.3 46.9 8.1 42.6";
const BADGE = "M22 8.1C27.8 4.9 35.8 3.7 42.3 6.9C48.9 10.2 53.5 16.9 54.9 23.9C56.3 31 54.9 38.4 50.8 44.2C46.8 50 40.1 53.7 33.2 54.6C26.3 55.4 19.1 53.8 13.2 49.6C7.3 45.4 3.4 37.9 3.7 30.6C4.1 23.2 8.5 17 13.4 12.3C18.3 7.6 24.5 3.4 32.4 2.4M42.5 51.7C38.2 54.3 33 55.6 27.8 55.4C22.6 55.2 17.3 53.6 12.8 50.5C8.3 47.4 4.8 42.5 3.6 37.1C2.5 31.6 3.7 25.9 6.3 21.4";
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
        return (
          <button key={i} type="button" data-cursor={past ? "Already passed" : !closed ? undefined : +day === +today ? "Need more notice!" : "Unavailable"} disabled={!open} onClick={() => onPick(day)} aria-label={say(day, { weekday: "long", month: "long", day: "numeric" })} aria-current={+day === +today ? "date" : undefined}
            className="group relative flex items-center justify-center outline-none" style={i ? undefined : { gridColumnStart: blanks + 1 }}>
            <svg viewBox="0 0 60 60" className={`absolute h-[min(92%,4rem)] overflow-visible group-enabled:group-hover:opacity-100 group-focus-visible:opacity-100 ${+day === +(picked ?? 0) ? "" : "opacity-0"}`} {...PEN}>
              <path fill="#7EC8E3" d="M31 4C14 3 4 15 5 31C6 47 17 56 32 55C47 54 56 44 55 29C54 14 44 4 27 6" />
            </svg>
            <Written text={`${i + 1}`} className={`relative h-5 transition-opacity sm:h-6.5 ${open ? "" : "opacity-30"}`} />
            {+day === +today && +day !== +(picked ?? 0) && (
              <span className="absolute grid h-5 place-items-center group-enabled:group-hover:opacity-0 group-focus-visible:opacity-0 sm:h-6.5">
                <svg viewBox="0 0 98 40" className="absolute bottom-full mb-0.5 h-4 -rotate-4 overflow-visible sm:h-4.5" {...PEN} strokeWidth="5"><path d={TODAY} /></svg>
                <svg viewBox="0 0 60 14" className="absolute top-full mt-1 h-2 overflow-visible sm:h-3" {...PEN} strokeWidth="4"><path d="M3 4C20 1.5 40 2 57 3M8 11.5C22 9 38 9.5 52 10.5" /></svg>
              </span>
            )}
            {(past || (closed && +day !== +today)) && <svg viewBox="0 0 40 30" className="absolute h-6.5 overflow-visible sm:h-8" {...PEN} stroke="#DE5C4E"><path d="M4 26C14 19 25 11 36 4" /></svg>}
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
            <Arrow back disabled={!shown} onClick={() => setAhead(shown - 1)} aria-label="Previous month" data-cursor={shown ? "Previous month" : undefined} />
            <p aria-live="polite"><span className="@max-[730px]:hidden">{say(first, { month: "long" })}</span><span className="@[730px]:hidden">{say(first, { month: "short" })}</span> {first.getFullYear()}</p>
            <Arrow disabled={shown > 5} onClick={() => setAhead(shown + 1)} aria-label="Next month" data-cursor={shown > 5 ? undefined : "Next month"} />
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
