"use client";

import { useEffect, useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import gradSaba2 from "../../../assets/photography/graduate/grad-saba-2.jpg";
import urbanZhangjiajie from "../../../assets/photography/urban-landscape/urbanland-zhangjiajie.jpg";
import portKylie from "../../../assets/photography/portrait/port-kylie.jpg";
import gradEthanball from "../../../assets/photography/graduate/grad-icb-ethanball.jpg";
import urbanTahoe from "../../../assets/photography/urban-landscape/urbanland-tahoe.jpg";
import gradChampine from "../../../assets/photography/graduate/grad-icb-champine.jpg";

// [photo, its shape, its description]. The rows wrap themselves: beside the heading then three on wide screens, pairs on upright ones
const photos: [StaticImageData, keyof typeof shapes, string][] = [
  [gradSaba2, "landscape", "Graduate looking down at the gold honor cords in their hands, in front of a tall window"],
  [urbanZhangjiajie, "portrait", "Tree-topped sandstone pillars in the mist at Zhangjiajie, China"],
  [gradEthanball, "portrait", "Graduate resting their head on a large stone sphere"],
  [gradChampine, "wide", "Row of graduates spraying champagne on the lawn below the Campanile"],
  [portKylie, "landscape", "Person in black boots sitting on a sunny lawn, looking toward a building with tall columns"],
  [urbanTahoe, "portrait", "River rushing over rocks through a sunlit pine forest near Lake Tahoe"],
];
// The least width each shape takes, which decides where rows break, and its share of what's left over
const shapes = {
  portrait: "basis-[27%] landscape:basis-[11%] grow-1",
  landscape: "basis-[55%] landscape:basis-[22%] grow-2",
  wide: "basis-[60%] landscape:basis-[36%] grow-2",
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const seg = (v: number, from: number, to: number) => clamp((v - from) / (to - from));
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const soft = (p: number) => (1 - Math.cos(Math.PI * p)) / 2;

const screen = "h-svh min-h-[37rem] pt-24 md:pt-26 pb-4 md:pb-6 px-4 sm:px-8 md:px-16 flex flex-wrap content-start gap-3 landscape:gap-6";
const heading = "photo-heading basis-full h-16 landscape:basis-auto landscape:h-auto landscape:pr-4";
const DEAL = 2100; // how long the scroll from the first screen to the favourites takes, or back, in ms
const START = 0.25; // how much of the first screen they scroll themselves before that
const GATHER = 1800, BACK = 1000; // how long the gathering takes, and undoing it, in ms
const FLASH = 2400, UNFLASH = 1300; // and the same for my flash
const DONE = 0.9; // the gathering runs from 0 to this

const words = <>A few <br className="hidden landscape:block" />favourites.</>;

/** The first screen (`children`), then the favourites, which fill the screen below the navbar, then the before and after (`next`), then me (`last`).
 *  Once they've scrolled a bit of the first, the page scrolls the rest of the way to the second by itself, and the photos are dealt from behind the first screen's photos (`data-pile`: one beside the names, or one in each row on
 *  touch screens) to their places. Scrolling on past them, the page is held still while the rest plays: they're gathered into a pile again, and the before and after
 *  comes up on top and slowly grows to its place as the page darkens. On the next scroll I hop up, and my flash brightens it again. Scrolling back up undoes each.
 *  It's all in layers that stay put meanwhile, so nothing shakes against the scroll. */
export default function SelectedWork({ children, next, last: me }: Record<"children" | "next" | "last", React.ReactNode>) {
  const box = useRef<HTMLDivElement>(null), layer = useRef<HTMLDivElement>(null), wait = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...layer.current!.querySelectorAll<HTMLElement>("[data-photo]")];
    const page = box.current!.parentElement!, title = box.current!.querySelector<HTMLElement>("[data-title]")!;
    const shot = box.current!.querySelector<HTMLElement>("[data-shot]")!, lines = box.current!.querySelectorAll<HTMLElement>("[data-words]");
    const [paco, burst, flash, lit, button, say, end] = ["paco", "burst", "flash", "lit", "button", "say", "end"].map(name => box.current!.querySelector<HTMLElement>(`[data-${name}]`)!);
    let first = 1, room = 1, tall = 1, spare = 0, extra = 0; // heights: the first screen, the scrolling between one step and the next while all is still, one screen, what I leave free of it for the footer, and how much of that is showing as my flash is undone
    let step = 0, g = 0, f = 0; // on the favourites, the before and after or me, and how far the gathering and the flash are
    let lamp = false, held = false, spot = 0, was = scrollY, frame = 0, last = 0, speed = 0, at = 0, byHand = -Infinity; // whether and where the page is held, where it was, how fast it was scrolling (px/ms) and when that was, and when they last scrolled themselves. lamp: whether my flash is over
    let pile = { x: 0, y: 0, w: 0, h: 0 }; // where they're gathered: the middle of the before and after, half its size
    let spots: { x: number; y: number; w: number; h: number; to: { x: number; y: number; w: number; h: number } }[] = []; // middles and sizes

    const deal = () => {
      const p = clamp(scrollY / first), t = seg(p, START, 1), back = seg(p, 0.955, 1), far = Math.min(g, back), snap = Math.min(f, back); // it's undone in time if they're whisked back to the top
      cards.forEach((card, i) => {
        const { to } = spots[i], { x, y, w, h } = far ? pile : { ...spots[i], y: spots[i].y - scrollY }, side = i % 2 ? 1 : -1;
        const q = far ? 1 - soft(seg(far, i * 0.015, 0.48 + i * 0.015)) : soft(seg(t, i * 0.03, 0.79 + i * 0.03)), lift = far ? 0 : Math.sin(Math.PI * q);
        const wide = mix(w, to.w, q), high = mix(h, to.h, q), size = Math.max(wide / to.w, high / to.h);
        const turn = side * ((1 + i * 0.25) * lift + (far ? (0.5 + i * 0.25) * (1 - q) : 0)); // the second pile is only just uneven
        card.style.opacity = `${far > 0.74 ? 0 : Math.max(0.01, seg(t, 0, 0.04))}`; // never quite 0, or Safari only prepares the photos, and stutters, as they first show
        card.style.transform = q === 1 ? "none" : `translate(${mix(x - to.x, 0, q)}px, ${mix(y - to.y, 0, q) - 12 * lift}px) rotate(${turn}deg) scale(${size})`;
        card.style.clipPath = q === 1 ? "none" : `inset(${(to.h - high / size) / 2}px ${(to.w - wide / size) / 2}px)`;
      });

      title.style.opacity = `${1 - seg(far, 0, 0.22)}`;
      const said = (1 - (1 - seg(far, 0.74, DONE)) ** 3) * (1 - seg(snap, 0, 0.18));
      const up = soft(seg(far, 0.44, 0.64));
      shot.style.clipPath = up === 1 ? "none" : `inset(${100 - 100 * up}% 0 0)`;
      shot.style.transform = `scale(${mix(0.52, 1, soft(seg(far, 0.56, DONE)))})`;
      shot.style.setProperty("--split", `${mix(108, 50, soft(seg(far, 0.66, DONE))) - 58 * soft(seg(snap, 0, 0.25))}%`); // from past the edge, where the handle is out of sight
      lines.forEach(line => { line.style.opacity = `${said}`; line.style.transform = `translateY(${24 * (1 - said)}px)`; });

      // The flash hides the change to me and my cream page. Undoing it, one fades into the other instead
      const flashing = step > 1, light = flashing ? +(snap >= 0.6) : soft(seg(snap, 0.3, 0.8)), pop = seg(snap, 0.3, 0.52) - 1;
      const hop = flashing ? 1 + 2 * pop ** 3 + pop ** 2 : soft(seg(snap, 0.1, 0.5)), pressed = flashing ? Math.sin(Math.PI * seg(snap, 0.62, 0.76)) : 0;
      shot.style.opacity = `${1 - light}`;
      shot.style.filter = snap ? `brightness(${1 - 0.75 * soft(seg(snap, 0.1, 0.45))})` : "none";
      shot.style.pointerEvents = snap || far < DONE ? "none" : "";
      paco.style.visibility = snap ? "visible" : "hidden";
      paco.style.transform = `translateY(${110 * (1 - hop)}%) scale(${1 + 0.02 * pressed}, ${1 - 0.03 * pressed})`;
      burst.style.opacity = `${flashing && !light ? seg(snap, 0.54, 0.6) : 0}`;
      burst.style.scale = `${mix(0.05, 1, seg(snap, 0.54, 0.6))}`;
      flash.style.opacity = `${flashing ? (light ? (1 - seg(snap, 0.6, 0.9)) ** 2 : seg(snap, 0.565, 0.6)) : 0}`;
      lit.style.opacity = `${light}`;
      lit.style.pointerEvents = paco.style.pointerEvents = light === 1 ? "auto" : "none";
      const shown = flashing ? 1 - (1 - seg(snap, 0.78, 1)) ** 3 : 1;
      button.style.opacity = `${shown}`;
      button.style.transform = `translateY(${24 * (1 - shown)}px)`;
      if (snap === 1 && !lamp) button.dispatchEvent(new Event("lit")); // my phone plugs itself in (BookPhone.tsx)
      lamp = snap === 1;
      say.style.opacity = `${shown * light}`;
      say.style.scale = `${mix(0.7, 1, shown)}`;

      const dark = soft(seg(far, 0.05, 0.65)) * (1 - light);
      page.style.backgroundColor = document.body.style.backgroundColor = `rgb(${mix(245, 24, dark)}, ${mix(240, 26, dark)}, ${mix(232, 24, dark)})`;
      page.style.color = dark > 0.5 ? "#F5F0E8" : "#181a18";
    };
    const hold = () => { held = true; document.documentElement.setAttribute("data-held", ""); };
    const stay = (to = spot) => { was = spot = Math.round(to); scrollTo({ top: spot, behavior: "instant" }); }; // whole pixels, so edges stay sharp
    const release = () => { frame = 0; held = false; document.documentElement.removeAttribute("data-held"); };
    const play = (now: number) => {
      const time = Math.min(now - last, 50), toG = step ? DONE : 0, toF = step > 1 ? 1 : 0;
      last = now;
      if (f > toF) {
        f = Math.max(0, f - time / UNFLASH);
        if (held) stay(f ? first + room * 2 + extra * soft(seg(f, 0.3, 1)) : first + room); // back down over the footer
      }
      else if (g !== toG) g = Math.min(DONE, Math.max(0, g + (toG ? time / GATHER : -time / BACK) * DONE));
      else {
        f = Math.min(toF, f + time / FLASH);
        if (held) stay(first + room * 2 + spare * soft(seg(f, 0, 0.42))); // up to the footer as the lights go down, so nothing moves once I flash
      }
      deal();
      if (g === toG && f === toF) release();
      else frame = requestAnimationFrame(play);
    };
    const glide = (to: number) => {
      const from = scrollY, far = to - from, start = performance.now() - 16; // moving from the very next frame
      // Carries on at the speed they were scrolling, then slows to a stop, and never starts from a standstill
      const time = DEAL * Math.abs(far) / (first * (1 - START));
      const push = Math.min(5, Math.max(0.8, speed * time / far));
      const move = (now: number) => {
        const q = clamp((now - start) / time), done = push > 3 ? 1 - (1 - q) ** push : push * q * (1 - q) ** 2 + q * q * (3 - 2 * q);
        const there = Math.abs(far) * (1 - done) < 1; // the last of slowing down can't be seen, so they needn't wait for it
        stay(there ? to : from + far * done);
        deal();
        if (there) release();
        else frame = requestAnimationFrame(move);
      };
      cancelAnimationFrame(frame);
      step = g = f = 0; // in case it was still being undone
      hold();
      frame = requestAnimationFrame(move);
    };
    const scrolled = () => {
      if (held) { if (Math.abs(scrollY - spot) > 1) stay(); return; } // leftover momentum
      const down = scrollY > was, part = scrollY / first, theirs = performance.now() - byHand < 1500; // not on the way back to the top
      const now = performance.now(), gap = now - at;
      speed = gap > 100 ? 0 : mix(speed, (scrollY - was) / Math.max(gap, 16), 0.5);
      at = now;
      was = scrollY;
      if (theirs && part > START && part < (down ? 1 : 1 - START)) return glide(down ? first : 0);
      const y = scrollY - first;
      const near = theirs && y > -tall / 2 && y < room * 2 + spare + tall / 2, from = step; // not if they're far past
      const by = () => down ? +(step < 2 && y > step * room + 10) : -(step > 0 && y < (step - 0.6) * room + (step > 1 ? spare : 0)); // on at once, back after a bit more
      for (let turn = by(); turn; turn = near ? 0 : by()) step += turn; // one at a time when they're scrolling
      if (step !== from) {
        if (near) {
          hold();
          extra = from > step ? Math.max(0, y - room * 2) : 0;
          stay(extra ? scrollY : first + step * room); // it's all pinned in between, so this jump can't be seen
        }
        if (!frame) { last = performance.now(); frame = requestAnimationFrame(play); }
      }
      deal();
    };
    const measure = () => {
      const top = box.current!.getBoundingClientRect();
      const piles = [...box.current!.querySelectorAll<HTMLElement>("[data-pile]")].filter(e => e.offsetWidth).map(e => e.getBoundingClientRect());
      first = (title.parentElement!.previousElementSibling as HTMLElement).offsetHeight;
      room = wait.current!.offsetHeight / 2;
      tall = layer.current!.offsetHeight;
      spare = end.offsetTop;
      pile = { x: shot.offsetLeft + shot.offsetWidth / 2, y: shot.offsetTop + shot.offsetHeight / 2, w: shot.offsetWidth * 0.52, h: shot.offsetHeight * 0.52 };
      spots = cards.map((card, i) => {
        const { offsetLeft: l, offsetTop: t, offsetWidth: w, offsetHeight: h } = card, pile = piles[i % piles.length];
        return { x: pile.x + pile.width / 2 - top.x, y: pile.y + pile.height / 2 - top.y, w: pile.width, h: pile.height, to: { x: l + w / 2, y: t + h / 2, w, h } };
      });
      deal();
    };
    const sized = new ResizeObserver(measure);
    sized.observe(box.current!);
    const stop = new AbortController(), listen = { passive: true, signal: stop.signal }, hand = () => { byHand = performance.now(); };
    addEventListener("scroll", scrolled, listen);
    addEventListener("wheel", hand, listen);
    addEventListener("touchmove", hand, listen);
    addEventListener("keydown", e => { if (/^( |Arrow|Page)/.test(e.key)) hand(); }, listen);
    lit.addEventListener("focusin", () => { byHand = -Infinity; if (step < 2) scrollTo({ top: first + room * 2 + spare, behavior: "instant" }); }, listen); // tabbing to the button brings me up
    addEventListener("click", () => { byHand = -Infinity; }, listen);
    return () => { sized.disconnect(); stop.abort(); cancelAnimationFrame(frame); release(); document.body.style.backgroundColor = ""; };
  }, []);

  return (
    <div ref={box} className="relative">
      <div className="motion-reduce:relative">
        {children}
        <section className={`${screen} sticky top-0`}>
          <h2 data-title className={heading}>{words}</h2>
        </section>
        <div ref={wait} className="h-[round(16svh,2px)] motion-reduce:hidden" /> {/* in whole pixels, or a cream line can show where the page ends and the footer begins. Half for the gathering, half for the flash. Scrolling down at all sets one off; scrolling back up through 60% of its half undoes it */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          <div ref={layer} className={`${screen} sticky top-0 motion-reduce:absolute motion-reduce:inset-x-0 motion-reduce:top-auto motion-reduce:bottom-0`}>
            <div aria-hidden="true" className={`${heading} invisible`}>{words}</div>
            {photos.map(([image, shape, alt], i) => (
              <div
                key={image.src}
                data-photo
                className={`${shapes[shape]} relative overflow-hidden opacity-0 motion-reduce:opacity-100 will-change-transform h-[calc((100%-6.25rem)/3)] landscape:h-[calc((100%-1.5rem)/2)]`}
                style={{ zIndex: shape === "portrait" ? 9 - i : 6 - i }} // an upright photo on top, like the one it comes out from behind
              >
                <Image src={image} alt={alt} fill loading="eager" sizes="(min-width: 768px) 50vw, 70vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute inset-0 z-20 pointer-events-none motion-reduce:static motion-reduce:bg-[#181a18] motion-reduce:text-[#F5F0E8]">
        <div className="sticky top-0 motion-reduce:static">{next}</div>
      </div>
      <div className="absolute inset-0 z-30 pointer-events-none motion-reduce:static motion-reduce:pointer-events-auto">
        <div className="sticky top-0 motion-reduce:static">{me}</div>
      </div>
    </div>
  );
}
