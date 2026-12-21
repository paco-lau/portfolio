import Image from "next/image";
import standing from "../../assets/about/paco-standing.webp";
import camera from "../../assets/about/paco-camera.webp";
import pizza from "../../assets/about/paco-pizza.webp";
import BuildPiece from "./BuildPiece";

export const CAST = [
  { src: standing, alt: "Cartoon of Paco standing in a blue shirt" },
  { src: camera, alt: "Cartoon of Paco taking a photo" },
  { src: pizza, alt: "Cartoon of Paco eating a big slice of pizza" },
];

/** Three drawings of me standing on the edge of the dark card below: they hop up from behind it, and hop again on hover. */
export default function AboutCast() {
  return (
    // Overlaps the card by 6px so the feet sit on it; the clip hides them until they rise past its edge
    <div className="relative z-10 -mb-1.5 pt-8 w-full max-w-sm md:max-w-none md:w-[46%] shrink-0 mx-auto overflow-clip">
      <BuildPiece id="about-cast" how="hop" delay={0.5} duration={1.2} cursor={false}>
        <div className="flex items-end">
          {CAST.map(({ src, alt }) => (
            // Widths in proportion to each drawing, so all three come out the same height
            <div key={alt} className="cast min-w-0" style={{ flex: src.width / src.height }}>
              <Image src={src} alt={alt} loading="eager" sizes="(min-width: 768px) 17vw, 130px" className="w-full h-auto" />
            </div>
          ))}
        </div>
      </BuildPiece>
    </div>
  );
}
