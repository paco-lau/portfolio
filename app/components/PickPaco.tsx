"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";

/** A row of my heads that work as buttons: the picked one's `content` shows in the card below. A link to `#<id>` picks that one too. */
export default function PickPaco({ picks }: { picks: { id: string; label: string; head: StaticImageData; content: React.ReactNode }[] }) {
  const [picked, setPicked] = useState(picks[0].id);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const id = (e.target as Element).closest('a[href^="#"]')?.getAttribute("href")!.slice(1);
      if (picks.some(p => p.id === id)) setPicked(id!);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [picks]);

  return (
    <div className="relative">
      {/* Links land on the row of heads and its title, wherever the picked card is */}
      {picks.map(p => <span key={p.id} id={p.id} className="absolute -top-48" />)}
      <div className="grid lg:grid-cols-3 gap-3 lg:gap-5">
        {picks.map(({ id, label, head }) => (
          <button key={id} type="button" aria-expanded={picked === id} aria-controls={`${id}-card`} onClick={() => setPicked(id)} data-cursor={`View ${label.toLowerCase()}`} data-cursor-eye
            className={`cast flex items-center gap-5 lg:gap-3 xl:gap-5 rounded-[28px] px-5 lg:px-3 xl:px-5 py-4 lg:py-5 text-left leading-tight font-bold text-[28px] lg:text-2xl xl:text-3xl min-[90rem]:text-4xl transition-colors ${picked === id ? "bg-[#7EC8E3] text-[#181a18]" : "bg-[#363836] text-white"}`}>
            <Image src={head} alt="" sizes="112px" className="w-20 xl:w-24 min-[90rem]:w-28 h-auto shrink-0" />
            {label}
          </button>
        ))}
      </div>
      {picks.map(({ id, label, content }) => (
        <section key={id} id={`${id}-card`} aria-label={label} hidden={picked !== id} className="mt-3 lg:mt-5 rounded-[28px] bg-[#F5F0E8] px-6 md:px-9 py-7">{content}</section>
      ))}
    </div>
  );
}
