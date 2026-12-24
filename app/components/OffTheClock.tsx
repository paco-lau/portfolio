import BuildPiece from "./BuildPiece";
import Image from "next/image";
import paco from "../../assets/about/heads/luggage.webp";
import FoodRanking from "./FoodRanking";
import Krillions, { type Krillion } from "./Krillions";
import Peek from "./Peek";
import Tally from "./Tally";
import { drops, FLIGHT, ROUTE, TAKEOFF, TRAIL } from "./trip";
import Written, { PEN } from "./Written";
import { wobbly, wobblyBox, wobblyPath } from "./wobble";
import ZoomMap, { type Box } from "./ZoomMap";
import { COAST } from "./coast";

// My one in a krillion answers on krillion.io. Each adds a gold krill to the box
const KRILLIONS: Krillion[] = [
  { date: "Nov 13", question: "Name a chemical element that makes up the human body.", answer: "Gold" },
  { date: "Dec 21", question: "Name a country that ranks in its continent's top 5 by population.", answer: "Fiji" },
];

const BEST_SCORE = 570; // on krillion.io

// Cities I've visited; the totals count themselves. Ones too close to tell apart on the map share a pin, and a few pins are nudged off the exact spot to clear their neighbors
// Largest cities first, then the parks and lakes
const PINS: { name: string; cities: string[]; country: string; continent: string; at: [lon: number, lat: number]; note?: string }[] = [
  { name: "San Francisco Bay Area", cities: ["San Francisco", "Berkeley"], country: "USA", continent: "North America", at: [-122.3, 37.8], note: "Where I'm living right now" },
  { name: "Northern California", cities: ["Sacramento", "Santa Cruz", "Monterey", "Tahoe", "Yosemite", "Lassen"], country: "USA", continent: "North America", at: [-117, 41.8] },
  { name: "Southern California", cities: ["Los Angeles", "San Diego", "Orange County", "Santa Barbara", "Avalon"], country: "USA", continent: "North America", at: [-117, 32.6] },
  { name: "Salt Lake City", cities: ["Salt Lake City"], country: "USA", continent: "North America", at: [-111, 41.2] },
  { name: "Las Vegas & the Grand Canyon", cities: ["Las Vegas", "Grand Canyon"], country: "USA", continent: "North America", at: [-112, 35.8] },
  { name: "Tokyo", cities: ["Tokyo"], country: "Japan", continent: "Asia", at: [139.7, 35.7] },
  { name: "Osaka & Kyoto", cities: ["Osaka", "Kyoto"], country: "Japan", continent: "Asia", at: [134, 34] },
  { name: "Okinawa", cities: ["Okinawa"], country: "Japan", continent: "Asia", at: [128.1, 26.5] },
  { name: "Seoul", cities: ["Seoul"], country: "South Korea", continent: "Asia", at: [127, 37.6] },
  { name: "Beijing", cities: ["Beijing"], country: "China", continent: "Asia", at: [116.4, 39.9] },
  { name: "Shanghai", cities: ["Shanghai"], country: "China", continent: "Asia", at: [121.5, 31.2] },
  { name: "Chengdu", cities: ["Chengdu"], country: "China", continent: "Asia", at: [104.1, 30.7] },
  { name: "Zhangjiajie", cities: ["Zhangjiajie"], country: "China", continent: "Asia", at: [110.5, 29.1] },
  { name: "Guangzhou, Shenzhen & Macao", cities: ["Guangzhou", "Shenzhen", "Macao"], country: "China", continent: "Asia", at: [108.5, 23.4] },
  { name: "Hong Kong", cities: ["Hong Kong"], country: "China", continent: "Asia", at: [114.2, 22.3], note: "Where I grew up" },
  { name: "Taipei & Kaohsiung", cities: ["Taipei", "Kaohsiung"], country: "Taiwan", continent: "Asia", at: [121.4, 24] },
  { name: "Bangkok", cities: ["Bangkok"], country: "Thailand", continent: "Asia", at: [100.5, 14.6] },
  { name: "Kuala Lumpur", cities: ["Kuala Lumpur"], country: "Malaysia", continent: "Asia", at: [100.5, 5.3] },
  { name: "Singapore", cities: ["Singapore"], country: "Singapore", continent: "Asia", at: [104.3, 1] },
  { name: "Dubai & Abu Dhabi", cities: ["Dubai", "Abu Dhabi"], country: "UAE", continent: "Asia", at: [55.3, 25.2] },
  { name: "Brisbane & Gold Coast", cities: ["Brisbane", "Gold Coast"], country: "Australia", continent: "Oceania", at: [153.2, -27.8] },
];
const countries = new Set(PINS.map(p => p.country)), continents = new Set(PINS.map(p => p.continent));

const WIDE = 1200, TALL = 543, EDGE = 16; // the map: 170°W to 190°E, 84°N to 58°S, with a margin so the blue around the coasts fits
/** Where a place is on the map */
const spot = ([lon, lat]: number[]) => [(lon + 170) / 360 * WIDE, (84 - lat) / 142 * TALL];
/** The part of the map around a place, `width` across and a bit taller than the whole map's shape */
const around = (at: number[], width: number): Box => { const [x, y] = spot(at); return [x - width / 2, y - width / 3, width, width / 1.5]; };
const VIEWS: Record<string, Box> = { World: [-EDGE, -EDGE, WIDE + 2 * EDGE, TALL + 2 * EDGE], "Western US": around([-113, 37.5], 246), "East Asia": around([120, 21], 293) };
/** The same random-looking number (-1 to 1) for the same `n` */
const rough = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };
/** One marker swipe, a little bowed */
const swipe = (n: number, [x1, y1, x2, y2]: number[], color: string, width: number, opacity: number, by = 2, wave = 15) => {
  const points = Array.from({ length: 27 }, (_, k): [number, number] => { const t = k / 26, bow = 14 * t * (1 - t); return [x1 + (x2 - x1) * t + bow * rough(n), y1 + (y2 - y1) * t + bow * rough(n + 0.5)]; });
  return <path key={n} d={wobbly(points, by, wave)} stroke={color} strokeWidth={(width + 2 * rough(n + 0.3)).toFixed(1)} opacity={(opacity + 0.1 * rough(n + 0.7)).toFixed(2)} />;
};
// The paper plane drops the pins, and the totals go up as they land
const DROPS = drops(PINS, p => spot(p.at)), dropAt = new Map(DROPS.map(({ place, at }) => [place, at]));
/** How many different ones there are once each pin has landed */
const totals = (of: (p: typeof PINS[number]) => string[]) => DROPS.map(({ landed }, i): [number, number] => [landed, new Set(DROPS.slice(0, i + 1).flatMap(d => of(d.place))).size]);
const PLANE = (
  <svg viewBox={VIEWS.World.join(" ")} aria-hidden="true" className="trip pointer-events-none absolute inset-0 z-10 size-full group-not-data-[view=World]/map:hidden" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <g className="trip-trail" stroke="#2A82A8" strokeWidth="4">{TRAIL.map(({ d, at }) => <path key={d} d={d} style={{ animationDelay: `${at}s` }} />)}</g>
    <g className="trip-plane" stroke="#3a4157" strokeWidth="4" style={{ offsetPath: `path("${ROUTE}")`, animationDuration: `${FLIGHT}s`, animationDelay: `${TAKEOFF}s` }}>
      <path fill="#fffdf8" d="M39 0L-30 -27L-16 -2Z" /><path fill="#7EC8E3" d="M39 0L-16 -2L-14 19L-3 6Z" /><path fill="#fffdf8" d="M39 0L-3 6L16 22Z" />
    </g>
  </svg>
);
const LAND = Array.from({ length: 130 }, (_, i) => swipe(i, [i * 12 - 340, 540, i * 12 - 10, -20], "#F2BE45", 11.5, 0.64));
const DEPTHS = ["#bfe3ef", "#7EC8E3", "#45A5CB", "#2A82A8", "#24506f"];
const SEA = Array.from({ length: 20 }, (_, i) => swipe(i + 200, [-10, 76 + i * 14, 1210, 76 + i * 14], DEPTHS[Math.floor(i / 4)], 20, 0.9, 5, 45));
const WAVES = [[90, 353], [250, 463], [405, 143], [560, 453], [690, 493], [800, 393], [1110, 353], [905, 488], [130, 243]];

const RING = "M47.8 11.3C54 18 57 31 53.9 40.3C49 51 35 57 22 53.8C9 49 2 36 5.2 23.8C9 10 21 3 34.1 5C41 6 47 9 51.4 13.6"; // a marker circle, in a box of 60
/** A total in my handwriting, circled. It counts up in `steps` */
const Circled = ({ steps, color, turn = 0, children }: { steps: [at: number, total: number][]; color: string; turn?: number; children: string }) => (
  <span className="flex flex-col items-center gap-1 sm:flex-row sm:gap-2.5">
    <span className="relative grid size-11 shrink-0 place-items-center sm:size-16">
      <svg viewBox="0 0 60 60" aria-hidden="true" className="absolute inset-0" {...PEN} stroke={color} strokeWidth="4.5" style={{ rotate: `${turn}deg` }}><path d={RING} /></svg>
      <Tally steps={steps} className="h-5 sm:h-7" />
      <span className="sr-only">{steps.at(-1)![1]}</span>
    </span>
    {children}
  </span>
);

const EDGE_OUT = wobblyBox(0, 6), EDGE_IN = wobblyBox(5, 6);
/** A paper card with a hand-drawn border. The `backdrop` is cut to the same wobble, so it always ends right at it */
const Card = ({ className, backdrop, children }: { className: string; backdrop?: React.ReactNode; children: React.ReactNode }) => (
  <div className={`relative ${className}`}>
    <div aria-hidden="true" className="pointer-events-none absolute -inset-1.5 bg-[#3a4157]" style={{ clipPath: EDGE_OUT }}>
      <div className="absolute inset-0 bg-[#fffdf8]" style={{ clipPath: EDGE_IN }}><div className="absolute inset-1.5">{backdrop}</div></div>
    </div>
    {children}
  </div>
);
const heading = "font-extrabold tracking-[-0.02em] text-xl sm:text-3xl";

// The bottom of the fish tank: sand, seaweed with a rock, and a wooden sign for my best score
const SAND = <svg viewBox="0 0 480 84" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 bottom-0 h-16 w-full sm:h-18"><path vectorEffect="non-scaling-stroke" fill="#F0D9A0" stroke="#3a4157" strokeWidth="4" d="M-20 18C60 0 130 8 220 16C310 24 390 -2 500 8V110H-20Z" /></svg>;
const FRONDS = "M12 58C4 40 18 28 10 10M28 59C36 44 26 34 34 20";
const SEAWEED = <svg viewBox="0 0 100 86" aria-hidden="true" fill="none" stroke="#3a4157" strokeLinecap="round" strokeLinejoin="round" className="absolute bottom-6 left-7 w-22 sm:left-10 sm:w-25"><g filter="url(#marker-krill)"><path strokeWidth="10" d={FRONDS} /><path stroke="#6fae6b" strokeWidth="5" d={FRONDS} /><path fill="#a9afbd" strokeWidth="4" d="M58 80C64 66 82 68 86 82Z" /></g></svg>;
const SIGN = <svg viewBox="272 284 164 156" aria-hidden="true" fill="none" stroke="#3a4157" strokeLinecap="round" strokeLinejoin="round" className="w-full overflow-visible"><g filter="url(#marker-krill)">
  <path strokeWidth="17" d="M352 352V430" /><path stroke="#b5713f" strokeWidth="9" d="M352 352V430" />
  <path fill="#b87341" strokeWidth="4.5" d="M279 296C320 291 384 294 426 290L429 366C380 370 326 367 281 371Z" /><path stroke="#e0a874" strokeWidth="4" d="M290 306L302 305M407 357L418 356" />
  <path fill="#F0D9A0" strokeWidth="4" d="M330 436C338 420 366 420 374 436Z" />
</g></svg>;

/** The end of About: a marker map of where I've been, and how many times I've been one in a krillion */
export default function OffTheClock() {
  return (
    <section id="off-the-clock" className="overflow-x-clip rounded-t-[48px] bg-[#F5F0E8] px-4 pt-7 pb-16 text-[#181a18] sm:px-12 md:px-16 md:pt-8 lg:px-24">
      <div className="flex items-end gap-3 sm:gap-6">
        <div className="cast mb-4 w-20 shrink-0 sm:mb-6 sm:w-32"><Image src={paco} alt="Cartoon of Paco's head with a suitcase on top" sizes="128px" className="h-auto w-full" /></div>
        <h2 className="pb-6 sm:pb-10 text-4xl leading-none font-extrabold tracking-[-0.04em] sm:text-6xl lg:text-7xl">Paco off the clock</h2>
      </div>

      <BuildPiece id="world-map" how="trip" duration={TAKEOFF + FLIGHT + 0.6} seen={0.5} cursor={false}>
      <Card className="pb-5">
        <div className="relative sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-8 sm:gap-y-3 sm:px-7 sm:py-4">
        <h3 className={`px-5 pt-4 sm:p-0 ${heading}`}>My World Map: I love to travel!</h3>
        <div className="grid grid-cols-3 px-2 py-3 text-lg font-bold tracking-[-0.02em] sm:flex sm:gap-7 sm:p-0 sm:text-xl">
          <Circled steps={totals(p => p.cities)} color="#DE5C4E">cities</Circled>
          <Circled steps={totals(p => [p.country])} color="#F2BE45" turn={70}>{countries.size === 1 ? "country" : "countries"}</Circled>
          <Circled steps={totals(p => [p.continent])} color="#45A5CB" turn={140}>{continents.size === 1 ? "continent" : "continents"}</Circled>
        </div>
        </div>
        <ZoomMap views={VIEWS} map={<>
            <defs><path id="coast" d={wobblyPath(COAST)} /><clipPath id="land"><use href="#coast" /></clipPath></defs>
            <g>
              <g stroke="#7EC8E3" opacity="0.38" className="map-shallows">{/* three widths, as Safari leaves nicks in one wide line */}<use href="#coast" strokeWidth="24" /><use href="#coast" strokeWidth="17" /><use href="#coast" strokeWidth="10" /></g>
              <use href="#coast" fill="#fffdf8" />
              <g clipPath="url(#land)">{LAND}</g>
              <g stroke="#7EC8E3" strokeWidth="5" className="map-waves">{WAVES.map(([x, y]) => <path key={x} d={`M${x} ${y}q8 -10 17 -1t17 0t17 -1`} />)}</g>
              <use href="#coast" stroke="#3a4157" className="map-coast" />
            </g>
          </>}>
          {/* Southern pins last, so they stand in front */}
          {[...PINS].sort((a, b) => b.at[1] - a.at[1]).map(pin => {
            const { name, cities, country, continent, at, note } = pin;
            const label = ["Hong Kong", "Singapore"].includes(name) ? name : `${name}, ${country}`;
            const [x, y] = spot(at), says = note ?? (name.includes(cities[0]) ? "" : cities.join(", "));
            const region = country === "USA" ? "Western US" : continent === "Asia" && country !== "UAE" ? "East Asia" : undefined;
            return (
              <Peek key={name} data-pin aria-label={[label, says].filter(Boolean).join(": ")} data-region={region} className={`group pointer-events-none absolute -mt-[calc(var(--w)*1.28)] -ml-[calc(var(--w)/2)] w-(--w) outline-none [--w:1rem] group-not-data-[view=World]/map:[--w:1.375rem] sm:[--w:clamp(20px,2.3vw,30px)] ${region === "East Asia" ? "group-data-[view='Western_US']/map:hidden" : region ? "group-data-[view='East_Asia']/map:hidden" : "group-not-data-[view=World]/map:hidden"}`} style={{ left: `calc((${x} - var(--bx)) / var(--bw) * 100%)`, top: `calc((${y} - var(--by)) / var(--bh) * 100%)`, animationDelay: `${dropAt.get(pin)}s` }}>
                <svg viewBox="0 0 30 40" aria-hidden="true" className="w-full overflow-visible" {...PEN} strokeWidth="3.4">{/* Only the drawn pin takes the pointer, so close ones don't block each other */}<path className="pointer-events-auto fill-[#DE5C4E] group-focus-visible:fill-[#7EC8E3]" d="M15 38C11 29 3 23 3 14C3 7 8 2.5 15 2.5S27 7 27 14C27 23 19 29 15 38Z" /><circle cx="15" cy="14" r="4" fill="#fffdf8" stroke="none" /></svg>
                {/* Opens toward the middle of the map, so it stays on the screen. Only it comes to the front: a pin that did would cover its neighbors */}
                <span className={`peek-note top-[calc(100%+8px)] z-10 max-w-60 text-left sm:max-w-none sm:whitespace-nowrap ${x < 360 ? "-left-6" : x > 840 ? "-right-8" : "left-1/2 -translate-x-1/2"}`}>
                  <span className="block px-1 font-bold">{label}</span>
                  {says && <span className="block px-1 text-sm opacity-65">{says}</span>}
                </span>
              </Peek>
            );
          })}
          {PLANE}
        </ZoomMap>
      </Card>
      </BuildPiece>

      <div className="mt-6 grid gap-6 lg:grid-cols-[3fr_2fr]">
      <BuildPiece id="food-ranking" how="conveyor" duration={3} seen={0.6} cursor={false}>
      <Card className="pb-6">
        <h3 className={`relative px-5 pt-4 sm:px-7 ${heading}`}>My Berkeley Food Ranking</h3>
        <FoodRanking />
      </Card>
      </BuildPiece>

      <BuildPiece id="fish-tank" how="splash" duration={3.4} seen={0.6} cursor={false} className="h-100 lg:h-auto [&>.piece-content]:h-full">
      <Card className="h-full" backdrop={<><svg viewBox="0 0 1200 336" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" fill="none" strokeLinecap="round"><g>{SEA}</g></svg>{SAND}</>}>
        <h3 className={`relative px-5 pt-4 sm:px-7 ${heading}`}>My One in a Krillion Fish Tank!</h3>
        {SEAWEED}
        <div className="tank absolute inset-0">
        <div className="drop-sign absolute right-8 bottom-5 w-34 sm:right-11 sm:w-41">
          {SIGN}
          <p className="absolute inset-x-0 top-[30.2%] -translate-y-1/2 [&_svg]:mx-auto [&_svg]:stroke-[#fffdf8]"><span className="sr-only">{BEST_SCORE} best score</span><span aria-hidden="true"><Written text={`${BEST_SCORE}`} className="h-7 sm:h-9" /><Written text="BEST SCORE" className="mt-1.5 h-3 [stroke-width:5] sm:h-3.75" /></span></p>
        </div>
        </div>
        <Krillions items={KRILLIONS} />
      </Card>
      </BuildPiece>
      </div>
    </section>
  );
}
