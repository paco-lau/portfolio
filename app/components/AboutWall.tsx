import Image, { type StaticImageData } from "next/image";
import cal from "../../assets/about/wall/paco-cal.webp";
import pokemon from "../../assets/about/wall/paco-pokemon.webp";
import tennis from "../../assets/about/wall/paco-tennis.webp";
import pizza from "../../assets/about/paco-pizza.webp";
import blueFrame from "../../assets/about/wall/frame-blue.webp";
import navyFrame from "../../assets/about/wall/frame-navy.webp";
import deepBlueFrame from "../../assets/about/wall/frame-deep-blue.webp";
import woodFrame from "../../assets/about/wall/frame-wood.webp";
import shelf from "../../assets/about/wall/shelf.webp";
import BuildPiece from "./BuildPiece";
import RecordShelf from "./RecordShelf";
import Swing from "./Swing";

// The wall is laid out as if it were this big, then scales with the page
const WIDE = 570, TALL = 640;
const spot = (x: number, y: number, w: number, h: number) => ({ left: `${x / WIDE * 100}%`, top: `${y / TALL * 100}%`, width: `${w / WIDE * 100}%`, height: `${h / TALL * 100}%` });
const sizes = (w: number) => `(min-width: 768px) ${Math.ceil(w / WIDE * 46)}vw, ${Math.ceil(w / WIDE * 384)}px`;

// `hover` is what the cursor says. `turn` scatters when things go up, in tenths of a second. x, y and size of the frame itself, drawn at `scale`; `focus` is the part of the photo to keep when it's cropped
const FRAMES = [
  { src: "/about-me-pic.jpg", hover: "American West Road Trip: Visiting Santa Barbara!", alt: "Paco taking a photo of a car window's reflection, with two friends", frame: navyFrame, turn: 2, x: 4, y: 22, w: 272, h: 186, scale: 1, focus: "48% 50%" },
  { src: "/about-panda.jpg", hover: "Seeing the Red Pandas in Chengdu, China!", alt: "Paco in front of a hedge, with a red panda on a branch behind", frame: woodFrame, turn: 6.5, x: 311, y: 268, w: 166, h: 194, scale: 0.72, focus: "50% 100%" },
  { src: "/about-professional.jpg", hover: "My Professional Headshot!", alt: "Headshot of Paco in a navy suit and white shirt, in front of a stone building", frame: deepBlueFrame, turn: 5, x: 446, y: 268, w: 166, h: 194, scale: 0.72, focus: "50% 0%" },
  { src: "/about-friends.jpg", hover: "SF with Friends!", alt: "Paco with friends on a boat at night, city lights behind", frame: blueFrame, turn: 4.5, x: 4, y: 452, w: 272, h: 186, scale: 1, focus: "50% 100%" },
];

// Where each shelf's top left corner is, and who stands on it: [drawing, description, how far along, width, seconds after the shelf's `fill`, name the text calls it by, what the cursor says, link if it opens one]
const SHELVES: { x: number; y: number; turn: number; fill: number; cast?: [StaticImageData, string, number, number, number, string, string, string?][] }[] = [
  { x: 308, y: 196, turn: 0, fill: 0.75, cast: [[cal, "Cartoon of Paco in a Cal cap and sweater, waving a Cal pennant", 12, 132, 0.4, "cal", "Go Bears!"], [pizza, "Cartoon of Paco eating a slice of pizza", 158, 90, 0, "pizza", "Artichoke Basille's Pizza", "https://www.artichokepizza.com"]] },
  { x: 0, y: 404, turn: 1, fill: 0.8, cast: [[tennis, "Cartoon of Paco dressed for tennis, with a racket and ball", 22, 84, 0.15, "tennis", "Tennis!"], [pokemon, "Cartoon of Paco holding a Poké Ball and Pokémon cards", 130, 118, 0, "pokemon", "I ♥ Pokémon"]] },
  { x: 308, y: 604, turn: 0.5, fill: 0.75 }, // the record player
];
const ROOM = 180; // above each shelf, for who stands on it

/** A wall of framed photos and shelves. Everything goes up at scattered times while the title plays, each shelf just before the drawings that hop up from behind it. They all start together, once the wall shows, so none are still missing further down on phones. */
export default function AboutWall() {
  return (
    // On wide screens it reaches up beside the heading, except on short ones, where that would put it under the navbar
    <div data-wall className="relative w-full max-w-sm md:max-w-none md:w-[46%] xl:[@media(min-height:701px)]:-mt-28 shrink-0 mx-auto">
      <BuildPiece id="about-wall" how="deal" delay={0.3} duration={1.5} cursor={false}>
        <ul className="relative aspect-[570/640]">
          {FRAMES.map(({ src, hover, alt, frame, x, y, w, h, scale, focus, turn }) => (
            <li key={src} data-cursor={hover} className="absolute" style={{ ...spot(x - 8 * scale, y - 22 * scale, (w + 16) * scale, (h + 34) * scale), "--n": turn } as React.CSSProperties}>
              <Swing>
                <div className="absolute" style={{ left: `${27 / (w + 16) * 100}%`, right: `${27 / (w + 16) * 100}%`, top: `${41 / (h + 34) * 100}%`, bottom: `${31 / (h + 34) * 100}%` }}>
                  <Image src={src} alt={alt} fill loading="eager" sizes={sizes(w * scale)} className="object-cover" style={{ objectPosition: focus }} />
                </div>
                <Image src={frame} alt="" fill loading="eager" sizes={sizes(w * scale)} />
              </Swing>
            </li>
          ))}
          {SHELVES.map(({ x, y, turn }) => (
            <li key={y} className="absolute" style={{ ...spot(x - 6, y - 6, 274, 46), "--n": turn } as React.CSSProperties}><Image src={shelf} alt="" fill loading="eager" sizes={sizes(274)} /></li>
          ))}
        </ul>
      </BuildPiece>

      {SHELVES.map(({ x, y, fill, cast }, i) => (
        <div key={y} className="absolute pointer-events-none" style={{ ...spot(x, y - ROOM + 3, 262, ROOM), "--hop": i ? "0.55s" : "0.8s" } as React.CSSProperties}>
          {cast ? (
            <BuildPiece id={`about-shelf-${y}`} how="hop" watch="[data-wall]" delay={fill} duration={i ? 0.8 : 1.4} cursor={false}>
              {/* Hides only what is below the shelf, so nobody loses the top of their head when they hop */}
              <div className="relative [clip-path:inset(-100px_-100px_0)] aspect-[262/180]">
                {cast.map(([src, alt, along, w, after, name, says, href]) => {
                  const Tag = href ? "a" : "div";
                  return (
                    <Tag key={alt} {...(href && { href, target: "_blank", rel: "noopener noreferrer" })} data-cast={name} data-cursor={says} className="cast block absolute bottom-0 pointer-events-auto" style={{ left: `${along / 262 * 100}%`, width: `${w / 262 * 100}%`, animationDelay: `calc(var(--delay) + ${after}s)` }}>
                      <Image src={src} alt={alt} loading="eager" sizes={sizes(w)} className="w-full h-auto" />
                    </Tag>
                  );
                })}
              </div>
            </BuildPiece>
          ) : <RecordShelf delay={fill} />}
        </div>
      ))}
    </div>
  );
}
