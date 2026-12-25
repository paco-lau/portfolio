"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import arm from "../../assets/about/wall/record-arm.webp";
import crate from "../../assets/about/wall/record-crate.webp";
import player from "../../assets/about/wall/record-player.webp";
import record from "../../assets/about/wall/record.webp";
import pickARecord from "../../assets/about/wall/sign-pick-a-record.webp";
import BuildPiece from "./BuildPiece";
import { RECORDS, useMusic } from "./Music";

// What the lid can say: a nudge toward the crate until the first song, then whoever is on
const SIGNS = [pickARecord, ...RECORDS.map(({ sign }) => sign)];

/** A record player and a crate of records, one per artist. Clicking the player plays or pauses; the crate opens six big ones to pick from.
 *  Each record plays that artist's top songs.
 *  The sound comes from Spotify's own player (Music.tsx), in a pop-up above the shelf. Closing that leaves the music on. */
export default function RecordShelf({ delay }: { delay: number }) {
  const { on, playing, started, failed, load, play, toggle, dock } = useMusic();
  const [open, setOpen] = useState<"list" | "player" | null>(null); // what the pop-up shows
  const panel = useRef<HTMLDivElement>(null);

  // The record on the player is made ready right away, and the rest once someone goes for the crate
  useEffect(() => { load(on).catch(() => {}); }, [load, on]);
  const loadAll = () => RECORDS.forEach((_, i) => load(i).catch(() => {}));

  // Opening upward, it can end up under the navbar: scroll just enough to show all of it
  useEffect(() => { if (open) panel.current?.scrollIntoView({ block: "nearest" }); }, [open, started]);

  // Clicking anywhere else closes it (the crate does its own opening and closing), and so does Escape
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!(e.target as Element).closest("[data-records]")) setOpen(null); };
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", escape); };
  }, [open]);

  return (
    <>
      <BuildPiece id="about-records" how="hop" watch="[data-wall]" delay={delay} duration={0.8} cursor={false}>
        <div className="relative overflow-clip aspect-[262/180]">
          <button type="button" onClick={() => { if (!started || failed) setOpen("player"); toggle(); }} aria-label={`${playing ? "Pause" : "Play"} ${RECORDS[on].artist}`} data-cursor={playing ? "Pause" : "Click to play"} className="group absolute bottom-0 left-[4.5%] w-[55.2%] pointer-events-auto cursor-pointer">
            <span className="relative block motion-safe:transition-transform motion-safe:group-hover:-translate-y-1">
              <Image src={player} alt="" loading="eager" sizes="(min-width: 768px) 12vw, 100px" className="w-full h-auto" />
              {/* They're all there from the start, so changing records never waits for one to load */}
              {SIGNS.map((sign, i) => <Image key={sign.src} src={sign} alt="" loading="eager" sizes="(min-width: 768px) 8vw, 70px" className={`absolute left-[16.4%] top-[9.1%] w-[67.2%] h-auto motion-safe:transition-opacity motion-safe:duration-300 ${i === (started ? on + 1 : 0) ? "" : "opacity-0"}`} />)}
              {/* The record is a flat circle squashed to the player's angle, so it can spin inside */}
              <span className="absolute left-[11.9%] top-[64.4%] w-[59.7%] aspect-square -translate-y-1/2 scale-y-[0.298]">
                <span className="record-spin block relative" style={{ animationPlayState: playing ? "running" : "paused" }}>
                  <Image src={record} alt="" loading="eager" sizes="(min-width: 768px) 8vw, 60px" className="w-full h-auto" />
                  <span className="absolute inset-[35%] rounded-full" style={{ background: `radial-gradient(circle at 50% 50%, #181a18 9%, ${RECORDS[on].color} 11%)` }} />
                </span>
              </span>
              <Image src={arm} alt="" loading="eager" sizes="(min-width: 768px) 4vw, 30px" className={`absolute left-[53.7%] top-[53%] w-[29.9%] h-auto origin-[85%_25%] motion-safe:transition-transform motion-safe:duration-500 ${playing ? "" : "rotate-[-74deg] scale-[0.66]"}`} />
            </span>
          </button>
          <button type="button" data-records onPointerEnter={loadAll} onFocus={loadAll} onClick={() => setOpen(open === "list" ? null : "list")} aria-expanded={open === "list"} aria-label="Pick a record" data-cursor="Pick a record" style={{ animationDelay: "calc(var(--delay) + 0.15s)" }} className="group absolute bottom-0 left-[62.5%] w-[34.6%] pointer-events-auto cursor-pointer">
            <Image src={crate} alt="" loading="eager" sizes="(min-width: 768px) 8vw, 60px" className="w-full h-auto motion-safe:transition-transform motion-safe:group-hover:-translate-y-1" />
          </button>
        </div>
      </BuildPiece>

      {playing && ["#2A82A8", "#DE5C4E", "#F2BE45"].map((color, i) => (
        <svg key={color} viewBox="0 0 16 22" aria-hidden="true" className="record-note absolute w-[6%] motion-reduce:hidden" style={{ left: `${14 + i * 15}%`, animationDelay: `${i * 0.7}s` }}>
          <path d="M9 17V3Q14 5 14 10" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" /><ellipse cx="5.500" cy="17.500" rx="4" ry="3" fill={color} />
        </svg>
      ))}

      {open && <div ref={panel} data-records className="absolute right-0 bottom-full pointer-events-auto z-10 scroll-mt-24 w-[min(332px,calc(100vw-3rem))] md:max-xl:w-72 md:max-xl:-mb-7 xl:w-[412px] rounded-2xl border-[3px] border-[#3a4157] bg-[#fffdf8] p-2 text-sm text-[#181a18] shadow-[0_8px_20px_rgba(24,26,24,0.2)]">
        <div className="flex items-center justify-between pl-2 pb-1 font-bold">
          {open === "list" ? "Pick a record" : "Now playing"}
          <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="size-7 rounded-full text-lg leading-none hover:bg-[#e4f2f7] cursor-pointer">&times;</button>
        </div>
        {open === "list" && (
          <ul className="grid grid-cols-3 gap-1.5 px-1 pt-1 pb-2">
            {RECORDS.map(({ artist, label }, i) => (
              <li key={artist}>
                {/* The cursor says who it is; without one (on phones) the name is written underneath */}
                <button type="button" onClick={() => play(i)} aria-current={started && on === i} data-cursor={artist} className="group block w-full text-center text-xs max-[359px]:text-[11px] tracking-tight font-semibold cursor-pointer">
                  <span className={`block rounded-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:rotate-[25deg] ${started && on === i ? "ring-4 ring-[#7EC8E3]" : ""}`}>
                    <span className="record-spin block relative" style={{ animationPlayState: playing && on === i ? "running" : "paused" }}>
                      <Image src={record} alt="" sizes="130px" className="w-full h-auto" />
                      <Image src={label} alt="" sizes="70px" className="absolute inset-[24%] size-[52%]" />
                    </span>
                  </span>
                  <span className="block pt-1.5 -mx-1 whitespace-nowrap [.custom-cursor_&]:sr-only">{artist}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {failed ? <p className="px-2 pb-1">Spotify didn&apos;t load. <a href={`https://open.spotify.com/artist/${RECORDS[on].id}`} target="_blank" rel="noopener noreferrer" className="underline text-[#2A82A8]">Listen there instead</a></p>
          : started && <div ref={dock} className="h-20" />}
      </div>}
    </>
  );
}
