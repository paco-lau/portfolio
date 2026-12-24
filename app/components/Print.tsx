import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import HoverCard from "./HoverCard";

const [RED, YELLOW, BLUE] = ["#DE5C4E", "#F2BE45", "#7EC8E3"];
const TAPE = [RED, YELLOW, BLUE, YELLOW, BLUE, RED, BLUE], TILT = [-0.8, 0.6, -0.5, 0.9, -0.7], SEAL_TILT = [-13, 10, -4]; // mixed up, so rows and columns have no order; never red third: on Home that one is right on my nose. Degrees, one more than fits a row or two, so no column lines up

/** A project as a print, taped up a little crooked. Hovering straightens it and runs a marker under its title (`.print` in globals.css).
 *  `sticker` is written on a gold seal on the picture's corner, and `hover` is what the cursor says */
export default function Print({ href, title, sub, banner, tags, sticker, hover, i }: { href: string; title: string; sub: string; banner: StaticImageData; tags: string[]; sticker?: string; hover: string; i: number }) {
  const place = sticker?.split("Featured in ")[1]; // goes under a smaller "Featured in"
  return (
    <HoverCard label={hover}>
      <Link href={href} className="print" style={{ "--tape": TAPE[i % 7], "--tilt": `${TILT[i % 5]}deg` } as React.CSSProperties}>
        <span className="drawn print-paper" />
        <span className="print-tape" />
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
