import Image, { type StaticImageData } from "next/image";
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

export const SCHEDULE = "https://calendar.app.google/yVayt8TpRHXoGxfg9"; // Google Calendar booking page

type FooterLink = { href: string; label: string; newTab?: boolean };

const pages: FooterLink[] = [
  { href: "/about", label: "About" },
  { href: "/data", label: "Data" },
  { href: "/design", label: "Design" },
  { href: "/photography", label: "Photography" },
  { href: "/contact", label: "Contact" },
];

const elsewhere: FooterLink[] = [
  { href: "mailto:pacolau@berkeley.edu", label: "Email" },
  { href: "/RESUME-for-portfolio.pdf", label: "Resume", newTab: true },
  { href: "https://www.linkedin.com/in/pacolau/", label: "LinkedIn", newTab: true },
  { href: "https://github.com/paco-lau", label: "GitHub", newTab: true },
];

// What's on the shelf, left to right. Phones only have room for some of it
const things: [src: StaticImageData, wideOnly?: boolean][] = [[record], [photo, true], [camera], [ball], [pencil, true], [swatches], [pizza], [chart, true], [card, true]];

const outside = { target: "_blank", rel: "noopener noreferrer" };

const Links = ({ links, className }: { links: FooterLink[]; className: string }) => links.map(({ href, label, newTab }) => (
  <a key={href} href={href} {...(newTab && outside)} className={`transition-colors hover:text-[#7EC8E3] ${className}`}>{label}</a>
));

/** My name, the links, and my things on the wooden shelf from About. They hop when hovered (CastHops) */
export default function Footer() {
  return (
    <footer id="contact" className="bg-[#181a18] px-6 pt-14 pb-8 font-sans font-medium text-[#F5F0E8] sm:px-10 md:px-16">
      <div className="flex flex-col justify-between gap-8 lg:flex-row">
        <p className="text-[clamp(3rem,5vw,5rem)] leading-[0.9] font-extrabold tracking-[-0.055em]">Paco Lau</p>
        <div className="flex flex-col gap-4 sm:text-lg lg:items-end">
          <div className="flex flex-wrap gap-x-6 gap-y-3 sm:gap-x-8"><Links links={pages} className="" /></div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-8">
            <Links links={elsewhere} className="text-[#F5F0E8]/65" />
            <a href={SCHEDULE} {...outside} className="rounded-full bg-[#7EC8E3] px-5.5 py-2.5 text-base leading-snug font-bold text-[#181a18] transition-colors hover:bg-[#F5F0E8]">Book a time</a>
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

      <p className="mt-6 text-[15px] text-[#F5F0E8]/55 sm:text-right">© {new Date().getFullYear()} Paco Lau</p>
    </footer>
  );
}
