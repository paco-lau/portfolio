import { clamp, ease, mix, overshoot, type HoverMove } from "../components/CanvasTitle";

/** Where one of my arm's poses is in arms.webp, 7 per row */
export const pose = (i: number) => `${(i % 7) / 0.06}% ${Math.floor(i / 7) * 50}%`;
const WAVE = [20, 0, 4, 8, 11, 8, 4, 0, 20, 0, 4, 8, 11, 8, 4, 0, 20];

const NAVY = "#3a4157", BLUE = "#7EC8E3", RED = "#DE5C4E";
type Points = number[][];

/** "hi!" by hand, stroke by stroke */
const HI: Points[] = [
  [[-11, -10], [-11.4, -5], [-11, 1], [-11.3, 7.5]],
  [[-11, 2], [-9, -1.5], [-6.4, -2.8], [-4.4, -1], [-4, 3], [-4.2, 7.5]],
  [[1.4, -2], [1.7, 3], [1.3, 7.3]],
  [[1.6, -7.6], [1.9, -7.2]],
  [[8.8, -9.8], [8.3, -4], [8.1, 1.6]],
  [[7.8, 6.8], [8.1, 7.1]],
];

/** A box with round corners, clockwise from the end of its top edge, a point every 5 or so */
const box = (x: number, y: number, w: number, h: number, r: number) => {
  const corners: Points = [];
  for (const [cx, cy, from] of [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]])
    for (let a = from; a <= from + 90; a += 15) corners.push([cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)]);
  return [...corners, corners[0]].flatMap((to, i) => {
    const from = corners[i - 1] ?? to, steps = Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / 5) || 1;
    return Array.from({ length: steps }, (_, k) => [mix(from[0], to[0], (k + 1) / steps), mix(from[1], to[1], (k + 1) / steps)]);
  });
};
const trace = (g: CanvasRenderingContext2D, points: Points) => points.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));

/** A wobbly line that's thicker in places, like a marker's */
const marker = (g: CanvasRenderingContext2D, points: Points, width: number, seed: number) => {
  const drift = (k: number) => Math.sin(k * 0.31 + seed) * 0.6 + Math.sin(k * 0.13 + seed * 3) * 0.4;
  const at = ([x, y]: number[], k: number) => [x + drift(k) * width * 0.25, y + drift(k + 50) * width * 0.25] as const;
  g.strokeStyle = NAVY;
  g.lineCap = "round";
  for (let k = 1; k < points.length; k++) {
    g.lineWidth = width * (1 + 0.16 * drift(k * 0.8 + 90));
    g.beginPath();
    g.moveTo(...at(points[k - 1], k - 1));
    g.lineTo(...at(points[k], k));
    g.stroke();
  }
};

/** Contact: a marker draws an airmail envelope around the word, then a stamp and a postmark land on it. I wave */
export const envelopeHover: HoverMove = {
  cheer(section) {
    const arm = section.querySelector("[data-part=arm]")!;
    if (!arm.getAnimations().length) arm.animate(WAVE.map(i => ({ backgroundPosition: pose(i), easing: "step-end" })), 1000);
  },
  plan({ g, ends, letter }) {
    const scale = g.getTransform().a, w = ends[ends.length - 1] + 210, h = 182, edge = box(-w / 2, -h / 2, w, h, 16);
    // Each part is drawn once, around its middle, so it can fade as one piece
    const part = (w: number, h: number, paint: (g: CanvasRenderingContext2D) => void) => {
      const c = document.createElement("canvas"), p = c.getContext("2d")!;
      c.width = Math.ceil(w * scale);
      c.height = Math.ceil(h * scale);
      p.setTransform(scale, 0, 0, scale, c.width / 2, c.height / 2);
      paint(p);
      return (x: number, y: number, size = 1) => g.drawImage(c, x - c.width / scale / 2 * size, y - c.height / scale / 2 * size, c.width / scale * size, c.height / scale * size);
    };

    const paper = part(w + 12, h + 12, p => {
      p.beginPath();
      trace(p, edge);
      p.fillStyle = "#fffdf8";
      p.fill();
      p.rect(13 - w / 2, 13 - h / 2, w - 26, h - 26);
      p.clip("evenodd"); // the stripes only go around the edge
      for (let x = -w / 2 - h, k = 0; x < w / 2; x += 30, k++) {
        p.fillStyle = k % 2 ? BLUE : RED;
        p.beginPath();
        trace(p, [[x, h / 2], [x + 15, h / 2], [x + 15 + h * 0.6, -h / 2], [x + h * 0.6, -h / 2]]);
        p.fill();
      }
    });
    const border = part(w + 12, h + 12, p => marker(p, edge, 5, 2));
    const stamp = part(76, 86, p => {
      const sides = box(-28, -33, 56, 66, 4);
      p.rotate(0.07);
      trace(p, sides);
      p.fillStyle = BLUE;
      p.fill();
      marker(p, sides, 4, 3);
      p.translate(0, 2);
      p.scale(1.45, 1.45);
      p.beginPath();
      p.moveTo(0, 9);
      p.bezierCurveTo(-16, -2, -9, -13, 0, -5);
      p.bezierCurveTo(9, -13, 16, -2, 0, 9);
      p.fillStyle = RED;
      p.fill();
      p.lineWidth = 2.6;
      p.lineJoin = "round";
      p.stroke();
    });
    const postmark = part(260, 110, p => {
      p.rotate(-0.16);
      for (const r of [28, 18.5]) marker(p, Array.from({ length: 38 }, (_, k) => [r * Math.cos(k / 6), r * Math.sin(k / 6)]), 3.2, r);
      for (const y of [-19, -6, 7, 20]) marker(p, Array.from({ length: 20 }, (_, k) => [32 + k * 4.2, y + Math.sin(k * 0.95) * 3.6]), 3.2, y);
      HI.forEach((stroke, i) => marker(p, stroke, 3, i * 4));
    });

    let time = 0; // since it was hovered; stops when it's left, so everything fades just as it is
    let ink = 0; // the border: there at once to be drawn, and gone before the paper
    return s => {
      time = s.over ? time + s.dt : s.word ? time : 0;
      ink = clamp(ink + (s.over ? s.dt / 0.12 : -s.dt / 0.3));
      const out = ease(s.word), land = (at: number) => clamp((time - at) / 0.2);
      g.save();
      g.translate(w / 2 - 34, 79);
      g.rotate(-0.018 * out);
      g.globalAlpha = out;
      paper(0, 0);

      const drawn = Math.ceil(edge.length * ease(clamp(time / 0.5)));
      g.save();
      g.beginPath();
      trace(g, [[0, 0], ...edge.slice(0, drawn).map(([x, y]) => [x * 1.2, y * 1.2])]);
      g.clip();
      g.globalAlpha = ink;
      border(0, 0);
      g.restore();

      const stamped = land(0.5), marked = land(0.8);
      g.globalAlpha = out * clamp(stamped * 2);
      stamp(w / 2 - 68, 56 - h / 2, mix(1.6, 1, overshoot(stamped)));
      g.globalAlpha = 0.9 * out * clamp(marked * 2);
      postmark(w / 2 - 138, h / 2 - 62, mix(1.6, 1, overshoot(marked)));

      g.globalAlpha = 1;
      g.translate(34 - w / 2, -79);
      ends.forEach((_, i) => letter(i));
      g.restore();
    };
  },
};
