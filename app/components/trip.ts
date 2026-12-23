type Point = [x: number, y: number];

// The paper plane's route over the map (OffTheClock.tsx), in the map's units: California, Dubai, Asia, then Australia
export const ROUTE = "M-60 140C18 164 96 187 180 185C275 182 378 145 480 150C579 154 678 198 760 228C818 249 867 263 920 250C969 238 1021 202 1060 215C1096 227 1121 283 1120 330C1119 377 1092 415 1060 450C1024 489 982 525 940 560";
export const TAKEOFF = 0.5, FLIGHT = 4.4; // seconds
const LAND = 0.3; // how long a pin takes to hit the map
const DASH = 21; // from one dash to the next

const [start, ...rest] = ROUTE.match(/-?\d+ -?\d+/g)!.map(p => p.split(" ").map(Number) as Point);
/** Points along the route, each with how far along it is */
const along: { p: Point; far: number }[] = [{ p: start, far: 0 }];
for (let i = 0; i < rest.length; i += 3) {
  const a = i ? rest[i - 1] : start, [b, c, d] = rest.slice(i, i + 3);
  for (let n = 1; n <= 60; n++) {
    const t = n / 60, u = 1 - t, [x, y] = [0, 1].map(k => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]), last = along.at(-1)!;
    along.push({ p: [x, y], far: last.far + Math.hypot(x - last.p[0], y - last.p[1]) });
  }
}
const length = along.at(-1)!.far, when = (far: number) => +(TAKEOFF + far / length * FLIGHT).toFixed(2);

/** The trail's dashes, and when the plane has left each one behind */
export const TRAIL = Array.from({ length: Math.floor(length / DASH) }, (_, i) => {
  const points = along.filter(({ far }) => far >= i * DASH && far <= i * DASH + 11).map(({ p }) => p.map(v => v.toFixed(1)).join(" "));
  return { d: `M${points.join("L")}`, at: when(i * DASH + 40) };
}).filter(({ d }) => d.includes("L"));

/** When each place's pin drops: as the plane passes it, one at a time. `landed` is when it hits the map */
export function drops<T>(places: T[], spot: (place: T) => number[]) {
  let last = 0;
  return places.map(place => {
    const [x, y] = spot(place), far = ({ p }: { p: Point }) => Math.hypot(p[0] - x, p[1] - y);
    return { place, at: when(along.reduce((a, b) => far(b) < far(a) ? b : a).far) };
  }).sort((a, b) => a.at - b.at).map(({ place, at }) => {
    last = Math.max(at, last + 0.07);
    return { place, at: +last.toFixed(2), landed: +(last + LAND).toFixed(2) };
  });
}
