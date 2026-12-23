import { DEEP_BLUE, INK, LIGHT_BLUE, RED, YELLOW, blend, clamp, ease, mix, type TitleMove } from "./CanvasTitle";

export const COLORS = [LIGHT_BLUE, RED, YELLOW, DEEP_BLUE, LIGHT_BLUE, RED]; // one per letter
const POINTS = 220; // around each outline

// The outlines in "Design" (DM Sans Bold, 1000 units to the em, from its baseline), so this only works for that word in that font.
// Each has the shape it starts as (none: a hole, which opens up from its middle), how many points to turn that by so it unfolds without twisting,
// and which points are the corners of the rough draft
export const PIECES: { letter: number; shape?: string; turn?: number; corners: number[]; outline: string }[] = [
  { letter: 0, shape: "M69 -700Q314 -700 488 -597Q661 -495 661 -350Q661 -205 488 -103Q314 0 69 0Z", turn: 152, corners: [0, 67, 89, 116, 143, 171, 198], outline: "M69 0L69 -700L303 -700Q426 -700 505 -657Q584 -613 623 -535Q661 -456 661 -350Q661 -244 623 -165Q584 -87 505 -43Q426 0 303 0L69 0Z" },
  { letter: 0, corners: [0, 73, 88, 118, 147, 177, 206], outline: "M204 -116L204 -585L296 -585Q382 -585 432 -557Q481 -529 502 -476Q523 -424 523 -350Q523 -277 502 -224Q481 -172 432 -144Q382 -116 296 -116L204 -116Z" },
  { letter: 1, shape: "M51 -252Q51 -361 125 -439Q199 -516 304 -516Q409 -516 483 -439Q557 -361 557 -252Q557 -143 483 -65Q409 12 304 12Q199 12 125 -65Q51 -143 51 -252Z", turn: 188, corners: [0, 19, 37, 57, 76, 94, 112, 150, 168, 179, 192], outline: "M307 12Q231 12 174 -20Q116 -53 84 -112Q51 -171 51 -247Q51 -326 83 -386Q114 -447 173 -481Q231 -516 308 -516Q383 -516 439 -483Q495 -451 526 -394Q557 -338 557 -267Q557 -257 557 -244Q557 -232 555 -219L184 -219Q187 -187 199 -162Q214 -131 242 -114Q270 -98 306 -98Q344 -98 369 -114Q393 -130 405 -155L543 -155Q529 -108 496 -70Q463 -32 416 -10Q368 12 307 12Z" },
  { letter: 1, corners: [0, 67, 131], outline: "M187 -302Q191 -325 200 -343Q216 -375 245 -391Q273 -407 308 -407Q356 -407 387 -378Q418 -349 421 -302L187 -302Z" },
  { letter: 2, shape: "M40 -516L484 -516L484 12L40 12Z", turn: 127, corners: [0, 13, 26, 37, 47, 56, 89, 101, 112, 124, 136, 146, 155, 162, 195, 208], outline: "M272 12Q202 12 152 -10Q102 -33 73 -71Q44 -110 40 -159L174 -159Q178 -141 190 -125Q202 -110 222 -101Q242 -91 270 -91Q297 -91 314 -99Q332 -106 341 -119Q349 -132 349 -146Q349 -167 337 -178Q325 -189 301 -197Q278 -204 245 -211Q209 -218 175 -228Q140 -238 113 -255Q85 -271 70 -296Q54 -321 54 -358Q54 -403 78 -439Q102 -474 148 -495Q195 -516 258 -516Q350 -516 403 -475Q456 -434 467 -362L340 -362Q333 -386 313 -399Q292 -412 258 -412Q222 -412 203 -399Q185 -386 185 -366Q185 -352 197 -341Q209 -330 232 -322Q254 -314 288 -307Q346 -295 390 -280Q433 -265 459 -236Q484 -207 484 -153Q484 -105 459 -68Q433 -30 385 -9Q337 12 272 12Z" },
  { letter: 3, shape: "M69 -504L204 -504L204 0L69 0Z", turn: 133, corners: [0, 87, 110, 197], outline: "M69 0L69 -504L204 -504L204 0L69 0Z" },
  { letter: 3, shape: "M54 -649Q54 -680 78 -703Q103 -725 137 -725Q172 -725 197 -703Q221 -680 221 -649Q221 -618 197 -595Q172 -573 138 -573Q103 -573 78 -595Q54 -618 54 -649Z", turn: 165, corners: [0, 55, 110, 165], outline: "M137 -573Q100 -573 77 -595Q54 -616 54 -649Q54 -682 77 -704Q100 -725 137 -725Q174 -725 197 -704Q221 -682 221 -649Q221 -616 197 -595Q174 -573 137 -573Z" },
  { letter: 4, shape: "M299 -516L553 -142L299 232L44 -142Z", turn: 119, corners: [0, 13, 25, 36, 41, 53, 65, 77, 89, 95, 110, 116, 123, 130, 142, 153, 159, 195, 208], outline: "M283 232Q211 232 157 215Q103 197 74 162Q44 126 44 74Q44 38 62 7Q78 -20 107 -43Q94 -49 83 -56Q62 -69 49 -82L49 -105L137 -200Q118 -217 104 -240Q80 -281 80 -332Q80 -383 105 -424Q130 -466 176 -491Q221 -516 284 -516Q327 -516 363 -504L553 -504L553 -424L466 -417Q486 -379 486 -332Q486 -281 462 -239Q438 -198 393 -173Q347 -149 284 -149Q249 -149 219 -156L183 -121Q185 -120 187 -119Q197 -113 214 -109Q230 -105 256 -101Q281 -98 321 -94Q388 -89 430 -70Q472 -51 492 -19Q512 13 512 59Q512 104 488 143Q463 182 413 207Q362 232 283 232Z" },
  { letter: 4, corners: [0, 76, 129, 185], outline: "M218 -12Q252 -7 293 -3Q350 1 370 18Q389 34 389 62Q389 83 376 99Q362 114 338 122Q314 130 282 130Q249 130 223 123Q196 115 181 100Q166 84 166 60Q166 34 186 11Q198 -2 218 -12Z" },
  { letter: 4, corners: [0, 56, 111, 165], outline: "M284 -252Q244 -252 220 -272Q196 -292 196 -332Q196 -371 221 -391Q245 -411 284 -411Q323 -411 347 -391Q370 -371 370 -332Q370 -292 347 -272Q323 -252 284 -252Z" },
  { letter: 5, shape: "M66 -271Q66 -372 138 -444Q210 -516 311 -516Q412 -516 484 -444Q556 -372 556 -271L556 0L66 0Z", turn: 204, corners: [0, 41, 50, 57, 73, 87, 100, 124, 134, 157, 172, 188, 209], outline: "M66 0L66 -504L185 -504L195 -422Q218 -465 261 -490Q303 -516 362 -516Q425 -516 468 -490Q511 -464 534 -414Q556 -364 556 -291L556 0L422 0L422 -279Q422 -338 397 -370Q371 -402 317 -402Q284 -402 258 -386Q232 -371 217 -341Q201 -312 201 -269L201 0L66 0Z" },
];

type Point = number[];

/** POINTS evenly spaced points along a closed path of M, L and Q commands (the browser's getPointAtLength is too slow for this many) */
export function spread(path: string): Point[] {
  const line: Point[] = [];
  for (const [command] of path.matchAll(/[MLQ][^MLQZ]+/g)) {
    const n = command.slice(1).split(" ").map(Number), from = line[line.length - 1];
    if (n.length === 2) line.push(n);
    else for (let k = 1; k <= 12; k++) line.push([0, 1].map(a => mix(mix(from[a], n[a], k / 12), mix(n[a], n[a + 2], k / 12), k / 12)));
  }
  line.push(line[0]);
  const along = [0];
  for (let k = 1; k < line.length; k++) along.push(along[k - 1] + Math.hypot(line[k][0] - line[k - 1][0], line[k][1] - line[k - 1][1]));
  let at = 0;
  return Array.from({ length: POINTS }, (_, k) => {
    const d = along[along.length - 1] * k / POINTS;
    while (along[at + 1] < d) at++;
    return [0, 1].map(a => mix(line[at][a], line[at + 1][a], (d - along[at]) / (along[at + 1] - along[at] || 1)));
  });
}

/** Design's title, made like a design: basic shapes drop in, become a rough draft of the letters with guides and corner points,
 *  then smooth out into the word */
export const shapeMove: TitleMove = {
  duration: 2.7,
  right: 40,
  plan(_, { base, ends, above, show }) {
    const wide = ends[ends.length - 1];
    const trace = (path: string, letter: number) => spread(path).map(([x, y]) => [(letter ? ends[letter - 1] : 0) + x * 0.144, base + y * 0.144]);
    const middle = (points: Point[], axis: number) => {
      const v = points.map(p => p[axis]);
      return (Math.min(...v) + Math.max(...v)) / 2;
    };

    const pieces = PIECES.map(({ letter, shape, turn = 0, corners, outline }) => {
      const final = trace(outline, letter);
      const rough: Point[] = [];
      corners.forEach((from, n) => {
        const to = corners[(n + 1) % corners.length], steps = (to - from + POINTS) % POINTS;
        for (let k = 0; k < steps; k++) rough[(from + k) % POINTS] = [0, 1].map(a => mix(final[from][a], final[to][a], k / steps));
      });
      const x = middle(final, 0), y = middle(final, 1);
      const first = shape ? trace(shape, letter) : final.map(() => [x, y]);
      return { letter, hole: !shape, corners, first: first.map((_, k) => first[(k + turn) % POINTS]), rough, final };
    });
    const solids = pieces.filter(p => !p.hole).map(p => {
      const main = pieces.find(q => q.letter === p.letter)!; // the i's dot moves with its stem
      return { ...p, holes: p === main ? pieces.filter(q => q.hole && q.letter === p.letter) : [], x: middle(main.first, 0), y: Math.max(...main.first.map(q => q[1])) };
    });

    return (g, t) => {
      const draft = ease(clamp((t - 0.88) / 0.35)) * (1 - ease(clamp((t - 1.82) / 0.4)));
      g.lineJoin = "round";
      if (draft) {
        g.globalAlpha = draft * 0.4;
        g.strokeStyle = "#2A82A8";
        g.lineWidth = 1.2;
        g.setLineDash([5, 5]);
        g.beginPath();
        for (const y of [base - 101, base - 71, base, base + 31]) { g.moveTo(-16, y); g.lineTo(mix(-16, wide + 30, ease(clamp((t - 0.88) / 0.4))), y); }
        g.stroke();
        g.setLineDash([]);
      }

      const real: boolean[] = [];
      for (const { letter, corners, holes, x, y, ...piece } of solids) {
        // Falls in spinning, squashes, hops once
        const since = t - letter * 0.06, landed = since - 0.32;
        const inked = clamp((t - 2.15 - letter * 0.035) / 0.28);
        real[letter] = inked > 0.9;
        if (since <= 0 || real[letter]) continue;
        const fall = 1 - Math.min(1, since / 0.32) ** 2;
        const hop = landed > 0 ? Math.sin(clamp(landed / 0.24) * Math.PI) * 22 : 0;
        const squash = landed > 0 ? Math.exp(-landed * 9) * Math.cos(landed * 24) * 0.2 : 0;
        const roughed = ease(clamp((t - 0.88 - letter * 0.02) / 0.4)), smoothed = ease(clamp((t - 1.72 - letter * 0.045) / 0.44));
        const now = (p: typeof piece) => p.first.map((q, k) => [0, 1].map(a => mix(mix(q[a], p.rough[k][a], roughed), p.final[k][a], smoothed)));

        g.save();
        g.translate(x, y - fall * (y + above + 40) - hop);
        g.rotate(fall * (letter % 2 ? 1.6 : -1.6));
        g.scale(1 + squash, 1 - squash);
        g.translate(-x, -y);
        const outline = now(piece);
        g.beginPath();
        for (const loop of roughed > 0.12 ? [outline, ...holes.map(now)] : [outline]) {
          loop.forEach(([px, py], k) => k ? g.lineTo(px, py) : g.moveTo(px, py));
          g.closePath();
        }
        g.globalAlpha = 1 - draft * 0.72;
        g.fillStyle = blend(COLORS[letter], INK, inked);
        g.fill("evenodd");
        if (draft) {
          g.globalAlpha = draft;
          g.strokeStyle = "#2A82A8";
          g.lineWidth = 2.4;
          g.stroke();
          g.fillStyle = "#fff";
          g.lineWidth = 1.8;
          for (const k of corners) {
            g.fillRect(outline[k][0] - 3.2, outline[k][1] - 3.2, 6.4, 6.4);
            g.strokeRect(outline[k][0] - 3.2, outline[k][1] - 3.2, 6.4, 6.4);
          }
        }
        g.restore();
      }
      show(Array.from(ends, (_, i) => !!real[i]));
    };
  },
};
