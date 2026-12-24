import bay from "../../assets/about/skyline-bay-area.webp";
import hongKong from "../../assets/about/skyline-hong-kong.webp";
import paperPlane from "../../assets/about/paper-plane.webp";
import { INK, LIGHT_BLUE, clamp, ease, mix, overshoot, type TitleMove } from "./CanvasTitle";

const LETTERS = "Hi, I'm ".length; // these stand up where Hong Kong was, the name where the Bay was
const WIDE = 618, TALL = 160; // both cities side by side; the flight and the cities below are measured in this space, up from the line
const FLIGHT = [[109, -145], [166, -137], [234, -99], [300, -57], [356, -79], [350, -131], [296, -145], [256, -107], [288, -53], [366, -51], [444, -117], [510, -137], [561, -117]];

/** The flight as a smooth line through its points, with how far along each step is */
function fly(points: number[][]) {
  const path: { x: number; y: number; far: number }[] = [];
  for (let i = 0; i < points.length - 1; i++) for (let s = 0; s < 40; s++) {
    const t = s / 40, [a, b, c, d] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]];
    const [x, y] = [0, 1].map(k => (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t ** 2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3) / 2);
    const last = path.at(-1);
    path.push({ x, y, far: last ? last.far + Math.hypot(x - last.x, y - last.y) : 0 });
  }
  return path;
}

/** About's title: a paper plane flies from Hong Kong to the Bay and lands as the full stop. The cities stand on the line under the
 *  title ([data-title-line]), and each sinks back behind it as its half of the title rises */
export const flightMove: TitleMove = {
  duration: 3.3,
  right: 420,
  art: [hongKong.src, bay.src, paperPlane.src],
  plan(title, { font, base, ends, above, place, art: [hk, sf, plane], show }) {
    const [barEl, navEl] = ["[data-title-line]", "header > div"].map(at => document.querySelector<HTMLElement>(at)!), bar = place(barEl);
    const nav = navEl.offsetHeight * bar.w / barEl.offsetWidth; // not from `place`: it's still swinging on its strings, and measures taller tilted
    const line = bar.y - bar.h / 2;
    const k = Math.min(bar.w / WIDE, (line + above - nav * 1.25) / TALL); // as big as fits along the line and under the navbar
    const bayX = Math.max(313 * k, ends[LETTERS - 1]);
    const path = fly(FLIGHT), length = path.at(-1)!.far;
    const stop = (ends.at(-2)! + ends.at(-1)!) / 2;

    return (g, t) => {
      const real: boolean[] = [];
      g.imageSmoothingQuality = "high";
      g.lineCap = "round";
      g.font = font;
      g.textAlign = "center";

      g.save();
      g.beginPath();
      g.rect(-40, -above, 9999, above + line); // everything comes up from behind the line
      g.clip();
      const city = (img: HTMLImageElement, x: number, wide: number, up: number) => {
        const tall = wide * img.height / img.width;
        if (up > 0) g.drawImage(img, x, line + 5 * k - tall + (1 - up) * (tall + 10 * k), wide, tall);
      };
      city(hk, -4 * k, 305 * k, overshoot(clamp(t / 0.38)) * (1 - ease(clamp((t - 1.15) / 0.35))));
      city(sf, bayX, 306 * k, overshoot(clamp((t - 0.75) / 0.38)) * (1 - ease(clamp((t - 2.35) / 0.35))));
      [...title].slice(0, -1).forEach((letter, i) => {
        const up = clamp((t - (i < LETTERS ? 1.38 + i * 0.035 : 2.58 + (i - LETTERS) * 0.045)) / 0.26);
        g.fillStyle = `rgb(${i < LETTERS ? INK : LIGHT_BLUE})`;
        // placed from its right edge, so letters that tuck together (Pa) land exactly on the real title
        real[i] = up > 0.78; // about a pixel to go
        if (up && !real[i]) g.fillText(letter, ends[i] - g.measureText(letter).width / 2, base + (1 - up) ** 3 * 160);
      });
      g.restore();

      const flown = clamp((t - 0.65) / 1.55), far = mix(flown, flown ** 2 * (3 - 2 * flown), 0.45) * length;
      const at = Math.max(3, path.findIndex(p => p.far >= far)), here = path[at], before = path[at - 3];
      if (flown) {
        g.save();
        g.translate(0, line);
        g.scale(k, k);
        g.globalAlpha = 0.75 * (1 - clamp((t - 2.3) / 0.4));
        g.strokeStyle = "#3d4358";
        g.lineWidth = 3.2;
        g.setLineDash([8, 10]);
        g.beginPath();
        path.slice(Math.max(0, at - 170), Math.max(0, at - 11)).forEach(p => g.lineTo(p.x, p.y));
        g.stroke();
        g.restore();
      }

      const land = ease(clamp((t - 2.3) / 0.35));
      if (t > 0.4 && land < 1) {
        const angle = flown ? Math.atan2(here.y - before.y, here.x - before.x) : -0.6;
        const size = overshoot(clamp((t - 0.4) / 0.25)) * mix(k, 0.15, land);
        g.save();
        g.translate(mix(here.x * k, stop, land), mix(line + here.y * k, base - 10, land) - Math.sin(land * Math.PI) * 14);
        g.rotate(angle);
        g.scale(size, Math.cos(angle) < 0 ? -size : size); // never upside down
        g.drawImage(plane, -30, -23, 60, 45);
        g.restore();
      }
      const size = clamp((land - 0.6) * 2.5);
      real.push(size > 0.95);
      if (size && size <= 0.95) {
        g.save();
        g.translate(stop, base - 10);
        g.scale(size, size);
        g.fillStyle = `rgb(${INK})`;
        g.fillText(title.at(-1)!, 0, 10);
        g.restore();
      }
      show(real);
    };
  },
};
