"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import beforeImage from "../../../assets/photography/comparison/before.jpg";
import afterImage from "../../../assets/photography/comparison/after.jpg";

const label = "absolute top-4 text-xs font-[family-name:var(--font-dm-sans)] bg-black/40 text-white px-2 py-1 rounded-full backdrop-blur-sm pointer-events-none";

function Slider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<number>(); // until it's dragged, the divider follows the scroll
  const split = pos === undefined ? "var(--split, 50%)" : `${pos}%`;
  const dragging = useRef(false);

  const getPos = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return 50;
    return Math.min(Math.max(((clientX - rect.left) / rect.width) * 100, 2), 98);
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (dragging.current) setPos(getPos(e.clientX));
  }, [getPos]);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    if (dragging.current) setPos(getPos(e.touches[0].clientX));
  }, [getPos]);

  return (
    <div
      ref={containerRef}
      data-cursor="Drag me!"
      className="relative overflow-hidden select-none cursor-ew-resize w-full"
      style={{ aspectRatio: "16/9" }}
      onMouseDown={() => { dragging.current = true; }}
      onMouseUp={() => { dragging.current = false; }}
      onMouseLeave={() => { dragging.current = false; }}
      onMouseMove={onMouseMove}
      onTouchStart={() => { dragging.current = true; }}
      onTouchEnd={() => { dragging.current = false; }}
      onTouchMove={onTouchMove}
    >
      {/* After (base) */}
      <div className="absolute inset-0">
        <Image src={afterImage} alt="Large group of friends at night, after editing: bright and clear" fill sizes="(orientation: landscape) 62vw, 100vw" className="object-cover" />
        <span className={`${label} right-4`}>Edited</span>
      </div>

      {/* Before (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 calc(100% - ${split}) 0 0)` }}
      >
        <div className="absolute inset-0">
          <Image src={beforeImage} alt="The same photo before editing, dark and underexposed" fill sizes="(orientation: landscape) 62vw, 100vw" className="object-cover" />
          <span className={`${label} left-4`}>RAW</span>
        </div>
      </div>

      {/* Divider */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white pointer-events-none"
        style={{ left: split, transform: "translateX(-50%)" }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#181a18" strokeWidth="2.5" strokeLinecap="round">
            <path d="M9 18l-6-6 6-6M15 6l6 6-6 6" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/** One screen: the heading beside the photo, or above it on upright screens, where the photo is as wide as the screen.
 *  SelectedWork grows the photo (`data-shot`) out of the pile of favourites, fades the words in (`data-words`) and sweeps the divider (`--split`) */
export default function BeforeAfterSlider() {
  return (
    <section className="h-svh min-h-[37rem] pt-24 md:pt-26 pb-4 md:pb-6 flex flex-col justify-center">
      <div className="grid gap-y-6 landscape:grid-cols-[1fr_auto] landscape:grid-rows-[1fr_auto]">
        <h2 data-words className="photo-heading photo-heading-side px-4 sm:px-8 md:pl-16 landscape:pr-0 motion-safe:opacity-0">
          Uncovering <br className="hidden landscape:block" />the <span className="text-[#7EC8E3]">Hidden</span> <br className="hidden landscape:block" />Details.
        </h2>
        <div data-shot className="pointer-events-auto landscape:col-start-2 landscape:row-start-1 landscape:row-span-2 landscape:mr-4 sm:landscape:mr-8 md:landscape:mr-16 landscape:w-[min(62vw,74vw-8rem,(100svh-13rem)*16/9)] motion-safe:[clip-path:inset(100%_0_0)]">
          <Slider />
        </div>
        <p data-words className="px-4 sm:px-8 md:pl-16 landscape:pr-0 text-sm motion-safe:opacity-0"><span className="opacity-65">Edited in Adobe Lightroom</span></p>
      </div>
    </section>
  );
}
