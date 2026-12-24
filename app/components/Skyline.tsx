import Image from "next/image";
import bay from "../../assets/footer/skyline-bay-area.webp";
import hongKong from "../../assets/footer/skyline-hong-kong.webp";
import plane from "../../assets/footer/paper-plane.webp";
import sea from "../../assets/footer/sea.webp";
import star from "../../assets/footer/star.webp";
import burst from "../../assets/footer/star-burst.webp";
import dot from "../../assets/footer/star-dot.webp";
import blue from "../../assets/footer/star-sparkle-blue.webp";
import sparkle from "../../assets/footer/star-sparkle.webp";
import sun from "../../assets/footer/sun.webp";

const ROUTE = "M470 200C560 40 860 -10 1030 130"; // from behind one skyline to behind the other
// Each kind of star, and where: x, y, size, tilt. The plane flies over the ones in its way
const STARS: [{ src: string }, number[][]][] = [
  [star, [[88, 78, 28, -8], [300, 24, 22, 10], [522, 88, 26, 14], [770, 34, 26, -10], [838, 126, 20, -10], [1100, 32, 26, -14], [1366, 54, 22, 12]]],
  [sparkle, [[182, 48, 30, 4], [402, 122, 22, -6], [618, 190, 24, 8], [688, 66, 26, -6], [1008, 28, 24, -4], [1252, 34, 30, 6], [1370, 160, 20, 0]]],
  [blue, [[74, 138, 20, 5], [452, 42, 24, -8], [806, 236, 22, 4], [872, 72, 24, -6], [1190, 74, 22, 10]]],
  [burst, [[246, 58, 16, 0], [608, 22, 18, 12], [796, 178, 16, 5], [838, 20, 16, 8], [930, 14, 18, -8], [1312, 26, 16, 0]]],
  [dot, [[134, 118, 8], [128, 22, 7], [372, 66, 8], [558, 40, 7], [636, 252, 8], [584, 116, 7], [650, 124, 7], [666, 22, 8], [728, 98, 8], [734, 16, 6], [812, 78, 7], [904, 122, 7], [766, 268, 7], [852, 190, 7], [1058, 66, 8], [1160, 18, 7], [1190, 128, 7], [1290, 86, 7], [1378, 106, 8]]],
];

// Both cities and the sun come up together as the page lifts off the footer, which sets `--rise` (FooterCurtain)
const RISE = "[translate:0_calc((1-var(--rise,1))*105%)] motion-reduce:[translate:none]";

/** The end of the footer: Hong Kong and the Bay Area at night, with a paper plane flying back and forth between them (.commute in globals.css). It turns around behind the buildings, out of sight. */
export default function Skyline() {
  return (
    <div aria-hidden="true" className="mt-10 overflow-x-clip">
      {/* Phones cut off the empty sides, so the cities are bigger. Nothing moves while it's off the screen */}
      <div className="relative left-1/2 aspect-[1440/310] w-[108vw] max-w-[1500px] -translate-x-1/2 [content-visibility:auto] sm:w-full">
        <svg viewBox="0 0 1440 310" className="absolute inset-0 size-full">
          {STARS.map(([{ src }, spots]) => spots.map(([x, y, size, tilt = 0]) => <image key={x} href={src} width={size} height={size} transform={`translate(${x} ${y}) rotate(${tilt}) translate(${-size / 2} ${-size / 2})`} />))}
          <image href={sun.src} x="676" y="144" width="88" height="88" className="[transform-box:fill-box] [translate:0_calc((1-var(--rise,1))*220%)] motion-reduce:[translate:none]" />
          <g className="commute" style={{ offsetPath: `path("${ROUTE}")` }}>
            <image href={plane.src} x="-39" y="-29" width="78" height="58" className="max-sm:scale-[1.8]" />
          </g>
        </svg>
        <Image src={hongKong} alt="" sizes="(width < 40rem) 40vw, 540px" className={`absolute bottom-0 left-[4%] h-auto w-[36%] ${RISE}`} />
        <Image src={bay} alt="" sizes="(width < 40rem) 40vw, 540px" className={`absolute right-[4%] bottom-0 h-auto w-[36%] ${RISE}`} />
      </div>
      <div className="relative -mt-5 h-28 bg-[length:576px_112px] bg-repeat-x" style={{ backgroundImage: `url(${sea.src})` }} />
    </div>
  );
}
