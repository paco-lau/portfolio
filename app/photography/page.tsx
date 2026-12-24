"use client";

import Image from "next/image";
import camera from "../../assets/about/paco-camera.webp";
import BuildPiece from "../components/BuildPiece";
import CanvasTitle from "../components/CanvasTitle";
import { photoHover } from "../components/hoverMoves";
import { photoMove } from "../components/photoMove";
import GalleryList from "../components/photography/GalleryList";
import SelectedWork from "../components/photography/SelectedWork";
import BeforeAfterSlider from "../components/photography/BeforeAfterSlider";
import BookSession from "../components/photography/BookSession";

export default function PhotographyPage() {
  return (
    <>
      {/* SelectedWork darkens this for the before and after, then brightens it again */}
      <div className="bg-[#F5F0E8] text-[#181a18] transition-[color] duration-300">
        <SelectedWork next={<BeforeAfterSlider />} last={<BookSession />}>
          {/* Cream header + the list of galleries = exactly one viewport height */}
          <div className="flex flex-col" style={{ height: "100svh", minHeight: "36rem" }}>
            <section className="bg-[#F5F0E8] px-4 sm:px-8 md:px-16 pt-28 pb-24 sm:pt-32 sm:pb-[70px] relative overflow-hidden flex-shrink-0">
              <CanvasTitle
                move={photoMove}
                hover={photoHover}
                className="font-bold text-[#181a18] mb-[0.18em] sm:mb-[-0.1em]"
                // From sm, the margin and padding below make the gap from the capitals to the line the same as the one up to the navbar
                style={{ fontSize: "clamp(min(14vw * var(--zoom-fix), 4.75rem), 10vw * var(--zoom-fix), 9rem)", lineHeight: 1 }}
              >
                Photography
              </CanvasTitle>

              {/* Same size and place as the drawings on Data and Design (WorkIndex), but first, as his camera takes the title: hops up from behind the list, which covers him
                  from the shirt down (the bottom fifth of the drawing). Below lg he stands on its top line instead, and on phones under the title, which takes the whole width.
                  He moves left where there'd be no room for his speech bubble */}
              <div data-camera className="absolute bottom-0 right-4 sm:right-8 md:right-16 min-[55rem]:right-[176px] lg:right-auto lg:left-[min(4rem+71.7vw,100%-11.5vw-174px)] xl:left-[min(4rem+71.7vw,4rem+1033px,100%-11.5vw-209px)] lg:translate-y-1/5">
                <BuildPiece id="photography-camera" how="hop" duration={1} cursor={false} replay>
                  <div>
                    <div className="cast" data-cursor="Photographer Paco">
                      <Image src={camera} alt="Cartoon of Paco taking a photo" loading="eager" sizes="(min-width: 1024px) 185px, 80px" className="h-[104px] sm:h-[calc(10vw+68px)] md:h-[calc(10vw+44px)] lg:h-[min(20vw,284px)] w-auto max-w-none" />
                    </div>
                  </div>
                </BuildPiece>
                {/* Beside his head; on phones, on his other side, under the title. In between there's no room for it */}
                <div className="speech-pop absolute bottom-3 right-[calc(100%+22px)] w-max origin-bottom-right pointer-events-none sm:max-[55rem]:hidden md:right-auto md:bottom-auto md:top-1 md:left-[calc(100%+20px)] md:origin-bottom-left lg:top-[8%]">
                  <div className="speech-sway talking">
                    <div className="speech" style={{ borderRadius: 18 }}><svg viewBox="0 0 34 30" className="md:left-auto! md:right-[calc(100%-1px)] md:-scale-x-100" style={{ width: 22 }}><path d="M0 -20C5 4 17 20 38 27 24 36 8 35 0 25" /></svg></div>
                    <p className="relative max-w-[min(15.5rem,100vw-7.25rem)] px-3.5 py-2.5 text-[13px] leading-tight font-bold text-balance text-[#181a18] md:max-w-[9.1rem] md:px-3 md:text-center xl:text-sm xl:max-w-[10rem] 2xl:max-w-[11.4rem] 2xl:text-base 2xl:leading-tight">I&rsquo;m the main photographer for <span className="whitespace-nowrap">UC Berkeley&rsquo;s</span> College of Environmental Design!</p>
                  </div>
                </div>
              </div>
            </section>

            <GalleryList />
          </div>
        </SelectedWork>
      </div>
    </>
  );
}
