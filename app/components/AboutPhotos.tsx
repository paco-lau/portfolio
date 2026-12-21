import Image from "next/image";
import BuildPiece from "./BuildPiece";

// Bottom print first. Boxes are in % of the collage; `focus` is the part of the photo to keep when it's cropped
const PHOTOS = [
  { src: "/about-me-pic.jpg", alt: "Paco taking a photo of a car window's reflection, with two friends", box: "left-[37%] top-0 w-[61%] h-[42%] rotate-3", focus: "48% 50%" },
  { src: "/about-me-pic-3.jpg", alt: "Paco in a black shirt, taking a mirror photo", box: "left-0 top-[8%] w-[55%] h-[70%] -rotate-3", focus: "50% 45%" },
  { src: "/about-me-pic-2.jpg", alt: "Paco with friends at graduation", box: "left-[33%] top-[56%] w-[67%] h-[44%] rotate-2", focus: "60% 50%" },
];

/** Three printed photos dropped in a loose pile, one after another; each lifts a little on hover. */
export default function AboutPhotos() {
  return (
    // On wide screens it reaches up beside the heading, except on short ones, where that would put it under the navbar
    <div className="w-full max-w-sm md:max-w-none md:w-[46%] xl:[@media(min-height:701px)]:-mt-28 shrink-0 mx-auto">
      <BuildPiece id="about-photos" how="deal" delay={0.3} duration={1.3} cursor={false}>
        <ul className="relative aspect-[570/630]">
          {PHOTOS.map(({ src, alt, box, focus }, i) => (
            // The tilt sits on an inner box, since the deal animates the li's own rotation. --n spaces the landings
            <li key={src} className="absolute inset-0 pointer-events-none" style={{ "--n": i * 2.5 } as React.CSSProperties}>
              <div className={`group absolute pointer-events-auto ${box}`}>
                <div className="h-full bg-white p-[3%] pb-[10%] shadow-[0_6px_18px_rgba(24,26,24,0.28)] motion-safe:transition-transform motion-safe:group-hover:-translate-y-2">
                  <div className="relative h-full">
                    <Image src={src} alt={alt} fill loading="eager" sizes="(min-width: 768px) 36vw, 300px" className="object-cover" style={{ objectPosition: focus }} />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </BuildPiece>
    </div>
  );
}
