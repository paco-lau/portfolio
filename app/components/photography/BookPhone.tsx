"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import phone from "../../../assets/about/phone.webp";
import { clamp, ease, mix } from "../CanvasTitle";
import CtaButton from "../CtaButton";
import { LAND, LOOSE, PLUGGED, SETTLED, drawCord, ink, settling } from "../phoneCord";

const NUDGE = 4.3; // seconds into hovering: when I stop to hint at clicking, as in LetsTalk
let plugged = false; // since the page loaded

/** "Book a Session", with the telephone from the home page's "Get in Touch" (LetsTalk.tsx) beside me. After my first flash (`lit`, from SelectedWork) it hops up and its cord plugs into the button, which is gray until then.
 *  Hovering the button makes the cord wiggle and the phone ring, which makes me jump, wide-eyed, and lean over to it (`data-me`), glancing at it and back (`data-eyes`), and my bubble change (`data-ringing`: "ring"). After a while without a click the ringing stops, I say to click it ("hint") and the button hops. Placed in BookSession's `data-end`, whose `--tall` is my height */
export default function BookPhone() {
  const button = useRef<HTMLDivElement>(null), bell = useRef<HTMLImageElement>(null), cord = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const slot = button.current!, pill = slot.querySelector<HTMLElement>(".cta-pill")!, pop = slot.firstElementChild as HTMLElement, canvas = cord.current!, set = bell.current!, stage = canvas.offsetParent as HTMLElement, me = stage.querySelector<HTMLElement>("[data-me]")!, eyes = stage.querySelector<HTMLElement>("[data-eyes]")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pen = canvas.getContext("2d")!, navy = ink(pen, [60, 67, 90]), red = ink(pen, [222, 92, 78]);
    let frame = 0, on = false, power = 0, time = 0, rung = 0, last = 0, coils = 0, hop = 0, later = 0, intro = plugged || still ? Infinity : -1; // as in LetsTalk

    // Where it's laid out, whatever is moving it
    const place = (el: HTMLElement) => {
      let x = 0, y = 0;
      for (let e: HTMLElement | null = el; e && e !== canvas.offsetParent; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop; }
      return [x, y];
    };
    const draw = () => {
      const width = canvas.offsetWidth, height = canvas.offsetHeight, size = set.offsetWidth, sharp = Math.min(2, devicePixelRatio), cols = Math.floor(width * sharp), rows = Math.floor(height * sharp);
      if (canvas.width !== cols || canvas.height !== rows) Object.assign(canvas, { width: cols, height: rows });
      pen.setTransform(sharp, 0, 0, sharp, 0, 0);
      pen.clearRect(0, 0, width, height);
      if (intro < LOOSE) return;
      const [x, y] = place(pill), [left, top] = place(set), wide = pill.offsetWidth, high = pill.offsetHeight;
      coils = drawCord(pen, navy, red, { end: [left + size * 0.08, top + set.offsetHeight * 0.92], midX: x + wide / 2, midY: y + high / 2 + hop, wide, high, size, thick: Math.max(7.5, size * 0.02), stacked: innerHeight >= innerWidth, intro, time, power, coils });
    };
    const arrive = () => {
      const over = intro >= SETTLED, since = intro - PLUGGED, lit = clamp(since / 0.12);
      set.style.translate = over ? "" : `0 ${40 * (1 - clamp(intro / LAND)) ** 3}%`;
      pop.style.filter = over ? "" : `grayscale(${1 - lit}) contrast(${mix(0.5, 1, lit)}) brightness(${mix(1.37, 1, lit)})`;
      pop.style.scale = since > 0 && !over ? `${1 + 0.2 * Math.exp(-6 * since) * Math.sin(16 * since) * settling(since)}` : "";
      if (over) { intro = Infinity; coils = 0; plugged = true; heed(); }
    };
    const say = (what: string) => { if (stage.dataset.ringing !== what) stage.dataset.ringing = what; };
    const heed = () => {
      clearTimeout(later);
      if (!on || intro < Infinity) return void delete stage.dataset.ringing; // it can't ring until it's plugged in
      say("ring");
      if (still) later = window.setTimeout(say, NUDGE * 1000, "hint");
    };
    const tick = (now: number) => {
      const passed = Math.min(0.05, (now - last) / 1000), ringing = on && intro === Infinity;
      last = now;
      time += passed;
      power = clamp(power + (ringing ? passed : -passed) * 5);
      rung = power ? rung + passed : 0;
      intro += passed;
      // Ring-ring, then a rest. I jump at the first ring, and a little at the others
      const beat = rung % 3, hint = rung > NUDGE, start = hint ? 0 : power * (rung < 3 ? 0.08 : 0.04) * Math.exp(-5 * beat) * Math.sin(16 * beat), loud = hint ? 0 : power * [0, 0.65].reduce((sum, at) => sum + Math.sin(Math.PI * clamp((beat - at) / 0.5)), 0);
      set.style.rotate = loud ? `${5 * loud * Math.sin(rung * 70)}deg` : "";
      me.style.transform = power ? `rotate(${-4 * power * power * (3 - 2 * power)}deg) scale(${1 - start / 2}, ${1 + start})` : "";
      const glance = hint ? 0 : ease(clamp((beat - 0.35) / 0.15)) - ease(clamp((beat - 1.9) / 0.15)), blink = Math.sin(Math.PI * clamp((beat - 2.35) / 0.16)); // at the phone while it rings, then back at you, with a blink
      eyes.style.transform = `translate(${-2.2 * glance}%, ${4.5 * glance}%) scale(1, ${1 + 0.12 * (hint ? 0 : Math.exp(-6 * beat)) - 0.9 * blink})`;
      if (hint && ringing) say("hint");
      const bounce = hint ? (rung - NUDGE) % 1.6 / 0.6 : 1; // two hops, then a rest
      hop = bounce < 1 ? -9 * power * (1 - bounce) * Math.abs(Math.sin(bounce * 2 * Math.PI)) : 0;
      pop.style.translate = hop ? `0 ${hop}px` : "";
      if (intro < Infinity) arrive();
      draw();
      frame = on || power || intro < Infinity ? requestAnimationFrame(tick) : 0;
    };
    const run = () => { if (!frame && !still) { last = performance.now(); frame = requestAnimationFrame(tick); } };

    const stop = new AbortController(), listen = { signal: stop.signal };
    slot.addEventListener("lit", () => { if (intro < 0) { intro = 0; run(); } }, listen);
    for (const [name, to] of [["mouseenter", true], ["focusin", true], ["mouseleave", false], ["focusout", false]] as const) slot.addEventListener(name, () => { on = to; heed(); if (intro >= 0) run(); }, listen);
    if (intro < 0) arrive();
    const sized = new ResizeObserver(draw);
    [canvas, pill, set].forEach(el => sized.observe(el));
    return () => { clearTimeout(later); stop.abort(); sized.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <>
      <div ref={button} data-button className="relative z-10"><div><CtaButton href="/contact">Book a Session</CtaButton></div></div>
      <canvas ref={cord} aria-hidden="true" className="absolute inset-0 size-full pointer-events-none" />
      {/* The phone is the picture's bottom left corner. A little below the edge, so it can rock without showing its cut-off bottom */}
      <Image ref={bell} src={phone} alt="" sizes="(orientation: landscape) 26vw, 80vw" className="absolute z-10 -bottom-2 h-auto w-[calc(var(--tall)*0.9)] max-w-none origin-[17%_100%] pointer-events-none left-[max(2.25rem,50%-var(--tall)*0.61)] landscape:left-auto landscape:right-[calc(2rem+var(--tall)*0.11)] md:landscape:right-[calc(4rem+var(--tall)*0.11)]" />
    </>
  );
}
