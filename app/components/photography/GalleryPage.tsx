"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import Footer from "../Footer";

const ease = [0.22, 1, 0.36, 1] as const;

export type GalleryPhoto = {
  id: number;
  aspect: "portrait" | "landscape";
  gradient: string;
  image?: StaticImageData;
  scale?: number;
};

interface GalleryPageProps {
  title: string;
  columns: GalleryPhoto[][];
}

function Photo({ photo, delay, inView }: { photo: GalleryPhoto; delay: number; inView: boolean }) {
  return (
    <motion.div
      style={{ aspectRatio: photo.aspect === "portrait" ? "3/4" : "4/3", overflow: "hidden", position: "relative" }}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.0, delay, ease }}
    >
      {photo.image ? (
        <Image
          src={photo.image}
          alt=""
          fill
          sizes="(min-width: 768px) 500px, 50vw"
          className="object-cover"
          style={photo.scale ? { transform: `scale(${photo.scale})` } : undefined}
        />
      ) : (
        <div className="w-full h-full" style={{ background: photo.gradient }} />
      )}
    </motion.div>
  );
}

function PhotoGrid({ columns, inView }: { columns: GalleryPhoto[][]; inView: boolean }) {
  // On mobile: show 2 columns (first two columns); on md+: show all columns
  const mobileColumns = columns.slice(0, 2);

  return (
    <>
      {/* Mobile: 2 columns */}
      <div className="flex md:hidden gap-3">
        {mobileColumns.map((col, ci) => (
          <div key={ci} className="flex flex-col gap-3 flex-1">
            {col.map((photo, pi) => (
              <Photo key={photo.id} photo={photo} delay={0.1 + (ci * col.length + pi) * 0.07} inView={inView} />
            ))}
          </div>
        ))}
      </div>
      {/* Desktop: all columns */}
      <div className="hidden md:flex gap-3">
        {columns.map((col, ci) => (
          <div key={ci} className="flex flex-col gap-3 flex-1">
            {col.map((photo, pi) => (
              <Photo key={photo.id} photo={photo} delay={0.1 + (ci * col.length + pi) * 0.07} inView={inView} />
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

export default function GalleryPage({ title, columns }: GalleryPageProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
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
          <PhotoGrid columns={columns} inView={gridInView} />
        </div>
      </section>

      <Footer />
    </>
  );
}
