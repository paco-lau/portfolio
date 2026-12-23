"use client";

import { useLayoutEffect, useRef } from "react";

const PULL = 33, DRAG = 2.2; // gravity (one sway takes about a second) and how soon it settles
const PUSH = 90, FASTEST = 90, FURTHEST = 13; // how hard the mouse pushes; most degrees a second, and most degrees

const NAIL = 0.03, SPACE = 4, CUSHION = 16, WIDEST = 4; // how far down the nail is (of the height); the least space (px) between two that bump, and how long before that they start slowing down; most degrees they tilt, so the ones at the sides don't swing further than the rest

type Hung = { box: HTMLElement; tilt: number };
const hung = new Set<Hung>(); // the ones that keep off each other

/** How much room (px) is left between two hanging things: the widest gap along a side of either one */
function room(a: Hung, b: Hung) {
  const [one, two] = [a, b].map(({ box, tilt }) => {
    const r = box.getBoundingClientRect(), cos = Math.cos(tilt), sin = Math.sin(tilt);
    return [[-0.5, 0], [0.5, 0], [0.5, 1], [-0.5, 1]].map(([u, v]) => {
      const x = u * r.width, y = (v - NAIL) * r.height;
      return [r.x + r.width / 2 + x * cos - y * sin, r.y + r.height * NAIL + x * sin + y * cos];
    });
  });
  return Math.max(0, ...[a.tilt, a.tilt + Math.PI / 2, b.tilt, b.tilt + Math.PI / 2].map(way => {
    const [p, q] = [one, two].map(corners => corners.map(([x, y]) => x * Math.cos(way) + y * Math.sin(way)));
    return Math.max(Math.min(...q) - Math.max(...p), Math.min(...p) - Math.max(...q)) - SPACE;
  }));
}

/** Hangs its children from a nail at the top middle: brushing past with the mouse pushes them that way, and they sway to a stop. `amount` turns the sway down for wide things, `light` makes them easier to push, and `bump` makes them slow down softly before they'd overlap each other. */
export default function Swing({ amount = 1, light = 1, bump, children }: { amount?: number; light?: number; bump?: boolean; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const swing = useRef({ angle: 0, speed: 0, frame: 0, last: 0 });
  const self = useRef<Hung>(null);

  // A layout effect, so it stops the moment the frame goes: a plain effect cleans up late enough for one more step
  useLayoutEffect(() => {
    const s = swing.current, me = self.current = { box: box.current!.parentElement!, tilt: 0 };
    if (bump) hung.add(me);
    return () => { hung.delete(me); cancelAnimationFrame(s.frame); s.frame = 0; };
  }, [bump]);

  const step = (now: number) => {
    const s = swing.current, dt = Math.min((now - s.last) / 1000, 0.03);
    const me = self.current!, before = s.angle, near = bump ? [...hung].filter(other => other !== me).map(other => [other, room(me, other)] as const) : [];
    s.last = now;
    s.speed += (-PULL * s.angle - DRAG * s.speed) * dt;
    s.angle += s.speed * dt;
    if (Math.abs(s.angle) > FURTHEST) { s.angle = Math.sign(s.angle) * FURTHEST; s.speed = 0; }
    me.tilt = s.angle * amount * Math.PI / 180;
    // The less room is left on the side it's moving to, or the nearer it is to its widest, the less it moves
    const wide = bump && Math.abs(s.angle) > Math.abs(before) ? (WIDEST - Math.abs(before * amount)) / 2 : 1;
    const free = Math.min(1, wide, ...near.map(([other, left]) => room(me, other) < left ? left / CUSHION : 1));
    if (free < 1) {
      s.angle = before + (s.angle - before) * free;
      s.speed *= 1 - (1 - free) * 12 * dt;
      me.tilt = s.angle * amount * Math.PI / 180;
    }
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
