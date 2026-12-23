"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import camera from "../../assets/about/paco-camera.webp";
import BuildPiece from "../components/BuildPiece";
import CanvasTitle from "../components/CanvasTitle";
import CtaButton from "../components/CtaButton";
import { photoHover } from "../components/hoverMoves";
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
        style={{ fontSize: "clamp(2.5rem, 5vw * var(--zoom-fix), 4rem)", lineHeight: 1.05 }}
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
        <CtaButton href="/contact">Book a Session</CtaButton>
      </motion.div>
    </section>
  );
}

export default function PhotographyPage() {
  return (
    <>
      {/* Cream header + three doors = exactly one viewport height */}
      <div className="flex flex-col" style={{ height: "100svh", minHeight: "36rem" }}>
      <section className="bg-[#F5F0E8] px-4 sm:px-8 md:px-16 pt-28 pb-24 sm:pt-32 sm:pb-16 relative overflow-hidden flex-shrink-0">
        <CanvasTitle
          move={photoMove}
          hover={photoHover}
          className="font-bold text-[#181a18]"
          // marginBottom offsets the empty space above the capitals so the gaps above and below look equal
          style={{ fontSize: "clamp(min(14vw * var(--zoom-fix), 4.75rem), 10vw * var(--zoom-fix), 9rem)", lineHeight: 1, marginBottom: "0.18em" }}
        >
          Photography
        </CanvasTitle>

        {/* Same size and place as the drawings on Data and Design (WorkIndex), but first, as his camera takes the title: hops up from behind the photos, which cover him
            from the shirt down (the bottom fifth of the drawing). Below lg he stands on the photos instead, and on phones under the title, which takes the whole width */}
        <div data-camera className="absolute bottom-0 right-4 sm:right-8 md:right-16 lg:right-auto lg:left-[calc(4rem+min(71.7vw,1033px))] lg:translate-y-1/5">
          <BuildPiece id="photography-camera" how="hop" duration={1} cursor={false} replay>
            <div>
              <div className="cast" data-cursor="Photographer Paco">
                <Image src={camera} alt="Cartoon of Paco taking a photo" loading="eager" sizes="(min-width: 1024px) 185px, 80px" className="h-[104px] sm:h-[calc(10vw+68px)] md:h-[calc(10vw+44px)] lg:h-[min(24vw,342px)] w-auto max-w-none" />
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
