"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import eyes from "../../assets/cursor-eyes.webp";

const PLAIN = "[data-plain-cursor]"; // the music player uses the browser's cursor

/** A light-blue dot on the pointer. It grows over links and buttons, and opens into a label over anything with `data-cursor="Label"` (plus a pair of eyes, with `data-cursor-eye`; a ♥ or 🎉 is drawn).
 *  Holding the mouse down closes the label, so it's out of the way while dragging. Mouse only; styles in globals.css (.cursor-dot). */
export default function Cursor() {
  const spot = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null); // the eyes and the words
  const trail = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    root.classList.add("custom-cursor");

    let frame = 0, visible = false, pressed = false, label = "", x = 0, y = 0, dx = 0, dy = 0, moved = 0, target: Element | null = null;
    const show = (on: boolean) => { visible = on; spot.current!.style.opacity = on ? "1" : "0"; };

    // Fading trail: recent pointer positions drawn as a tapering light-blue line on a full-screen canvas
    const LIFE = 80; // ms a point stays on screen
    const ctx = trail.current!.getContext("2d")!;
    let points: { x: number; y: number; t: number }[] = [];
    const fit = () => {
      const dpr = devicePixelRatio || 1;
      trail.current!.width = innerWidth * dpr; trail.current!.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    const drawTrail = () => {
      const now = performance.now();
      points = points.filter(p => now - p.t < LIFE);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      // Opaque segments, so overlapping joints don't darken into dots; the tail fades by
      // thinning out, and the canvas itself is slightly see-through (globals.css)
      ctx.lineCap = "round";
      ctx.strokeStyle = "#7EC8E3";
      for (let i = 1; i < points.length; i++) {
        ctx.lineWidth = 6 * (1 - (now - points[i].t) / LIFE);
        ctx.beginPath();
        ctx.moveTo(points[i - 1].x, points[i - 1].y);
        ctx.lineTo(points[i].x, points[i].y);
        ctx.stroke();
      }
    };

    // Safari can report a quick exit as one last move inside the page, and never say the mouse left.
    // So when the mouse goes quiet, was its next step off the page?
    const slippedOut = () => {
      const nextX = x + dx * 2, nextY = y + dy * 2;
      return !pressed && performance.now() - moved > 120 && (Math.min(nextX, nextY) < 4 || nextX > root.clientWidth - 4 || nextY > innerHeight - 4);
    };

    const tick = () => {
      if (visible && slippedOut()) show(false);
      // Looked up every frame, since what's under a still mouse can change (scrolling, Play to Pause, or a new page). A drag keeps what it started on
      if (!pressed) target = document.elementFromPoint(x, y);
      const over = target?.isConnected ? target : null;
      const labeled = pressed ? null : over?.closest<HTMLElement>("[data-cursor]");
      const next = labeled?.dataset.cursor || "";
      if (next !== label) {
        label = next;
        if (label) { // otherwise the old word stays while it fades
          text.current!.lastElementChild!.replaceChildren(...label.split(/(♥|🎉)/).map(part => {
            if (part !== "♥" && part !== "🎉") return part;
            const drawing = document.createElement("i");
            drawing.className = part === "♥" ? "cursor-heart" : "cursor-confetti";
            return drawing;
          }));
          text.current!.toggleAttribute("data-eye", labeled!.hasAttribute("data-cursor-eye"));
        }
        dot.current!.style.width = label ? `${text.current!.offsetWidth + 28}px` : "";
      }
      dot.current!.toggleAttribute("data-label", !!label);
      dot.current!.toggleAttribute("data-hover", !!over?.closest("a, button, [role=button], label, select, input, [data-cursor]"));
      // A long label slides over rather than off the side of the page
      const half = dot.current!.offsetWidth > 34 ? dot.current!.offsetWidth / 2 : 0;
      dot.current!.style.left = `${Math.max(half - x, 0) + Math.min(root.clientWidth - half - x, 0)}px`;
      drawTrail();
      frame = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      spot.current!.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      if (!visible) dx = dy = 0; // just came in
      else if (e.clientX !== x || e.clientY !== y) { dx = e.clientX - x; dy = e.clientY - y; }
      x = e.clientX; y = e.clientY; moved = performance.now();
      target = e.target as Element;
      pressed = e.buttons > 0;
      show(!target.closest(PLAIN));
      if (visible && !still) points.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const press = (e: PointerEvent) => { pressed = e.buttons > 0; };
    const leave = () => show(false);
    // A click that moves a pixel would start the browser's own link/image drag, which stops
    // pointer events (the cursor froze, then jumped). Nothing on the site needs dragging.
    const noDrag = (e: DragEvent) => e.preventDefault();

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", move); // the only sign of the mouse going into Spotify's player, which keeps its moves to itself
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", press);
    window.addEventListener("resize", fit);
    root.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave); // clicking into the address bar, or another window
    window.addEventListener("dragstart", noDrag);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", press);
      window.removeEventListener("resize", fit);
      root.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      window.removeEventListener("dragstart", noDrag);
      root.classList.remove("custom-cursor");
    };
  }, []);

  return (
    <>
      <canvas ref={trail} aria-hidden="true" className="cursor-trail" />
      <div ref={spot} aria-hidden="true" className="cursor-spot">
        <div ref={dot} className="cursor-dot">
          <span ref={text}>
            <Image src={eyes} alt="" loading="eager" sizes="31px" className="h-[18px] w-auto max-w-none" />
            <span />
          </span>
        </div>
      </div>
    </>
  );
}
