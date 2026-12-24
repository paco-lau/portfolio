import Image from "next/image";
import eyes from "../../../assets/about/paco-camera-eyes.webp";
import surprised from "../../../assets/about/paco-camera-surprised.webp";
import camera from "../../../assets/about/paco-camera.webp";
import marks from "../../../assets/about/surprise-marks.webp";
import BookPhone from "./BookPhone";

/** The heading and button, beside me with my camera, or above me on upright screens. It's the bottom two thirds of a screen (`data-end`), so the footer shows below it.
 *  SelectedWork has me hop up (`data-paco`) in the dark, and my flash (`data-burst`, then `data-flash` over everything) lights up the rest (`data-lit`), then I speak (`data-say`) and my telephone plugs into the button. `--tall`: how much of me shows */
export default function BookSession() {
  return (
    <section className="relative h-svh min-h-[37rem] motion-reduce:h-auto motion-reduce:min-h-0 overflow-clip text-[#181a18]">
      <div data-end className="group/end absolute inset-x-0 bottom-0 motion-reduce:relative isolate h-[max(80svh,34rem)] landscape:h-[max(66.7svh,27rem)] [--tall:clamp(9.5rem,80svh-24.5rem,90vw)] sm:[--tall:clamp(9.5rem,80svh-28rem,90vw)] landscape:[--tall:min(51svh,29vw)]">
        <div data-lit className="h-full px-4 sm:px-8 md:px-16 pt-28 landscape:pt-24 landscape:pb-6 flex flex-col items-center landscape:items-start landscape:justify-center gap-8 text-center landscape:text-left motion-safe:opacity-0">
          <h2 className="photo-heading photo-heading-end">Looking for a <br />Photographer?</h2>
          <BookPhone />
        </div>
        {/* The bottom of the section cuts him off at the waist */}
        <div data-paco className="absolute bottom-0 origin-bottom left-1/2 -translate-x-1/2 landscape:left-auto landscape:right-8 md:landscape:right-16 landscape:translate-x-0 h-(--tall) aspect-[812/1103] motion-safe:invisible">
          {/* Turns about the waist */}
          <div data-me className="cast relative h-[136%] origin-[50%_73.5%]" data-cursor="Photographer Paco">
            <Image src={camera} alt="Cartoon of Paco taking a photo" loading="eager" sizes="(orientation: landscape) 25vw, 60vw" className="h-full w-auto max-w-none" />
            {/* While the phone rings: raised eyebrows, with nothing where my eyes were, then the eyes, which BookPhone moves */}
            {[surprised, eyes].map(src => <Image key={src.src} src={src} alt="" loading="eager" sizes="(orientation: landscape) 19vw, 46vw" {...(src === eyes && { "data-eyes": "" })} className="absolute left-[12.315%] top-[26.667%] h-auto w-[75.37%] max-w-none origin-[50%_70%]! opacity-0 group-data-ringing/end:opacity-100" />)}
            {/* Just off my hair, so they lean with me */}
            <Image src={marks} alt="" loading="eager" sizes="80px" className="absolute left-[85%] top-[4%] h-auto w-[19.7%] max-w-none origin-bottom-left! transition-[opacity,scale] duration-200 ease-[cubic-bezier(0.3,1.5,0.5,1)] scale-50 opacity-0 group-data-[ringing=ring]/end:scale-100 group-data-[ringing=ring]/end:opacity-100" />
          </div>
          {/* Over his head, or beside it where there's room, like the one at the top of the page */}
          <div data-say className="absolute bottom-[calc(100%+24px)] left-1/2 -translate-x-1/2 landscape:left-auto landscape:right-0 landscape:translate-x-0 xl:landscape:right-[calc(100%+24px)] xl:landscape:bottom-auto xl:landscape:top-0 w-max origin-bottom xl:landscape:origin-right pointer-events-none">
            <div className="speech-sway talking">
              <div className="speech" style={{ borderRadius: 18 }}>
                <svg viewBox="0 0 34 30" className="xl:landscape:hidden left-[58%]! bottom-[-20px]! rotate-90" style={{ width: 22 }}><path d={TAIL} /></svg>
                <svg viewBox="0 0 34 30" className="hidden xl:landscape:block" style={{ width: 22 }}><path d={TAIL} /></svg>
              </div>
              <p className="group-data-ringing/end:opacity-0 relative max-w-[15.5rem] xl:landscape:max-w-[14rem] px-3.5 py-2.5 text-center text-[13px] xl:text-base leading-tight font-bold text-balance">I&rsquo;m the main photographer for <span className="whitespace-nowrap">UC Berkeley&rsquo;s</span> College of Environmental Design!</p>
              <p aria-hidden="true" className="absolute inset-0 grid place-items-center px-3.5 text-center text-lg xl:text-xl leading-tight font-extrabold opacity-0 group-data-[ringing=ring]/end:opacity-100">Oh! Is that a booking?</p>
              <p aria-hidden="true" className="absolute inset-0 grid place-items-center px-3.5 text-center text-lg xl:text-xl leading-tight font-extrabold opacity-0 group-data-[ringing=hint]/end:opacity-100"><span>Psst&hellip; <br className="hidden xl:landscape:block" />just click it.</span></p>
            </div>
          </div>
          <div data-burst className="absolute left-1/2 top-[65%] size-[300vmax] -translate-1/2 rounded-full bg-[radial-gradient(#fffdf8_12%,rgb(255_253_248/0.8)_25%,transparent_65%)] opacity-0 pointer-events-none" />
        </div>
      </div>
      <div data-flash className="fixed inset-0 bg-[#fffdf8] opacity-0 pointer-events-none" />
    </section>
  );
}

const TAIL = "M0 -20C5 4 17 20 38 27 24 36 8 35 0 25";
