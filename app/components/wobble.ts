// Hand-drawn wobble, worked out once instead of with an SVG filter: Safari redraws a big filter whenever it scrolls into view, which froze the page
type Point = [x: number, y: number];

const random = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };
const mix = (a: number, b: number, t: number) => a + (b - a) * t * t * (3 - 2 * t);
/** Smooth noise, -1 to 1 */
const noise = (x: number, y: number) => {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j;
  return mix(mix(random(i, j), random(i + 1, j), u), mix(random(i, j + 1), random(i + 1, j + 1), u), v);
};
const shift = ([x, y]: Point, by: number, wave: number): Point => [x + by * noise(x / wave, y / wave), y + by * noise(x / wave + 57, y / wave + 31)];

/** A line through `points`, wobbled */
export const wobbly = (points: Point[], by = 1.6, wave = 15) => `M${points.map(p => shift(p, by, wave).map(v => +v.toFixed(1)).join(" ")).join("L")}`;

/** The same for a path of closed curves (M, Q, Z) */
export const wobblyPath = (d: string) => d.split(/(?=M)/).map(part => {
  const [start, ...rest] = part.match(/-?[\d.]+ -?[\d.]+/g)!.map(p => p.split(" ").map(Number) as Point), points = [start];
  for (let i = 0; i < rest.length; i += 2) {
    const [a, b, c] = [points.at(-1)!, rest[i], rest[i + 1]], n = Math.max(2, Math.round(Math.hypot(c[0] - a[0], c[1] - a[1]) / 7));
    for (let k = 1; k <= n; k++) { const t = k / n, u = 1 - t; points.push([0, 1].map(m => u * u * a[m] + 2 * u * t * b[m] + t * t * c[m]) as Point); }
  }
  return `${wobbly(points)}Z`;
}).join("");

/** A box drawn with a marker, as a clip-path `inset` px in from a box that's `room` px bigger all around. Two of them make the line: the inner one strays a little on its own, so it gets thicker and thinner.
 *  Fits any size, but its wobble is spaced for one around `w` by `h`. `seed` draws it differently */
export function wobblyBox(inset: number, room: number, { w = 1200, h = 700, radii = [30, 24, 32, 26], seed = 0 } = {}) {
  const at: string[] = [];
  const add = (fx: number, x: number, fy: number, y: number) => { // a share of the width and height, plus px
    const dx = fx * w, dy = fy * h + seed * 999, [sx, sy] = shift(shift([dx + x, dy + y], 2, 130), inset ? 0.9 : 0, 50);
    at.push(`calc(${(fx * 100).toFixed(1)}% + ${(sx - dx).toFixed(1)}px) calc(${(fy * 100).toFixed(1)}% + ${(sy - dy).toFixed(1)}px)`);
  };
  for (const side of [0, 1, 2, 3]) { // from the top left, clockwise
    const fx = +(side === 1 || side === 2), fy = +(side > 1), r = radii[side], edge = inset + room, turn = Math.PI * (1 + side / 2);
    for (let k = 0; k <= 6; k++) { // the corner
      const a = turn + k / 6 * Math.PI / 2, c = r + room;
      add(fx, (fx ? -c : c) + (r - inset) * Math.cos(a), fy, (fy ? -c : c) + (r - inset) * Math.sin(a));
    }
    const across = side % 2 === 0, n = Math.max(4, Math.round((across ? w : h) / 30)), next = radii[(side + 1) % 4];
    for (let k = 1; k < n; k++) { // then the side after it; px shift evenly from this corner's end to the next one's
      const t = k / n, along = (r + room) * (1 - t) - (next + room) * t;
      if (across) add(side ? 1 - t : t, side ? -along : along, fy, fy ? -edge : edge);
      else add(fx, fx ? -edge : edge, side === 1 ? t : 1 - t, side === 1 ? along : -along);
    }
  }
  return `polygon(${at.join(",")})`;
}
