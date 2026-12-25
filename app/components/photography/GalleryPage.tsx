"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import Arrow from "../Arrow";
import CtaButton from "../CtaButton";

const ease = [0.22, 1, 0.36, 1] as const;

export type GalleryPhoto = {
  id: number;
  aspect: "portrait" | "landscape";
  gradient: string;
  image?: StaticImageData;
  alt?: string;
  scale?: number;
};

interface GalleryPageProps {
  title: string;
  next: { name: string; href: string };
  columns: GalleryPhoto[][];
}

type Enlarge = (photo: GalleryPhoto) => void;

function Photo({ photo, delay, inView, enlarge }: { photo: GalleryPhoto; delay: number; inView: boolean; enlarge: Enlarge }) {
  return (
    <motion.div
      style={{ aspectRatio: photo.aspect === "portrait" ? "3/4" : "4/3", overflow: "hidden", position: "relative" }}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.0, delay, ease }}
    >
      {photo.image ? (
        <button type="button" data-cursor="View" onClick={() => enlarge(photo)} className="absolute inset-0 cursor-zoom-in focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[#7EC8E3]">
          <Image
            src={photo.image}
            alt={photo.alt ?? ""}
            fill
            sizes="(min-width: 768px) 500px, 50vw"
            className="object-cover"
            style={photo.scale ? { transform: `scale(${photo.scale})` } : undefined}
          />
        </button>
      ) : (
        <div className="w-full h-full" style={{ background: photo.gradient }} />
      )}
    </motion.div>
  );
}

/** Phones: every photo in two columns, each one going to the shorter column so far */
function forPhones(columns: GalleryPhoto[][]) {
  const two: GalleryPhoto[][] = [[], []], tall = [0, 0];
  for (const photo of columns.flat().filter(p => p.image).sort((a, b) => a.id - b.id)) {
    const c = tall[1] < tall[0] ? 1 : 0;
    two[c].push(photo);
    tall[c] += photo.aspect === "portrait" ? 4 / 3 : 3 / 4;
  }
  return two;
}

function PhotoGrid({ columns, inView, enlarge }: { columns: GalleryPhoto[][]; inView: boolean; enlarge: Enlarge }) {
  return ([["flex md:hidden", forPhones(columns)], ["hidden md:flex", columns]] as const).map(([show, cols]) => (
    <div key={show} className={`${show} gap-3`}>
      {cols.map((col, ci) => (
        <div key={ci} className="flex flex-col gap-3 flex-1">
          {col.map((photo, pi) => (
            <Photo key={photo.id} photo={photo} delay={0.1 + (ci * col.length + pi) * 0.07} inView={inView} enlarge={enlarge} />
          ))}
        </div>
      ))}
    </div>
  ));
}

export default function GalleryPage({ title, columns, next }: GalleryPageProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [big, setBig] = useState<GalleryPhoto>();
  const enlarge: Enlarge = photo => { setBig(photo); dialog.current!.showModal(); };
  const headerInView = useInView(headerRef, { once: true });
  const gridInView = useInView(gridRef, { once: true, margin: "-60px" });

  return (
    <>
      {/* Header */}
      <section className="bg-[#F5F0E8] px-4 sm:px-8 md:px-12 lg:px-16 pt-28 pb-12 relative overflow-hidden">
        <div ref={headerRef}>

          <motion.h1
            className="font-bold text-[#181a18]"
            style={{ fontSize: "clamp(3.5rem, 8vw * var(--zoom-fix), 8rem)", lineHeight: 1 }}
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease }}
          >
            {title}
          </motion.h1>

<motion.div
            className="mt-4 h-px"
            style={{ backgroundColor: "#181a18", opacity: 0.15 }}
            initial={{ scaleX: 0, originX: 0 }}
            animate={headerInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.3, ease }}
          />
        </div>
      </section>

      {/* Gallery grid */}
      <section className="pt-6 pb-20 px-4 sm:px-8 md:px-12 bg-[#F5F0E8]">
        <div ref={gridRef} className="max-w-6xl mx-auto">
          <PhotoGrid columns={columns} inView={gridInView} enlarge={enlarge} />

          <div className="mt-16 md:mt-24 pt-8 border-t border-[#181a18]/15 text-[#181a18]">
            <p className="mb-2">Next gallery</p>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <Link href={next.href} className="group w-fit photo-heading">{next.name}&nbsp;<Arrow size={36} className="inline" /></Link>
              <div className="shrink-0"><CtaButton href="/contact">Book a Session</CtaButton></div>
            </div>
          </div>
        </div>
      </section>

      {/* The whole photo, uncropped. Click anywhere or press Esc to close. It's above the site's own cursor, so it uses the browser's */}
      <dialog ref={dialog} aria-label="Enlarged photo" data-plain-cursor onClick={() => dialog.current!.close()} onClose={() => setBig(undefined)} className="w-screen h-dvh max-w-none max-h-none bg-[#181a18] text-[#F5F0E8]">
        {big?.image && <Image src={big.image} alt={big.alt ?? ""} fill loading="eager" sizes="100vw" className="object-contain px-3 py-16 sm:px-16" />}
        <button type="button" className="absolute top-2 right-2 sm:right-6 p-3 font-bold">Close</button>
      </dialog>
    </>
  );
}
