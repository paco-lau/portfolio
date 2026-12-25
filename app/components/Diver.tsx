"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import body from "../../assets/about/diver/body.webp";
import lower from "../../assets/about/diver/lower.webp";
import lowerBack from "../../assets/about/diver/lower-back.webp";
import upper from "../../assets/about/diver/upper.webp";
import upperBack from "../../assets/about/diver/upper-back.webp";
import { clamp, mix } from "./CanvasTitle";

type Pose = [out: number, bend: number]; // an arm: how far out from straight down, and how much its elbow bends (degrees)
const HIP: Pose = [50, -95];
const blend = (a: Pose, b: Pose, by: number): Pose => [mix(a[0], b[0], by), mix(a[1], b[1], by)];
const SWIM = 1.5; // seconds to get there
const PIECES = [["0 0 24.5% 0", ""], ["74.5% 47.7% 0 0", "41% 74%"], ["74.5% 0 0 52.3%", "63% 74%"]]; // my body, then my legs: how each is cut out of the drawing, and where it turns
const ARM = [[upperBack, 0], [lowerBack, 1], [upper, 0], [lower, 1]] as const; // the outlines behind, so there's no line across the elbow

/** Me in diving gear, swimming in from the left of the krill tank when I'm `out`, and back when I'm not. Then I hover there with my hands on my hips, or point at the krill that's held, or wave both arms.
 *  `children` (my speech bubbles) stay upright above me. `onHere` says when I've arrived, and when I leave */
export default function Diver({ out, mood, onHere, children }: { out: boolean; mood: "calm" | "pointing" | "panicking"; onHere: (here: boolean) => void; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null), now = useRef({ out, mood });
  // Where I'm at, kept between visits so I can turn around halfway
  const me = useRef({ along: 0, rush: 1, face: 1, kick: 0, time: 0, puff: 0, here: false, point: [0, 0], panic: 0, aim: 100 });

  useEffect(() => { now.current = { out, mood }; }, [out, mood]);

  useEffect(() => {
    const tank = root.current!, m = me.current;
    if (!out && !m.along) return;
    const [diver, words] = tank.querySelectorAll<HTMLElement>("[data-diver]"), [turning] = diver.querySelectorAll<HTMLElement>("[data-turning]");
    const legs = turning.querySelectorAll<HTMLElement>("[data-leg]"), arms = turning.querySelectorAll("[data-arm]"), puffs = tank.querySelectorAll<HTMLElement>("[data-puff]");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, last = performance.now();
    if (out && !m.along) { m.face = m.rush = 1; m.panic = 0; m.point = [0, 0]; }

    const draw = (dt: number) => {
      const { out, mood } = now.current, toward = (from: number, to: number, speed: number) => mix(to, from, Math.exp(-dt * speed));
      m.time += dt;
      const t = m.time, w = diver.offsetWidth, h = diver.offsetHeight;
      m.face = clamp((m.face + (out ? 1 : -1) * dt * 7 + 1) / 2) * 2 - 1;
      if (out || m.face < 0) m.along = clamp(m.along + (out ? dt : -dt) / SWIM);
      m.rush = toward(m.rush, out ? +(m.along < 0.62) : +(m.face < 0), 7);
      if (still) { m.along = +out; m.rush = 0; m.face = 1; }

      const x = mix(-1.7 * w, tank.offsetWidth * 0.24, 1 - (1 - m.along) ** 1.9), y = -m.rush * h * 0.24 + Math.sin(t * 5) * mix(4, 9, m.rush) * +!still, tilt = 64 * m.rush * m.face + 3 * Math.sin(t * 2.6) * +!still;
      diver.style.transform = words.style.transform = `translate(${x}px, ${y}px)`;
      turning.style.transform = `rotate(${tilt}deg) scaleX(${m.face})`;
      m.kick += dt * mix(5, 17, m.rush);
      legs.forEach((leg, i) => { leg.style.transform = `rotate(${mix(5, 24, m.rush) * Math.sin(m.kick + i * Math.PI) * +!still}deg)`; });

      // I point with the arm on the krill's side
      const krill = mood === "pointing" && tank.parentElement!.querySelector("[data-held]")?.getBoundingClientRect(), mine = diver.getBoundingClientRect();
      const dx = krill ? krill.x + krill.width / 2 - mine.x - w / 2 : 0, dy = krill ? krill.y + krill.height / 2 - mine.y - h * 0.52 : 0;
      if (krill) m.aim = toward(m.aim, Math.min(118, Math.max(70, Math.atan2(Math.abs(dx), dy) * 180 / Math.PI)), 8);
      m.panic = toward(m.panic, +(mood === "panicking"), 9);
      const shake = Math.max(0, Math.sin(t * 2.2)) * +!still, swing = Math.sin(t * 13) * +!still, stroke = t * 6.6;
      arms.forEach((arm, i) => {
        const side = i * 2 - 1;
        m.point[i] = toward(m.point[i], +(!!krill && dx * side > 0), 9);
        let pose = blend(HIP, [m.aim + 9 * shake * Math.sin(t * 15), -6 + 10 * shake * Math.sin(t * 15 + 1)], m.point[i]);
        pose = blend(pose, [112 - side * 13 * swing, 14 - side * 16 * swing], m.panic);
        pose = blend(pose, [80 + 46 * Math.sin(stroke), -14 - 46 * Math.max(0, Math.cos(stroke))], m.rush); // a breaststroke: folded on the way up, straight on the way down
        [...arm.children].forEach((part, n) => part.setAttribute("transform", `rotate(${pose[0]})${ARM[n][1] ? ` translate(0 165) rotate(${pose[1]})` : ""}`));
      });

      // Bubbles: a trail behind my flippers, or a few from my snorkel
      if (!still && (m.puff -= dt) < 0) {
        m.puff = m.rush > 0.5 ? 0.1 : 0.62;
        const [u, v] = m.rush > 0.5 ? [Math.random() - 0.5, 0.45] : [0.43, -0.38], a = tilt * Math.PI / 180, bx = u * w * m.face, by = v * h;
        const px = x + w / 2 + bx * Math.cos(a) - by * Math.sin(a), py = y - h / 2 + bx * Math.sin(a) + by * Math.cos(a), size = 0.5 + Math.random() * 0.6;
        puffs[Math.floor(t * 10) % puffs.length].animate([0, 0.7, 1].map(at => ({ transform: `translate(${px + 5 * Math.sin(at * 9)}px, ${py - 85 * at}px) scale(${size})`, opacity: at < 1 ? 1 : 0 })), 1300);
      }

      const here = out && m.along > 0.94;
      if (here !== m.here) onHere(m.here = here);
    };
    const tick = (time: number) => {
      draw(Math.min(0.05, Math.max(0, (time - last) / 1000)));
      last = time;
      const swimming = now.current.out || m.along > 0;
      tank.style.visibility = swimming ? "visible" : "";
      if (swimming) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [out, onHere]);

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none invisible absolute inset-0">
      <div className="absolute inset-0 [clip-path:inset(5px_round_24px)]">
        {Array.from({ length: 14 }, (_, i) => <i key={i} data-puff className="absolute bottom-8 left-0 -m-1.75 size-3.5 rounded-full border-2 border-[#3a4157] bg-[#e6f5fa] opacity-0" />)}
        <div data-diver className="absolute bottom-8 left-0 w-23 sm:w-28">
          <div data-turning className="relative">
            {PIECES.map(([cut, origin], i) => <Image key={cut} data-leg={i ? "" : undefined} src={body} alt="" loading="eager" sizes="112px" className={`h-auto w-full ${i ? "absolute inset-0 -z-10" : ""}`} style={{ clipPath: `inset(${cut})`, transformOrigin: origin }} />)}
            <svg viewBox="0 0 910 1533" className="absolute inset-0 size-full overflow-visible">
              {[338, 588].map((x, i) => <g key={x} transform={`translate(${x} 795) scale(${i ? -1 : 1} 1)`}><g data-arm>{ARM.map(([src], n) => <image key={n} href={src.src} x="-130" y="-95" width="260" height="360" />)}</g></g>)}
            </svg>
          </div>
        </div>
      </div>
      <div data-diver className="absolute bottom-8 left-0 z-20 aspect-[480/809] w-23 sm:w-28">{children}</div>
    </div>
  );
}
