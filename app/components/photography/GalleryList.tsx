"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import andy from "../../../assets/photography/portrait/port-andy.jpg";
import harshini from "../../../assets/photography/portrait/port-harshini.jpg";
import ling from "../../../assets/photography/portrait/port-ling.jpg";
import mahi from "../../../assets/photography/portrait/port-mahi.jpg";
import harbour from "../../../assets/photography/urban-landscape/urbanland-victoriaharbor-main.jpg";
import zhangjiajie from "../../../assets/photography/urban-landscape/urbanland-zhangjiajie.jpg";
import skytree from "../../../assets/photography/urban-landscape/urbanland-tokyoskytree.jpg";
import pointReyes from "../../../assets/photography/urban-landscape/urbanland-pointreyes.jpg";
import gradMain from "../../../assets/photography/graduate/grad-icb-main.jpg";
import saba from "../../../assets/photography/graduate/grad-saba-3.jpg";
import champagne from "../../../assets/photography/graduate/grad-icb-champine-indv.jpg";
import ethan from "../../../assets/photography/graduate/grad-icb-ethanball.jpg";

// The first photo of each is its cover
const galleries = [
  { name: "Portrait & Group", href: "/photography/portrait", hover: "View portraits", photos: [andy, harshini, ling, mahi] },
  { name: "Urban & Landscape", href: "/photography/urban-landscape", hover: "View cityscapes", photos: [harbour, zhangjiajie, skytree, pointReyes] },
  { name: "Graduation", href: "/photography/graduation", hover: "View grad photos", photos: [gradMain, saba, ethan, champagne] },
];
const photos = galleries.flatMap(g => g.photos);
const EACH = 4;
const ease = [0.22, 1, 0.36, 1] as const;

/** The three galleries as big names that fill what the header leaves of the first screen. Their covers take turns beside them, and pointing at a name flicks through its photos; touch screens get a small photo in each row */
export default function GalleryList() {
  const [on, setOn] = useState(-1); // the gallery pointed at
  const [[photo, under], setPhoto] = useState([0, -1]); // the photo on top and the one it covers
  const still = useReducedMotion();

  const point = (i: number) => {
    setOn(i);
    setPhoto(([p]) => { // to that gallery's cover, or back to the one of the gallery just left
      const cover = i < 0 ? p - (p % EACH) : i * EACH;
      return cover === p ? [p, -1] : [cover, p];
    });
  };
  useEffect(() => {
    if (still) return;
    const flick = setInterval(() => setPhoto(([p]) => [on < 0 ? (p - (p % EACH) + EACH) % photos.length : on * EACH + ((p + 1) % EACH), p]), on < 0 ? 2600 : 900);
    return () => clearInterval(flick);
  }, [on, still]);

  return (
    <section className="relative flex-1 min-h-0">
      <div className="h-full px-4 sm:px-8 md:px-16 [container-type:size]">
        {/* --aside: the big photo's width and a 4rem gap, which the rows leave free */}
        <ul
          className="h-full flex flex-col md:[@media(hover:hover)]:[--aside:calc(min(20.4cqw+26px,75cqh-21px)+4rem)] mr-(--aside,0px)"
          onMouseLeave={() => point(-1)}
        >
          {galleries.map((g, i) => (
            <li key={g.href} className="relative flex-1 min-h-0">
              {/* The first carries on above the big photo */}
              <motion.div className={`absolute left-0 top-0 h-px bg-[#181a18]/20 origin-left ${i ? "right-0" : "right-[calc(-1*var(--aside,0px))]"}`} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: 0.3 + i * 0.12, ease }} />
              <Link
                href={g.href}
                data-cursor={g.hover}
                data-cursor-eye
                onMouseEnter={() => point(i)}
                onFocus={e => e.currentTarget.matches(":focus-visible") && point(i)}
                onBlur={() => point(-1)}
                className="h-full flex items-center justify-between gap-4 text-[#181a18]"
              >
                <motion.div className="min-w-0" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.3 + i * 0.12, ease }}>
                  <h2
                    className="font-[family-name:var(--font-cormorant)] font-medium leading-none text-[min(12cqw,11cqh)] md:text-[min(7.5cqw,24cqh)] md:whitespace-nowrap transition-[translate,opacity] duration-500 ease-out"
                    style={{ translate: on === i ? "0.3em 0" : "0 0", opacity: on < 0 || on === i ? 1 : 0.2 }}
                  >
                    {g.name}
                  </h2>
                </motion.div>
                <span data-pile className="md:hidden [@media(hover:none)]:block relative h-[78%] aspect-[3/4] shrink-0 overflow-hidden">
                  <Image src={g.photos[1]} alt="" fill sizes="180px" className="object-cover" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* In front of the favourites, which are dealt from behind it (SelectedWork) */}
      <div aria-hidden="true" className="absolute inset-0 z-20 pointer-events-none [container-type:size]">

        <motion.div
          data-pile
          className="hidden md:block [@media(hover:none)]:hidden absolute right-16 top-1/2 -mt-[min(13.6cqw,50cqh-14px)] h-[min(27.2cqw,100cqh-28px)] aspect-[3/4]"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.2, delay: 0.7, ease }}
        >
          {photos.map((src, i) => (
            <div key={i} className={`absolute inset-0 overflow-hidden ${i === photo ? "flick z-2" : i === under ? "z-1" : "invisible"}`}>
              <Image src={src} alt="" fill loading="eager" sizes="(min-width: 768px) 30vw, 1px" className="object-cover" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
