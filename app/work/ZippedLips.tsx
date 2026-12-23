import Image from "next/image";
import BubbleInk from "../components/BubbleInk";
import zipped from "../../assets/projects/data-science/zipline/paco-zipped.webp";

/** For a project under an NDA: me with my lips zipped, in place of the case study */
export default function ZippedLips() {
  return (
    <section className="bg-[#F5F0E8] px-4 pb-10 text-[#181a18] sm:px-8 md:px-12 lg:px-16">
      {/* The line is what I'm standing behind */}
      <div className="relative flex flex-col gap-36 overflow-hidden border-b border-[#181a18]/20 pt-16 lg:flex-row lg:items-end lg:justify-between lg:gap-0 lg:pt-14">
        <BubbleInk />
        <div className="lg:self-center lg:pb-14">
          <h2 className="text-[clamp(2.6rem,4.7vw,5.75rem)] leading-[0.98] font-extrabold tracking-[-0.05em]">I&rsquo;d love to<br />tell you, but my<br />lips are zipped.</h2>
          <p className="mt-6 text-[clamp(1.1rem,1.6vw,1.6rem)] font-medium">This one&rsquo;s under an NDA.</p>
        </div>

        {/* A little below the edge, so a hop doesn't show my cut-off bottom */}
        <div className="cast relative -mb-5 w-[78vw] max-w-[420px] shrink-0 self-center lg:mr-[3vw] lg:w-[33vw] lg:max-w-[600px] lg:self-end" data-cursor="Shhh!">
          <Image src={zipped} alt="Cartoon of Paco with a zipper for a mouth" sizes="(min-width: 1818px) 600px, (min-width: 1024px) 33vw, (min-width: 540px) 420px, 78vw" className="h-auto w-full" />
          <div aria-hidden="true" className="speech-sway talking absolute inset-x-0 bottom-[calc(100%+42px)] mx-auto w-max origin-bottom pointer-events-none lg:bottom-[62%] lg:left-auto lg:right-[calc(92%+40px)] lg:origin-[120%_90%]">
            <div className="speech" style={{ borderRadius: 20, borderWidth: 6 }}>
              <svg viewBox="0 0 34 30" className="max-lg:left-[45%]! max-lg:bottom-[-22px]! max-lg:rotate-90" style={{ width: 25, bottom: 10, strokeWidth: 8 }}><path d="M0 -20C5 4 17 20 38 27 24 36 8 35 0 25" /></svg>
            </div>
            <p className="relative px-6 py-4 text-[clamp(16px,1.5vw,26px)] leading-tight font-extrabold text-[#181a18]">Mmmph!</p>
          </div>
        </div>
      </div>
    </section>
  );
}
