import { hop } from "./CastHops";
import { INK, LIGHT_BLUE, RED, YELLOW, blend, clamp, ease, mix, overshoot, type HoverMove } from "./CanvasTitle";
import { COLORS as CLUSTERS, honeycomb } from "./clusterMove";
import { COLORS as SHAPES, PIECES, spread } from "./shapeMove";

const cheer = (section: Element) => hop(section.querySelector(".cast"));

/** Data: the letters become the dots of a clustering plot, which make way for the cursor */
export const clusterHover: HoverMove = {
  cheer,
  plan({ g, title, font, base, ends, letter }) {
    const { top, spots } = honeycomb(title, font, base, ends), wide = ends[ends.length - 1];
    const dots = spots.map(s => ({ ...s, late: Math.random() * 2 * Math.PI }));
    return s => {
      g.globalAlpha = 0.55 * s.word;
      g.strokeStyle = "#181a18";
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(-14, top - 22);
      g.lineTo(-14, base + 16);
      g.lineTo(mix(-14, wide + 26, ease(s.word)), base + 16);
      g.stroke();
      s.letters.forEach((v, i) => { g.globalAlpha = 1 - clamp(v * 2.2); letter(i); });
      for (const { x, y, letter: i, late } of dots) {
        const v = s.letters[i], dx = x - s.x, dy = y - s.y, far = Math.hypot(dx, dy) || 1;
        const push = 11 * s.near * ease(v) * Math.exp(-far * far / 1500) * Math.min(1, far / 9);
        g.globalAlpha = clamp(v * 3);
        g.fillStyle = blend(INK, CLUSTERS[i % 4], clamp(v * 1.6));
        g.beginPath();
        g.arc(x + dx / far * push + Math.sin(s.t * 2.2 + late) * v, y + dy / far * push + Math.cos(s.t * 1.9 + late * 2) * v, mix(4.3, 3.5, v), 0, 2 * Math.PI);
        g.fill();
      }
    };
  },
};

/** Design: the letters turn back into outlines with corner points. The one under the cursor is selected: it grows and fills in, and the others make room */
export const shapeHover: HoverMove = {
  cheer,
  plan({ g, base, ends, letter }) {
    const wide = ends[ends.length - 1];
    const letters = ends.map((end, i) => {
      const from = ends[i - 1] ?? 0, middle = (from + end) / 2;
      const loops = PIECES.filter(p => p.letter === i).map(({ corners, outline }) => ({
        points: spread(outline).map(([x, y]) => [from + x * 0.144 - middle, y * 0.144]), // from the middle of its foot, which it grows from
        corners: corners.filter((_, n) => corners.length < 9 || n % 2 === 0), // every corner would crowd the small letters
      }));
      const all = loops.flatMap(l => l.points), reach = (axis: number) => [Math.min(...all.map(p => p[axis])), Math.max(...all.map(p => p[axis]))];
      return { i, middle, wide: end - from, loops, box: [...reach(0), ...reach(1)], size: 1, speed: 0 };
    });
    return s => {
      const on = s.over ? ends.findIndex(end => s.x < end) : -1;
      for (const l of letters) { // a springy size
        l.speed += (((l.i === on && s.letters[l.i] > 0.5 ? 1.24 : 1) - l.size) * 420 - l.speed * 22) * s.dt;
        l.size += l.speed * s.dt;
      }

      g.globalAlpha = 0.45 * s.word;
      g.strokeStyle = "#2A82A8";
      g.lineWidth = 1.2;
      g.setLineDash([5, 5]);
      g.beginPath();
      for (const y of [base - 101, base - 71, base, base + 31]) { g.moveTo(-16, y); g.lineTo(mix(-16, wide + 30, ease(s.word)), y); }
      g.stroke();
      g.setLineDash([]);

      g.lineJoin = "round";
      for (const { i, middle, loops, box, size } of [...letters].sort((a, b) => a.size - b.size)) {
        const v = s.letters[i];
        g.globalAlpha = 1;
        if (!v) { letter(i); continue; }
        const drafted = ease(v), chosen = clamp((size - 1) / 0.2), dot = 6.6 * overshoot(v);
        const x = middle + drafted * letters.reduce((sum, l) => sum + Math.sign(i - l.i) * l.wide * (l.size - 1) / 2, 0);
        const own = loops.map(l => ({ ...l, points: l.points.map(([a, b]) => [x + a * size, base + b * size]) }));
        g.beginPath();
        for (const { points } of own) {
          points.forEach(([a, b], k) => k ? g.lineTo(a, b) : g.moveTo(a, b));
          g.closePath();
        }
        g.globalAlpha = mix(1 - 0.55 * drafted, 1, chosen);
        g.fillStyle = blend(INK, SHAPES[i], drafted);
        g.fill("evenodd");
        g.globalAlpha = drafted;
        g.strokeStyle = "#2A82A8";
        g.lineWidth = 2.6;
        g.stroke();
        g.fillStyle = "#fff";
        g.lineWidth = 1.8;
        for (const { points, corners } of own) for (const k of corners) {
          g.fillRect(points[k][0] - dot / 2, points[k][1] - dot / 2, dot, dot);
          g.strokeRect(points[k][0] - dot / 2, points[k][1] - dot / 2, dot, dot);
        }
        if (chosen < 0.05) continue;
        const [left, right, top, bottom] = [x + box[0] * size - 9, x + box[1] * size + 9, base + box[2] * size - 9, base + Math.min(box[3] * size + 9, 45)]; // the g's stops short of the corkboard
        g.globalAlpha = chosen * drafted;
        g.strokeStyle = g.fillStyle = `rgb(${RED})`;
        g.lineWidth = 2;
        g.setLineDash([7, 5]);
        g.strokeRect(left, top, right - left, bottom - top);
        g.setLineDash([]);
        for (const a of [left, right]) for (const b of [top, bottom]) { g.beginPath(); g.arc(a, b, 5, 0, 2 * Math.PI); g.fill(); }
      }
    };
  },
};

const DARK = [69, 72, 70], PHOTOS = [LIGHT_BLUE, RED, YELLOW]; // before a photo develops, and after

/** Photography: my camera flashes and each letter becomes an instant photo. The ones by the cursor lift */
export const photoHover: HoverMove = {
  cheer,
  plan({ g, title, font, base, ends, place, letter }) {
    const camera = place(document.querySelector("[data-camera]")!), scale = g.getTransform().a; // shadows don't scale with the canvas
    const photos = ends.map((end, i) => ({ x: mix(ends[i - 1] ?? 0, end, 0.5), wide: end - (ends[i - 1] ?? 0), tilt: (i % 2 ? 1 : -1) * (0.05 + Math.random() * 0.05) }));
    let flash = 0;
    return s => {
      flash = s.over ? flash + s.dt : s.word ? flash : 0;
      const glow = Math.sin(Math.PI * clamp(flash / 0.3));
      if (glow > 0.01) {
        const light = g.createRadialGradient(camera.x, camera.y, 0, camera.x, camera.y, 170);
        light.addColorStop(0, `rgba(255, 255, 255, ${glow})`);
        light.addColorStop(1, "rgba(255, 255, 255, 0)");
        g.globalAlpha = 1;
        g.fillStyle = light;
        g.fillRect(camera.x - 170, camera.y - 170, 340, 340);
      }
      photos.map((photo, i) => ({ ...photo, i, v: s.letters[i] })).sort((a, b) => a.v - b.v).forEach(({ i, v, x, wide, tilt }) => {
        g.globalAlpha = 1;
        if (!v) return letter(i);
        const w = Math.max(wide, 52) + 12, near = Math.exp(-((s.x - x) ** 2) / 5000) * s.near, up = overshoot(v), size = mix(0.72, 1, up) * (1 + 0.06 * near * v);
        g.save();
        g.translate(x, base - 32 - 9 * near * clamp(up));
        g.rotate(tilt * up);
        g.save();
        g.scale(size, size);
        g.globalAlpha = clamp(v * 4);
        g.shadowColor = "rgba(24, 26, 24, 0.28)";
        g.shadowBlur = 14 * scale;
        g.shadowOffsetY = 5 * scale;
        g.fillStyle = "#fff";
        g.fillRect(-w / 2, -81, w, 162);
        g.shadowColor = "transparent";
        g.fillStyle = blend(DARK, PHOTOS[i % 3], ease(clamp(v * 1.5 - 0.4)));
        g.fillRect(-w / 2 + 6, -75, w - 12, 134);
        if (s.over) {
          g.globalAlpha = Math.sin(Math.PI * clamp(v * 1.5));
          g.fillStyle = "#fff";
          g.fillRect(-w / 2, -81, w, 162);
        }
        g.restore();
        g.font = font;
        g.fillStyle = `rgb(${INK})`;
        g.fillText(title[i], wide / 2 - g.measureText(title[i]).width, 32);
        g.restore();
      });
    };
  },
};
