import { DEEP_BLUE, INK, LIGHT_BLUE, RED, YELLOW, blend, clamp, ease, mix, overshoot, type TitleMove } from "./CanvasTitle";

const GRAY = [139, 141, 136];
export const COLORS = [LIGHT_BLUE, DEEP_BLUE, RED, YELLOW]; // one per letter

const bell = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());

/** A point on every spot of a honeycomb grid that falls inside a letter */
export function honeycomb(title: string, font: string, base: number, ends: number[]) {
  const wide = ends[ends.length - 1];
  const sample = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  sample.canvas.width = wide;
  sample.canvas.height = 144;
  sample.font = font;
  const top = base - sample.measureText(title).actualBoundingBoxAscent;
  sample.fillText(title, 0, base);
  const pixels = sample.getImageData(0, 0, sample.canvas.width, 144).data;

  const spots: { x: number; y: number; letter: number }[] = [];
  for (let row = 0, y = top; y < base + 3; row++, y += 7.2)
    for (let x = (row % 2) * 3.6; x < wide; x += 7.2)
      if (pixels[(Math.round(y) * sample.canvas.width + Math.round(x)) * 4 + 3] > 140) spots.push({ x, y, letter: ends.findIndex(e => x < e) });
  return { top, spots };
}

/** Data's title, built like a clustering plot: gray points scatter over a chart, sort into one colored cluster per letter,
 *  and each cluster forms its letter */
export const clusterMove: TitleMove = {
  duration: 2.2,
  right: 270,
  plan(title, { font, base, ends, show }) {
    const wide = ends[ends.length - 1];
    const { top, spots } = honeycomb(title, font, base, ends);
    const middle = ends.map((_, i) => {
      const own = spots.filter(s => s.letter === i);
      return [own.reduce((sum, s) => sum + s.x, 0) / own.length, own.reduce((sum, s) => sum + s.y, 0) / own.length];
    });
    const points = spots.map(s => ({
      ...s,
      late: Math.random(),
      from: [mix(6, wide + 250, Math.random()), mix(top - 14, base + 4, Math.random())],
      cluster: [middle[s.letter][0] + bell() * 15 + s.letter * 22, middle[s.letter][1] + bell() * 17],
    }));

    return (g, t) => {
      g.globalAlpha = 0.55 * clamp(t / 0.3) * (1 - clamp((t - 1.35) / 0.35));
      g.strokeStyle = "#181a18";
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(-14, top - 22);
      g.lineTo(-14, base + 16);
      g.lineTo(mix(-14, wide + 260, 1 - (1 - clamp(t / 0.4)) ** 3), base + 16);
      g.stroke();

      const solid = clamp((t - 1.6) / 0.35), gone = clamp((t - 1.95) / 0.2);
      g.globalAlpha = 1 - gone;
      for (const p of points) {
        const sorted = ease(clamp((t - 0.55 - p.late * 0.08) / 0.42)), formed = ease(clamp((t - 1.05 - p.late * 0.16) / 0.42));
        g.fillStyle = solid ? blend(COLORS[p.letter % 4], INK, solid) : blend(GRAY, COLORS[p.letter % 4], clamp((t - 0.4 - p.letter * 0.05) / 0.15));
        g.beginPath();
        g.arc(mix(mix(p.from[0], p.cluster[0], sorted), p.x, formed), mix(mix(p.from[1], p.cluster[1], sorted), p.y, formed),
          mix(mix(4.2, 3.7, sorted), 3.2, solid) * overshoot(clamp((t - p.late * 0.3) / 0.25)) * (1 - 0.35 * gone), 0, 2 * Math.PI);
        g.fill();
      }
      show(ends.map(() => true), ease(clamp((t - 1.6) / 0.32)));
    };
  },
};
