import { clamp, ease, mix } from "./CanvasTitle";

export type Point = [number, number];
export const LAND = 0.35, LOOSE = 0.55, PLUGGED = 1.8, SETTLED = 2.5; // seconds into arriving: when I've hopped up, the cord's loose end appears, it reaches the button, and I start talking
export const settling = (since: number) => clamp(1 - since / (SETTLED - PLUGGED)); // fades what's still moving, so nothing snaps at the end

/** A small tile of marker ink: the colour, a little blotchy and grainy like my drawings */
export function ink(pen: CanvasRenderingContext2D, [red, green, blue]: number[]) {
  const tile = document.createElement("canvas"), side = tile.width = tile.height = 128, on = tile.getContext("2d")!, px = on.createImageData(side, side);
  for (let i = 0; i < side * side; i++) {
    const x = i % side / side * Math.PI * 2, y = Math.floor(i / side) / side * Math.PI * 2;
    const shade = 9 * Math.sin(3 * x + 2 * Math.sin(2 * y)) * Math.sin(4 * y + Math.sin(3 * x)) + (Math.random() - 0.5) * 16;
    px.data.set([red + shade, green + shade, blue + shade, 255], i * 4);
  }
  on.putImageData(px, 0, 0);
  return pen.createPattern(tile, "repeat")!;
}
/** A plug's outline: [out of the socket, across], in cord widths */
const PLUG: Point[] = [[-0.4, -1.05], [0.6, -1.18], [1.45, -1.02], [1.85, -0.66], [2.6, -0.56], [3.2, -0.5], [3.3, 0.1], [3.1, 0.52], [2.5, 0.55], [1.8, 0.74], [1.4, 1.08], [0.5, 1.12], [-0.4, 1.16]];
/** The same random-looking number (-1 to 1) for the same `n` */
export const rough = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };

/** The curly cord from a button to my phone, with a plug at each end, in marker (LetsTalk.tsx, BookPhone.tsx). `end`: where it goes into the phone; `midX`, `midY`, `wide`, `high`: the button;
 *  `size`: how wide my phone's picture is; `stacked`: the phone is below the button; `intro`: seconds into arriving; `power`: how much it wiggles, 0-1. Gives back how many coils it has, to pass in again */
export function drawCord(pen: CanvasRenderingContext2D, navy: CanvasPattern, red: CanvasPattern, { end, midX, midY, wide, high, size, thick, stacked, intro, time, power, coils }: { end: Point; midX: number; midY: number; wide: number; high: number; size: number; thick: number; stacked: boolean; intro: number; time: number; power: number; coils: number }) {
  const r = thick * 1.2;
  // Out of the button's side, or straight down from it when I'm below
  let start: Point = stacked ? [midX - wide / 2 + 34, midY + high / 2 - 4] : [midX + wide / 2 - 4, midY], way = stacked ? Math.PI / 2 : 0;
  const loose = intro < PLUGGED, flown = ease(clamp((intro - LOOSE - 0.3) / (PLUGGED - LOOSE - 0.3))), arc = Math.sin(flown * Math.PI);
  if (loose) { // its end peeks out from the phone, then leaps over to the button
    const peek = clamp((intro - LOOSE) / 0.3), short = 26 * Math.sin(Math.PI * clamp((flown - 0.8) / 0.2)); // stops just short, then pushes in
    start = [mix(end[0] - 30 - peek * Math.min(120, end[0] * 0.4), start[0] + (stacked ? 0 : short), flown), mix(end[1] - 26 * peek * (1 + 0.4 * Math.sin(time * 14)), start[1] + (stacked ? short : 0), flown) - arc * (stacked ? 30 : 190)];
    way = mix(0.35, way, flown) - Math.sin(flown * 2 * Math.PI) * 0.45;
  }
  const cos = Math.cos(way), sin = Math.sin(way), flip = stacked ? -1 : 1;
  const along = (far: number, off = 0): Point => [start[0] + (far * cos - off * flip * sin) * thick, start[1] + (far * sin + off * flip * cos) * thick], back = (far: number, off = 0): Point => [end[0] - far * thick, end[1] + off * thick], out = along(4.6), into = back(4); // plugged in at both ends, and straight there before it curls
  const across = into[0] - out[0], far = Math.hypot(across, into[1] - out[1]);
  const bend = far * (stacked ? 0.6 : 0.31), bends: Point[] = [out, [out[0] + bend * cos - (stacked ? 12 : 0), out[1] + bend * sin], stacked ? [into[0] - size * 0.07 - across * 0.65, into[1] - Math.max(0, size * 0.25 - across)] : [into[0] - far * 0.36, into[1] + size * 0.03], into];
  const wanted = bends.reduce((sum, p, i) => i ? sum + Math.hypot(p[0] - bends[i - 1][0], p[1] - bends[i - 1][1]) : sum, far) / 2 / (r * 3.1);
  if (loose) coils = Math.max(3, mix(wanted, Math.round(wanted), flown ** 12)); // more of it comes out as it goes
  else if (!power || !coils || coils % 1) coils = Math.round(wanted);

  const bits = Math.round(coils * 18), since = intro - PLUGGED, wiggle = loose ? 1 - 0.8 * flown : intro < SETTLED ? (0.2 + 9 * since) * Math.exp(-6 * since) * settling(since) : power; // a jolt as it's plugged in, dying down
  const points = Array.from({ length: bits + 1 }, (_, i) => {
    const t = i / bits, u = 1 - t, curl = r * Math.min(1, t / 0.035, u / (stacked ? 0.09 : 0.035)) * (1 + 0.12 * Math.sin((i - bits) * 0.23)), turned = ((i - bits) / 9 + (stacked ? 1.8 - t / 2 : 1.3)) * Math.PI; // the first and last curls line up with the plugs
    const [x, y] = [0, 1].map(k => u ** 3 * bends[0][k] + 3 * u * u * t * bends[1][k] + 3 * u * t * t * bends[2][k] + t ** 3 * bends[3][k]);
    const wave = wiggle * r * Math.sin(Math.PI * t) * Math.sin(t * 16 - time * 15);
    return [x + curl * 1.25 * Math.cos(turned), y + curl * Math.sin(turned) + wave];
  });
  points.unshift(...[0, 1, 2, 3, 4].map(far => along(far)));
  points.push(...[3, 2, 1, 0].map(far => back(far)));

  // Drawn from one end to the other in short strokes, the red just behind its outline, so each loop passes over the last. Safari can't keep up with many more strokes than this.
  // While ringing it's redrawn a few times a second, like the bubble
  const take = Math.floor(time / 0.2) % 3 * 1000, step = 3;
  pen.lineCap = pen.lineJoin = "round"; // sharp joins shoot out spikes where the cord starts, as its points nearly touch there
  const stroke = (i: number, style: CanvasPattern, wide: number) => {
    if (i < 1 || i >= points.length) return;
    pen.strokeStyle = style;
    pen.lineWidth = wide * (1 + 0.13 * Math.sin(i * 0.31 + take) + 0.09 * rough(i + take));
    pen.beginPath();
    for (let k = i - 1; k < Math.min(i + step, points.length); k++) pen.lineTo(points[k][0] + thick * 0.05 * rough(k + take + 0.3), points[k][1] + thick * 0.05 * rough(k + take + 0.7));
    pen.stroke();
  };
  for (let i = 1; i < points.length + step; i += step) { stroke(i, navy, thick); stroke(i - step, red, thick * 0.46); }
  // The plugs, pushed into the button and the phone, drawn like the cord: an uneven line that runs past where it began, and red a little off it
  for (const [side, seed] of [[along, 0], [back, 50]] as const) {
    const at = ([far, off]: Point, n: number) => side(far + 0.07 * rough(n + seed + take), off + 0.09 * rough(n + seed + take + 0.5));
    if (loose && !seed) for (const off of [-0.5, 0.5]) { // its prongs
      pen.strokeStyle = navy;
      pen.lineWidth = thick * 0.55;
      pen.beginPath();
      for (const far of [-0.4, -1.5]) pen.lineTo(...side(far, off));
      pen.stroke();
    }
    const shape = PLUG.map(at), line = [...shape, ...shape.slice(0, 3)].flatMap((p, n, all) => n ? [[(all[n - 1][0] + p[0]) / 2, (all[n - 1][1] + p[1]) / 2], [(all[n - 1][0] + p[0] * 6 + (all[n + 1] ?? p)[0]) / 8, (all[n - 1][1] + p[1] * 6 + (all[n + 1] ?? p)[1]) / 8]] : []);
    pen.fillStyle = red;
    pen.beginPath();
    for (const [x, y] of line) pen.lineTo(x + thick * 0.07, y + thick * 0.09);
    pen.fill();
    pen.strokeStyle = navy;
    const mark = (from: number[], to: number[], n: number) => {
      pen.lineWidth = thick * (0.31 + 0.07 * Math.sin(n * 0.7 + seed) + 0.06 * rough(n + seed + take));
      pen.beginPath();
      pen.moveTo(from[0], from[1]);
      pen.lineTo(to[0], to[1]);
      pen.stroke();
    };
    line.forEach((p, n) => n && mark(line[n - 1], p, n));
    if (!seed) mark(at([1.35, -0.45], 20), at([1.25, 0.5], 21), 22); // a ridge, hidden on the phone's
  }
  return coils;
}
