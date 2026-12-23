// Paper bits and a streamer, drawn like the party popper in the cursor's birthday label
const BITS = ["M5 4.500 14.600 3 16 14.700 6.200 16.400Z", "M10 3.500C14 3.300 16.600 6.300 16.400 10.200 16.200 14 13.200 16.600 9.600 16.400 6 16.200 3.400 13.200 3.600 9.700 3.800 6.200 6.400 3.700 10 3.500Z", "M7.200 1.500 12.300 2 12.800 18.200 7.800 18.600Z"];
const STREAMER = "M10 1.500C15 5 5 8 10 11.500 14.500 14.500 6.500 16.500 10 19";
const COLORS = ["#DE5C4E", "#F2BE45", "#fffdf8", "#7EC8E3"];

const between = (a: number, b: number) => a + Math.random() * (b - a);

/** A handful of confetti pops up out of `el`, then flutters down over the page and fades. Every call adds another */
export default function confetti(el: Element) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = el.getBoundingClientRect();

  for (let i = 0; i < 25; i++) {
    const bit = document.createElement("div"), size = between(13, 20), color = COLORS[i % 4];
    bit.ariaHidden = "true";
    bit.style.cssText = `position:fixed;z-index:9990;pointer-events:none;width:${size}px;left:${box.left + box.width / 2 - size / 2}px;top:${box.top + box.height / 2 - size / 2}px`;
    bit.innerHTML = `<svg viewBox="0 0 20 20" overflow="visible" fill="none" stroke="#3a4157" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:block">${
      i % 5 ? `<path d="${BITS[i % 3]}" fill="${color}"/>` : `<path d="${STREAMER}" stroke-width="6"/><path d="${STREAMER}" stroke="${color}" stroke-width="2.6"/>`}</svg>`;
    document.body.append(bit);

    // Thrown hard, slowed by the air to a steady fall, swaying and turning over on the way
    const out = between(-420, 420), up = between(500, 1100), fall = between(220, 300), sway = between(4, 12), spin = between(-500, 500), flip = between(4, 9), life = between(1.3, 1.8);
    bit.animate(Array.from({ length: 31 }, (_, n) => {
      const t = n / 30 * life, thrown = (1 - Math.exp(-3 * t)) / 3;
      return {
        transform: `translate(${out * thrown + sway * Math.sin(5 * t)}px, ${fall * t - (up + fall) * thrown}px) rotate(${spin * t}deg) scaleY(${Math.cos(flip * t)})`,
        opacity: Math.min(1, (30 - n) / 9),
      };
    }), life * 1000).onfinish = () => bit.remove();
  }
}
