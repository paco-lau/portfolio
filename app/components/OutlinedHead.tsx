import Image from "next/image";
import face from "../../assets/about/paco-head.webp";

/** My head beside my name, with an outline so my dark hair shows on dark backgrounds, that turns blue when the link around it (`group`) is hovered. `outline` is how much of it shows: none on the light navbar.
 *  The outlines are copies behind the head that only fade: changing a filter on the head itself makes it flicker.
 *  The head has a layer of its own and is never drawn late (`sync`), so it can't blink out while they change. */
export default function OutlinedHead({ className, sizes, thick, outline = 1 }: { className: string; sizes: string; thick: number; outline?: number }) {
  const copy = (color: string, look = "") => (
    <Image src={face} alt="" loading="eager" sizes={sizes} className={`absolute inset-0 size-full ${look}`} style={{ filter: [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, y]) => `drop-shadow(${x * thick}px ${y * thick}px 0 ${color})`).join(" ") }} />
  );
  return (
    <span className={`relative block shrink-0 ${className}`} style={{ aspectRatio: `${face.width} / ${face.height}` }}>
      <span className="absolute inset-0" style={{ opacity: outline }}>
        {copy("#F5F0E8")}
        {copy("#7EC8E3", "opacity-0 transition-opacity duration-200 will-change-[opacity] group-hover:opacity-100")}
      </span>
      <Image src={face} alt="" loading="eager" decoding="sync" sizes={sizes} className="absolute inset-0 size-full will-change-transform" />
    </span>
  );
}
