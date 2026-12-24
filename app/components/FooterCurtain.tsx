"use client";

import { useEffect, useRef } from "react";
import Footer from "./Footer";

/** Every page (layout.tsx) lifts off the footer like a curtain, and the skyline (Skyline's `--rise`, 0 to 1) comes up out of the sea as it does. */
export default function FooterCurtain({ children }: { children: React.ReactNode }) {
  const curtain = useRef<HTMLDivElement>(null), footer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const box = footer.current!, height = box.offsetHeight;
      const shown = (innerHeight - curtain.current!.getBoundingClientRect().bottom) / height;
      const p = Math.min(Math.max((shown - 0.1) / 0.75, 0), 1);
      box.style.setProperty("--rise", `${1 - (1 - p) ** 3}`);
      box.style.position = height <= innerHeight ? "sticky" : ""; // pinned, a footer taller than the screen would never show its top
      box.toggleAttribute("data-covered", shown <= 0);
    };
    update();
    const sized = new ResizeObserver(update);
    sized.observe(curtain.current!);
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { sized.disconnect(); removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);

  return (
    <>
      <div ref={curtain} className="relative z-10 overflow-clip rounded-b-[48px] shadow-[0_18px_40px_rgb(0_0_0/0.6)]">{children}</div>
      {/* Reaches up behind the curtain's rounded corners. Tabbing to a link that's still covered uncovers it */}
      <div ref={footer} className="bottom-0 -mt-12 bg-[#181a18] pt-12" onFocus={e => { if (e.target.matches(":focus-visible")) scrollTo({ top: document.documentElement.scrollHeight }); }}>
        <Footer />
      </div>
    </>
  );
}
