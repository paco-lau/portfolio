import Image, { type StaticImageData } from "next/image";
import face from "../../assets/about/paco-head.webp";
import ball from "../../assets/footer/ball.webp";
import camera from "../../assets/footer/camera.webp";
import card from "../../assets/footer/card.webp";
import chart from "../../assets/footer/chart.webp";
import pencil from "../../assets/footer/pencil.webp";
import photo from "../../assets/footer/photo.webp";
import pizza from "../../assets/footer/pizza.webp";
import record from "../../assets/footer/record.webp";
import swatches from "../../assets/footer/swatches.webp";
import shelf from "../../assets/about/wall/shelf.webp";
import CtaButton from "./CtaButton";
import CopyEmail from "./CopyEmail";
import HomeLink from "./HomeLink";

type FooterLink = { href: string; label: string; newTab?: boolean };

const pages: FooterLink[] = [
  { href: "/about", label: "About" },
  { href: "/data", label: "Data" },
  { href: "/design", label: "Design" },
  { href: "/photography", label: "Photography" },
  { href: "/contact", label: "Contact" },
];

const elsewhere: FooterLink[] = [
  { href: "/RESUME-for-portfolio.pdf", label: "Résumé", newTab: true },
  { href: "https://www.linkedin.com/in/pacolau/", label: "LinkedIn", newTab: true },
  { href: "https://github.com/paco-lau", label: "GitHub", newTab: true },
];

// What's on the shelf, left to right. Phones only have room for some of it
const things: [src: StaticImageData, wideOnly?: boolean][] = [[record], [photo, true], [camera], [ball], [pencil, true], [swatches], [pizza], [chart, true], [card, true]];

const outside = { target: "_blank", rel: "noopener noreferrer" };

const link = "transition-colors hover:text-[#7EC8E3]";
const Links = ({ links, className }: { links: FooterLink[]; className: string }) => links.map(({ href, label, newTab }) => (
  <a key={href} href={href} {...(newTab && outside)} className={`${link} ${className}`}>{label}</a>
));

/** My head and name, the links, and my things on the wooden shelf from About. They hop when hovered (CastHops) */
export default function Footer() {
  return (
    <footer id="contact" className="bg-[#181a18] px-6 pt-14 pb-8 font-sans font-medium text-[#F5F0E8] [--cta-line:#F5F0E8] sm:px-10 md:px-16">
      <div className="flex flex-col justify-between gap-8 lg:flex-row">
        <HomeLink className={`${link} flex items-center gap-[0.2em] self-start whitespace-nowrap text-[clamp(3rem,5vw*var(--zoom-fix),5rem)] leading-[0.9] font-extrabold tracking-[-0.055em]`}>
          {/* The outline keeps my dark hair from disappearing, like in the navbar, and turns blue with my name */}
          <Image src={face} alt="" sizes="100px" className="h-[1.05em] w-auto" style={{ color: "inherit", filter: ["1.5px 0", "-1.5px 0", "0 1.5px", "0 -1.5px"].map(o => `drop-shadow(${o} 0 currentColor)`).join(" ") }} />
          Paco Lau
        </HomeLink>
        <div className="flex flex-col gap-4 sm:text-lg lg:items-end">
          <div className="flex flex-wrap gap-x-6 gap-y-3 sm:gap-x-8"><Links links={pages} className="" /></div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-8">
            <CopyEmail email="pacolau@berkeley.edu" className={`${link} text-[#F5F0E8]/65`} />
            <Links links={elsewhere} className="text-[#F5F0E8]/65" />
            <CtaButton href="/contact#book">Book a time</CtaButton>
          </div>
        </div>
      </div>

      {/* --u: one pixel of the drawings, which were made for a 1504px wide page (2.5 to a pixel). The shelf stretches between its two brackets */}
      <div aria-hidden="true" className="mt-16 [--u:calc(100vw/860)] md:[--u:min(1.25px,100vw/1504)]">
        <div className="relative flex items-end justify-between px-[calc(var(--u)*32)]">
          {things.map(([src, wideOnly]) => (
            <div key={src.src} className={`cast ${wideOnly ? "max-md:hidden" : ""}`}>
              <Image src={src} alt="" sizes="200px" className="h-auto" style={{ width: `calc(var(--u) * ${src.width / 2.5})` }} />
            </div>
          ))}
        </div>
        <div className="-mx-1 -mt-[calc(var(--u)*7)] h-[calc(var(--u)*61)]" style={{ borderStyle: "solid", borderWidth: 0, borderImage: `url(${shelf.src}) 0 139 fill / 0 calc(var(--u) * 62) stretch` }} />
      </div>

      <p className="mt-6 text-[15px] text-[#F5F0E8]/55">© {new Date().getFullYear()} Paco Lau</p>
    </footer>
  );
}
