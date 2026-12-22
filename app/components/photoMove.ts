import { DEEP_BLUE, INK, LIGHT_BLUE, RED, YELLOW, blend, clamp, ease, mix, type TitleMove } from "./CanvasTitle";

const DARK = [69, 72, 70]; // an instant photo before it develops
const COLORS = [LIGHT_BLUE, RED, YELLOW, DEEP_BLUE]; // the photos take turns
const FLASH = 0.75; // seconds; I've just hopped up by then

/** Photography's title: my camera flashes and an instant photo of each letter flies out of it. They land crooked, develop, straighten
 *  and fade away, leaving the letters. The camera is in the middle of the page's [data-camera] */
export const photoMove: TitleMove = {
  duration: 3.05,
  right: 420,
  plan(title, { font, base, ends, place, show }) {
    const camera = place(document.querySelector("[data-camera]")!);
    const photos = [...title].map((letter, i) => {
      const from = i ? ends[i - 1] : 0, wide = ends[i] - from;
      return { letter, wide, x: from + wide / 2, tilt: (Math.random() - 0.5) * 0.3, spin: (Math.random() - 0.5) * 5, off: (Math.random() - 0.5) * 12 };
    });

    return (g, t) => {
      const flash = clamp(1 - Math.abs(t - FLASH) / 0.12);
      if (flash) {
        const glow = g.createRadialGradient(camera.x, camera.y, 0, camera.x, camera.y, 150);
        glow.addColorStop(0, `rgba(255, 255, 255, ${flash})`);
        glow.addColorStop(1, "rgba(255, 255, 255, 0)");
        g.fillStyle = glow;
        g.fillRect(camera.x - 150, camera.y - 150, 300, 300);
      }

      const scale = g.getTransform().a; // shadows don't scale with the canvas
      g.font = font;
      g.textAlign = "center";
      const real: boolean[] = [];
      photos.forEach(({ letter, wide, x, tilt, spin, off }, i) => {
        const since = t - FLASH - 0.05 - i * 0.045;
        if (since <= 0) return;
        const flown = 1 - (1 - clamp(since / 0.5)) ** 3, developed = clamp((since - 0.55) / 0.55), gone = ease(clamp((t - FLASH - 1.65 - i * 0.025) / 0.35));
        const w = Math.max(wide, 52) + 12;

        g.save();
        g.translate(mix(camera.x, x, flown), mix(camera.y, base - 32 + off * (1 - gone), flown) - Math.sin(flown * Math.PI) * 46);
        g.rotate(mix(spin, tilt, flown) * (1 - gone));
        g.scale(mix(0.35, 1, flown), mix(0.35, 1, flown));

        g.globalAlpha = 1 - gone;
        g.shadowColor = "rgba(24, 26, 24, 0.28)";
        g.shadowBlur = 14 * scale;
        g.shadowOffsetY = 5 * scale;
        g.fillStyle = "#fff";
        g.fillRect(-w / 2, -81, w, 162);
        g.shadowColor = "transparent";
        g.fillStyle = blend(DARK, COLORS[i % 4], ease(clamp(developed * 1.2)));
        g.fillRect(-w / 2 + 6, -75, w - 12, 134);

        real[i] = gone > 0.97;
        g.globalAlpha = real[i] ? 0 : clamp((developed - 0.3) / 0.6);
        g.fillStyle = blend(DARK, INK, developed);
        g.fillText(letter, (wide - g.measureText(letter).width) / 2, 32); // from its right edge, so letters that tuck together land exactly on the real title
        g.restore();
      });
      show(real);
    };
  },
};
