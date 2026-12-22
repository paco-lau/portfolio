"use client";

import { useEffect } from "react";

const HOP = 450; // ms

/** Makes a drawing of me (`.cast`) hop. If it's already in the air, it finishes that hop as the first of `times`, so it never snaps back down. `delay` is in ms. */
export function hop(cast: Element | null, times = 1, delay = 0) {
  if (!cast || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (const el of cast.querySelectorAll("img, .part")) {
    const going = el.getAnimations().find(a => a.id === "hop");
    if (going) going.effect!.updateTiming({ iterations: Math.max(1, Math.ceil((Number(going.currentTime) - going.effect!.getTiming().delay!) / HOP)) - 1 + times });
    else el.animate([
      { translate: "0 0", scale: "1", easing: "ease-out" },
      { offset: 0.4, translate: "0 -16px", scale: "0.98 1.03", easing: "ease-in" },
      { offset: 0.75, translate: "0 0", scale: "1.04 0.95", easing: "ease-out" },
      { translate: "0 0", scale: "1" },
    ], { id: "hop", duration: HOP, iterations: times, delay });
  }
}

/** Every drawing on the site keeps hopping while the mouse is on it, and hops once when tapped. */
export default function CastHops() {
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      const cast = (e.target as Element).closest(".cast");
      if (e.pointerType !== "mouse") { if (e.type === "pointerup") hop(cast); }
      else if (e.type !== "pointerup" && !cast?.contains(e.relatedTarget as Node | null)) hop(cast, e.type === "pointerover" ? Infinity : 1);
    };
    const events = ["pointerover", "pointerout", "pointerup"] as const;
    events.forEach(type => document.addEventListener(type, onPointer));
    return () => events.forEach(type => document.removeEventListener(type, onPointer));
  }, []);
  return null;
}
