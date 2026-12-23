"use client";

import { useState } from "react";
import Written from "./Written";

/** A handwritten total that counts up when its card's scroll animation starts (`.tally` in globals.css). `steps`: seconds in, and the total from then on */
export default function Tally({ steps, className }: { steps: [at: number, total: number][]; className: string }) {
  const [n, setN] = useState(steps.at(-1)![1]);
  const count = () => { setN(0); steps.forEach(([at, total]) => setTimeout(setN, at * 1000, total)); };
  return <span aria-hidden="true" className="tally" onAnimationStart={count}><Written text={`${n}`} className={className} /></span>;
}
