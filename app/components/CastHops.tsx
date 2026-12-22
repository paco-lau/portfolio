"use client";

import { useEffect } from "react";

const HOP = 450; // ms

/** Makes a drawing of me (`.cast`) hop. If it's already in the air, it finishes that hop as the first of `times`, so it never snaps back down. */
export function hop(cast: Element | null, times = 1) {
  if (!cast || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (const el of cast.querySelectorAll("img, .part")) {
    const going = el.getAnimations().find(a => a.id === "hop");
    if (going) going.effect!.updateTiming({ iterations: Math.max(1, Math.ceil(Number(going.currentTime) / HOP)) - 1 + times });
    else el.animate([
      { translate: "0 0", scale: "1", easing: "ease-out" },
      { offset: 0.4, translate: "0 -16px", scale: "0.98 1.03", easing: "ease-in" },
      { offset: 0.75, translate: "0 0", scale: "1.04 0.95", easing: "ease-out" },
      { translate: "0 0", scale: "1" },
    ], { id: "hop", duration: HOP, iterations: times });
  }
}

/** Every drawing on the site hops once when the mouse reaches it, or when tapped. */
export default function CastHops() {
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      const cast = (e.target as Element).closest(".cast");
      const mouse = e.pointerType === "mouse";
      if (e.type === "pointerover" ? mouse && !cast?.contains(e.relatedTarget as Node | null) : !mouse) hop(cast);
    };
    document.addEventListener("pointerover", onPointer);
    document.addEventListener("pointerup", onPointer);
    return () => {
      document.removeEventListener("pointerover", onPointer);
      document.removeEventListener("pointerup", onPointer);
    };
  }, []);
  return null;
}
