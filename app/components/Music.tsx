"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useRef, useState } from "react";
import labelArcticMonkeys from "../../assets/about/wall/label-arctic-monkeys.webp";
import labelBleachers from "../../assets/about/wall/label-bleachers.webp";
import labelDanielCaesar from "../../assets/about/wall/label-daniel-caesar.webp";
import labelJoji from "../../assets/about/wall/label-joji.webp";
import labelThe1975 from "../../assets/about/wall/label-the-1975.webp";
import labelWaveToEarth from "../../assets/about/wall/label-wave-to-earth.webp";
import arcticMonkeys from "../../assets/about/wall/sign-arctic-monkeys.webp";
import bleachers from "../../assets/about/wall/sign-bleachers.webp";
import danielCaesar from "../../assets/about/wall/sign-daniel-caesar.webp";
import joji from "../../assets/about/wall/sign-joji.webp";
import the1975 from "../../assets/about/wall/sign-the-1975.webp";
import waveToEarth from "../../assets/about/wall/sign-wave-to-earth.webp";

// Spotify artist ids, the color and picture for the middle of each record, and the sign in the player's lid
export const RECORDS = [
  { artist: "The 1975", id: "3mIj9lX2MWuHmhNCA7LSCW", color: "#e879a6", sign: the1975, label: labelThe1975 },
  { artist: "Bleachers", id: "2eam0iDomRHGBypaDQLwWI", color: "#DE5C4E", sign: bleachers, label: labelBleachers },
  { artist: "wave to earth", id: "5069JTmv5ZDyPeZaCCXiCg", color: "#7EC8E3", sign: waveToEarth, label: labelWaveToEarth },
  { artist: "Arctic Monkeys", id: "7Ln80lUS6He07XvHI8qqHH", color: "#fffdf8", sign: arcticMonkeys, label: labelArcticMonkeys },
  { artist: "Daniel Caesar", id: "20wkVLutqVOYrc0kxFs7rA", color: "#2f4be0", sign: danielCaesar, label: labelDanielCaesar },
  { artist: "Joji", id: "3MZsBdqDrRTJihTHQrO6Dq", color: "#c3cbda", sign: joji, label: labelJoji },
];

// The parts of Spotify's iFrame API used here: developer.spotify.com/documentation/embeds/references/iframe-api
type Controller = { play(): void; pause(): void; resume(): void; addListener(event: string, run: (e: { data: { isPaused: boolean; position: number } }) => void): void };
type SpotifyApi = { createController(el: HTMLElement, options: { uri: string; width: string; height: number }, ready: (c: Controller) => void): void };
declare global { interface Window { onSpotifyIframeApiReady?: (api: SpotifyApi) => void } }

// Fetched on About only, so visitors to the other pages never contact Spotify
let api: Promise<SpotifyApi> | undefined;
const loadApi = () => api ??= new Promise((resolve, reject) => {
  window.onSpotifyIframeApiReady = resolve;
  const script = document.createElement("script");
  script.src = "https://open.spotify.com/embed/iframe-api/v1";
  script.onerror = () => { api = undefined; script.remove(); reject(); };
  document.head.append(script);
});

type Music = {
  on: number; // which record is on the player
  playing: boolean;
  started: boolean; // someone has asked for music
  failed: boolean;
  load: (record: number) => Promise<unknown>; // gets a record ready, silently
  play: (record: number) => void;
  toggle: () => void;
  dock: (slot: HTMLElement | null) => (() => void) | undefined; // a ref: shows Spotify's player over that element
};
const MusicContext = createContext<Music | null>(null);
export const useMusic = () => useContext(MusicContext)!;

/** Keeps the music going from page to page. Spotify's player lives here, in the layout, because moving it would restart the song;
 *  the record shelf on About shows it by lining it up with a gap in its pop-up. Other pages get a small button to stop the music. */
export default function MusicProvider({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const controllers = useRef<Controller[]>([]); // one player per record, once it's ready
  const loading = useRef<Promise<Controller>[]>([]);
  const current = useRef(0); // same as `on`, for Spotify's callbacks
  const positions = useRef<number[]>([]);
  const onAbout = usePathname() === "/about";

  // Safari only allows sound from a player that's already there when you click, so each record gets its own, loaded ahead
  const load = useCallback((record: number) => loading.current[record] ??= loadApi().then(spotify => new Promise<Controller>(resolve => {
    const spot = host.current!.children[record].appendChild(document.createElement("div"));
    spotify.createController(spot, { uri: `spotify:artist:${RECORDS[record].id}`, width: "100%", height: 80 }, c => {
      c.addListener("ready", () => { controllers.current[record] = c; resolve(c); });
      c.addListener("playback_update", ({ data }) => {
        positions.current[record] = data.position;
        if (current.current === record) setPlaying(!data.isPaused);
      });
    });
  })).catch(e => { delete loading.current[record]; throw e; }), []);

  const play = (next: number) => {
    if (next !== current.current) controllers.current[current.current]?.pause();
    current.current = next;
    setOn(next);
    setStarted(true);
    setFailed(false);
    if (controllers.current[next]) return controllers.current[next].play();
    setPlaying(false);
    load(next).then(c => { if (current.current === next) c.play(); }, () => { if (current.current === next) setFailed(true); });
  };

  const toggle = () => {
    const c = controllers.current[on];
    if (!c || !positions.current[on]) play(on);
    else if (playing) c.pause();
    else c.resume();
  };

  const dock = useCallback((slot: HTMLElement | null) => {
    if (!slot) return;
    const box = host.current!;
    const place = () => {
      const r = slot.getBoundingClientRect();
      Object.assign(box.style, { left: `${r.x + scrollX}px`, top: `${r.y + scrollY}px`, width: `${r.width}px`, visibility: "visible" });
    };
    const resize = new ResizeObserver(place);
    resize.observe(document.body);
    resize.observe(slot);
    place();
    return () => { resize.disconnect(); box.style.visibility = "hidden"; };
  }, []);

  return (
    <MusicContext value={{ on, playing, started, failed, load, play, toggle, dock }}>
      {children}
      <div ref={host} data-records data-plain-cursor className="absolute left-0 top-0 z-20 w-72 h-20" style={{ visibility: "hidden" }}>
        {RECORDS.map(({ artist }, i) => <div key={artist} className={`absolute inset-0 ${i === on ? "" : "invisible"}`} />)}
      </div>
      {playing && !onAbout && (
        <button type="button" onClick={toggle} aria-label={`Stop the music: ${RECORDS[on].artist}`} className="fixed bottom-16 right-5 z-40 h-8 pl-1.5 pr-3.5 gap-2 rounded-full flex items-center text-xs font-medium border-2 border-[#3a4157] bg-[#fffdf8] text-[#181a18] shadow-lg transition-[translate] duration-300 hover:-translate-y-1 cursor-pointer">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="record-spin size-5"><circle cx="12" cy="12" r="12" fill="#23262f" /><path d="M5 8a8 8 0 0 1 4-4M19 16a8 8 0 0 1-4 4" fill="none" stroke="#c9cfdb" strokeWidth="1.5" strokeLinecap="round" /><circle cx="12" cy="12" r="4.500" fill={RECORDS[on].color} /></svg>
          {RECORDS[on].artist}
          <svg viewBox="0 0 10 10" aria-hidden="true" className="size-2.5"><rect width="10" height="10" rx="1.5" fill="currentColor" /></svg>
        </button>
      )}
    </MusicContext>
  );
}
