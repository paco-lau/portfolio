"use client";

import { useLayoutEffect, useRef } from "react";

const PULL = 33, DRAG = 2.2; // gravity (one sway takes about a second) and how soon it settles
const PUSH = 90, FASTEST = 90, FURTHEST = 13; // how hard the mouse pushes; most degrees a second, and most degrees

/** Hangs its children from a nail at the top middle: brushing past with the mouse pushes them that way, and they sway to a stop. `amount` turns the sway down for wide things, and `light` makes them easier to push. */
export default function Swing({ amount = 1, light = 1, children }: { amount?: number; light?: number; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const swing = useRef({ angle: 0, speed: 0, frame: 0, last: 0 });

  // A layout effect, so it stops the moment the frame goes: a plain effect cleans up late enough for one more step
  useLayoutEffect(() => { const s = swing.current; return () => { cancelAnimationFrame(s.frame); s.frame = 0; }; }, []);

  const step = (now: number) => {
    const s = swing.current, dt = Math.min((now - s.last) / 1000, 0.03);
    s.last = now;
    s.speed += (-PULL * s.angle - DRAG * s.speed) * dt;
    s.angle += s.speed * dt;
    if (Math.abs(s.angle) > FURTHEST) { s.angle = Math.sign(s.angle) * FURTHEST; s.speed = 0; }
    const still = Math.abs(s.angle) < 0.03 && Math.abs(s.speed) < 0.2;
    if (still) s.angle = s.speed = 0;
    box.current!.style.rotate = `${s.angle * amount}deg`;
    s.frame = still ? 0 : requestAnimationFrame(step);
  };

  const push = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const s = swing.current, r = e.currentTarget.getBoundingClientRect();
    // Where the mouse is from the nail, so a push near the bottom turns it more, as it would for real
    const x = e.clientX - r.x - r.width / 2, y = e.clientY - r.y;
    const turn = (x * e.movementY - y * e.movementX) / r.height ** 2;
    s.speed = Math.max(-FASTEST, Math.min(FASTEST, s.speed + turn * PUSH * light));
    if (!s.frame) { s.last = performance.now(); s.frame = requestAnimationFrame(step); }
  };

  return (
    // The outer box stays put, so the frame can't swing out from under the mouse
    <div onPointerMove={push} className="h-full">
      {/* will-change: drawn once, then only turned. Redrawing the badges' rough outlines every frame is slow in Safari */}
      <div ref={box} className="relative h-full origin-[50%_3%] will-change-[rotate]">{children}</div>
    </div>
  );
}
