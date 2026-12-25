import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import HoverCard from "./HoverCard";

const [RED, YELLOW, BLUE] = ["#DE5C4E", "#F2BE45", "#7EC8E3"];
const TAPE = [RED, YELLOW, BLUE, YELLOW, BLUE, RED, BLUE], TILT = [-0.8, 0.6, -0.5, 0.9, -0.7], SEAL_TILT = [-13, 10, -4]; // mixed up, so rows and columns have no order; never red third: on Home that one is right on my nose. Degrees, one more than fits a row or two, so no column lines up

// Strips of tape drawn with a marker: wavy sides, torn ends, and a few lines inside
const STRIPS = [
  "M4 5C17 1 31 6.500 47 3.500 62 .8 73 5.500 85 2L81.500 9.500 87.500 14 82.500 21 86 29.500C70 32.500 57 26.500 40 29.500 25 32 14 27.500 2 31L6 23.500 .5 18 5.500 11Z",
  "M2 2.500C15 6 29 .5 45 3 60 5.500 72 .5 86.500 4L83 11 87 17.500 82 23 85 30.500C71 27 58 32.500 42 30 27 27.500 15 32 3.500 28.500L6.500 21.500 1 15.500 5.500 9Z",
  "M5 3.500C20 6 30 1.500 44 2 61 2.500 70 6 84 3.500L87.500 10 82.500 15.500 86.500 22 83 28.500C68 31.500 60 28 45 28.500 28 29 18 32.500 3 29.500L.8 22 5.500 16.500 1.500 9.500Z",
];
const GRAIN = ["M15 11C25 8.500 34 12 43 10M52 22C60 20 66 22.500 73 20.500", "M46 10C55 12 64 8.500 73 10.500M15 21C23 23 30 20 37 22", "M16 20C26 22.500 36 19 46 21M56 11C63 9 68 11.500 74 10"];
// The roll it comes off: a wobbly ring, then the edge of the tape wound around it
const ROLL = "M29 2.500C41 1.500 52 12 51.500 26.500 52.500 41 41.500 51.500 27.500 51.500 13 52.500 2 41.500 2.500 27.500 1.500 13.500 13 2 29 2.500ZM28 16.500C21.500 15.500 16.500 20.500 17 27.500 16.500 33.500 21.500 38 27 37.500 33.500 38 38 33 37.500 26.500 37.500 20.500 33.500 16.500 28 16.500Z";
const WOUND = "M10.500 29C10 19.500 16 11.500 25 10M44 24C45 34 38.500 43 29.500 44.500";

/** A project as a print, taped up a little crooked. Hovering straightens it and runs a marker under its title (`.print` in globals.css).
 *  `sticker` is written on a gold seal on the picture's corner, and `hover` is what the cursor says */
export default function Print({ href, title, sub, banner, tags, sticker, hover, i }: { href: string; title: string; sub: string; banner: StaticImageData; tags: string[]; sticker?: string; hover: string; i: number }) {
  const place = sticker?.split("Featured in ")[1]; // goes under a smaller "Featured in"
  return (
    <HoverCard label={hover}>
      <Link href={href} className="print" style={{ "--tape": TAPE[i % 7], "--tilt": `${TILT[i % 5]}deg` } as React.CSSProperties}>
        <span className="drawn print-paper" />
        <svg viewBox="0 0 88 32" aria-hidden="true" className="print-tape"><path d={STRIPS[i % 3]} /><path d={GRAIN[i % 3]} fill="none" strokeWidth="1.6" opacity="0.35" /></svg>
        <svg viewBox="0 0 54 54" aria-hidden="true" className="print-roll"><path d={ROLL} fillRule="evenodd" /><path d={WOUND} fill="none" strokeWidth="1.8" opacity="0.4" /></svg>
        <span className="relative block">
          <span className="card-banner relative block aspect-[13/9] overflow-hidden rounded-md bg-[#e8e3db]"><Image src={banner} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" /></span>
          <span className="drawn print-picture" />
          {/* The gold shape always ends up at 8deg, however its words tilt: there the page's corner shows between two of its points */}
          {sticker && (
            <span className="print-seal" style={{ rotate: `${SEAL_TILT[i % 3]}deg`, "--turn": `${8 - SEAL_TILT[i % 3]}deg` } as React.CSSProperties}>
              <span style={{ fontSize: place && place.length > 8 ? 14.5 : undefined }}>{place && <small>Featured in </small>}{place ?? sticker}</span>
            </span>
          )}
        </span>
        <span className="relative mt-3.5 text-lg leading-snug font-bold"><span className="print-title">{title}</span></span>
        <span className="relative mt-1 text-[15px] leading-snug font-medium">{[...tags].sort().join(", ")}</span>
        <span className="relative mt-2 text-right text-sm text-[#181a18]/65">{sub}</span>
      </Link>
    </HoverCard>
  );
}
