"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import gradSaba2 from "../../../assets/photography/graduate/grad-saba-2.jpg";
import urbanZhangjiajie from "../../../assets/photography/urban-landscape/urbanland-zhangjiajie.jpg";
import portKylie from "../../../assets/photography/portrait/port-kylie.jpg";
import gradEthanball from "../../../assets/photography/graduate/grad-icb-ethanball.jpg";
import urbanTahoe from "../../../assets/photography/urban-landscape/urbanland-tahoe.jpg";
import gradChampine from "../../../assets/photography/graduate/grad-icb-champine.jpg";

const photos = [
  { id: 1, aspect: "landscape", image: gradSaba2 },
  { id: 2, aspect: "portrait",  image: urbanZhangjiajie },
  { id: 3, aspect: "portrait",  image: gradEthanball },
  { id: 4, aspect: "landscape", image: portKylie },
  { id: 5, aspect: "landscape", image: gradChampine },
  { id: 6, aspect: "portrait",  image: urbanTahoe },
];

export default function SelectedWork() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-14 md:py-20 px-4 sm:px-8 md:px-12" style={{ backgroundColor: "#F5F0E8" }}>
      <div className="max-w-2xl md:max-w-4xl mx-auto">
        {/* Header */}
        <div ref={ref} className="mb-8 md:mb-12">
          <motion.h2
            className="font-[family-name:var(--font-cormorant)] font-medium text-[#181a18]"
            style={{ fontSize: "clamp(2.5rem, 5vw * var(--zoom-fix), 4rem)", lineHeight: 1.05 }}
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.0, delay: 0.1 }}
          >
            A few favourites.
          </motion.h2>
          <motion.div
            className="mt-4 h-px bg-[#181a18]/20"
            initial={{ scaleX: 0, originX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.25 }}
          />
        </div>

        {/* Pairs in fixed columns: CSS columns let Safari put a photo in the wrong one at first. On phones the last pair goes underneath, side by side */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[0, 2, 4].map(first => (
            <div key={first} className="flex flex-col gap-3 max-md:last:col-span-2 max-md:last:flex-row max-md:last:items-start">
              {photos.slice(first, first + 2).map((photo, k) => (
                <motion.div
                  key={photo.id}
                  className="relative w-full overflow-hidden"
                  style={{ aspectRatio: photo.aspect === "portrait" ? "3/4" : "4/3" }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 1.0, delay: 0.1 + (first + k) * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image src={photo.image} alt="" fill sizes="(min-width: 768px) 390px, 50vw" className="object-cover" />
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
