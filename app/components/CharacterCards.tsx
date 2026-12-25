"use client";

import { useEffect, useRef } from "react";

const TURN = 0.75, BACK = 0.66; // when the characters turn over, and turn back, in screens scrolled
const STOP = 800; // how long the page stops at the wins once the ball has played, in ms

/** The hero lifts off the recent wins, and the characters it leaves behind all flip over into the projects they stand for. The layout is in globals.css (`.flips`);
 *  where the cards stack, there's no `room` and the wins slide over the hero instead. `data-up`: the cards have swung into view, so I pop up and the tennis ball is served. `data-done`: they've landed.
 *  The first time, the page then stays put until the ball has bounced away. After that it stops for a moment each time, so my wins aren't scrolled past. */
export default function CharacterCards({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null), room = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current!, hero = box.querySelector("section")!, wins = box.querySelector("#projects")!;
    const front = box.querySelector(".hero-cell")!, back = box.querySelector(".card-flip")!;

    let timer = 0;
    const release = () => { clearTimeout(timer); document.documentElement.removeAttribute("data-held"); };
    const hold = () => {
      document.documentElement.setAttribute("data-held", "");
      timer = window.setTimeout(release, box.querySelector('[data-rally="ball"]') ? 5000 : STOP); // the ball lets go sooner, unless it never comes
      scrollTo({ top: room.current!.offsetHeight, behavior: "smooth" }); // the hero finishes lifting off
    };

    const update = () => {
      if (!room.current) return; // leaving the page: this can still be called once more after it's gone
      const y = Math.max(0, -box.getBoundingClientRect().top), was = box.hasAttribute("data-turned");
      const turned = back.getAnimations().length ? was : y > (was ? BACK : TURN) * innerHeight; // a turn always finishes first: reversed halfway, it would show the wrong sides
      if (room.current.offsetHeight) box.style.setProperty("--lift", `${-Math.min(y, innerHeight * 1.2)}px`); // not where the cards stack: it restyles everything in here, which made phones stutter
      // Not when it's jumped far past (the End key, coming back to the page)
      if (turned && !was && room.current!.offsetHeight && y < innerHeight * 1.6) hold();
      box.toggleAttribute("data-turned", turned);
      const done = !room.current!.offsetHeight || (turned && !back.getAnimations().length);
      box.toggleAttribute("data-done", done);
      const up = done || (turned && !back.getAnimations().some(a => (a as CSSTransition).transitionProperty === "opacity")); // the opacity swaps when they're edge-on
      if (up === box.hasAttribute("data-up")) return;
      box.toggleAttribute("data-up", up);
      if (up) wins.dispatchEvent(new Event("flipped"));
    };
    const measure = () => {
      const middle = (el: Element, page: Element) => { const { top, height } = el.getBoundingClientRect(); return top + height / 2 - page.getBoundingClientRect().top; };
      box.style.setProperty("--dy", `${middle(back.parentElement!, wins) - middle(front.parentElement!, hero)}px`); // from a character down to its card
      update();
    };
    measure();
    const sized = new ResizeObserver(measure), stop = new AbortController(), { signal } = stop;
    sized.observe(box);
    addEventListener("resize", measure, { signal });
    addEventListener("scroll", update, { passive: true, signal });
    box.addEventListener("transitionend", e => { if (e.target === back) update(); }, { signal });
    wins.addEventListener("rallied", release, { signal });
    return () => { sized.disconnect(); stop.abort(); release(); };
  }, []);

  /** Tabbing to a card that's still face down turns it over */
  const reveal = ({ target, currentTarget: box }: React.FocusEvent<HTMLElement>) => {
    if (target.matches(":focus-visible") && target.closest(".card-flip") && !box.hasAttribute("data-done")) scrollTo({ top: box.offsetTop + room.current!.offsetHeight });
  };
  return <div ref={ref} className="flips relative" onFocus={reveal}>{children}<div ref={room} className="flips-room" /></div>;
}
