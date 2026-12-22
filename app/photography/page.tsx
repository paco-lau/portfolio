"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import camera from "../../assets/about/paco-camera.webp";
import BuildPiece from "../components/BuildPiece";
import CanvasTitle from "../components/CanvasTitle";
import { photoMove } from "../components/photoMove";
import Footer from "../components/Footer";
import { useRef } from "react";
import ThreeDoors from "../components/photography/ThreeDoors";
import SelectedWork from "../components/photography/SelectedWork";
import BeforeAfterSlider from "../components/photography/BeforeAfterSlider";

const ease = [0.22, 1, 0.36, 1] as const;

function PhotographyCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="py-16 md:py-24 px-4 sm:px-8 md:px-16 bg-[#F5F0E8] text-center">
      <motion.h2
        className="font-[family-name:var(--font-cormorant)] font-medium text-[#181a18]"
        style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 1.05 }}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.2, delay: 0.15, ease }}
      >
        Looking for a Photographer?
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.1, delay: 0.35, ease }}
        className="mt-8"
      >
        <motion.div
          whileHover={{ scale: 1.04, boxShadow: "0 8px 32px rgba(126,200,227,0.45), 0 2px 8px rgba(126,200,227,0.25)" }}
          whileTap={{ scale: 0.97, boxShadow: "0 2px 8px rgba(126,200,227,0.2)" }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          style={{ display: "inline-block", borderRadius: "9999px", cursor: "pointer" }}
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 font-[family-name:var(--font-dm-sans)] font-medium group"
            style={{
              backgroundColor: "#7EC8E3",
              color: "#181a18",
              padding: "14px 32px",
              borderRadius: "999px",
              fontSize: "0.9rem",
              letterSpacing: "0.05em",
              boxShadow: "0 4px 20px rgba(126,200,227,0.35)",
            }}
          >
            Book a Session
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default function PhotographyPage() {
  return (
    <>
      {/* Cream header + three doors = exactly one viewport height */}
      <div className="flex flex-col" style={{ height: "100svh" }}>
      <section className="bg-[#F5F0E8] px-4 sm:px-8 md:px-16 pt-32 pb-16 relative overflow-hidden flex-shrink-0">
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(24,26,24,0.18) 1.5px, transparent 1.5px)",
            backgroundSize: "36px 36px",
            maskImage: "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
          }}
        />
        <CanvasTitle
          move={photoMove}
          className="font-bold text-[#181a18]"
          // marginBottom offsets the empty space above the capitals so the gaps above and below look equal
          style={{ fontSize: "clamp(2rem, 10vw, 9rem)", lineHeight: 1, marginBottom: "0.18em" }}
        >
          Photography
        </CanvasTitle>

        {/* Same size and place as the drawings on Data and Design (WorkIndex), but first, as his camera takes the title: hops up from behind the photos, which cover him
            from the shirt down (the bottom fifth of the drawing). Below lg he stands on the photos instead */}
        <div data-camera className="absolute bottom-0 right-4 sm:right-8 md:right-16 lg:right-auto lg:left-[calc(4rem+min(71.7vw,1033px))] lg:translate-y-1/5">
          <BuildPiece id="photography-camera" how="hop" duration={1} cursor={false} replay>
            <div>
              <div className="cast">
                <Image src={camera} alt="Cartoon of Paco taking a photo" loading="eager" sizes="(min-width: 1024px) 185px, 80px" className="h-[calc(clamp(2rem,10vw,9rem)+68px)] md:h-[calc(10vw+44px)] lg:h-[min(24vw,342px)] w-auto max-w-none" />
              </div>
            </div>
          </BuildPiece>
        </div>
      </section>

      <ThreeDoors />
      </div>
      <SelectedWork />
      <BeforeAfterSlider />
      <PhotographyCTA />
      <Footer />
    </>
  );
}
