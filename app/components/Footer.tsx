import CtaButton from "./CtaButton";
import CopyEmail from "./CopyEmail";
import HomeLink from "./HomeLink";
import OutlinedHead from "./OutlinedHead";
import Skyline from "./Skyline";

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

const outside = { target: "_blank", rel: "noopener noreferrer" };

const link = "transition-colors hover:text-[#7EC8E3]";
const Links = ({ links, className }: { links: FooterLink[]; className: string }) => links.map(({ href, label, newTab }) => (
  <a key={href} href={href} {...(newTab && outside)} className={`${link} ${className}`}>{label}</a>
));

/** My head and name, the links, and the two places I'm from (Skyline.tsx) */
export default function Footer() {
  return (
    <footer id="contact" className="bg-[#181a18] pt-14 font-sans font-medium text-[#F5F0E8] [--cta-line:#F5F0E8]">
      <div className="flex flex-col justify-between gap-8 px-6 sm:px-10 md:px-16 lg:flex-row">
        <HomeLink className={`${link} group flex items-center gap-[0.2em] self-start whitespace-nowrap text-[clamp(3rem,5vw*var(--zoom-fix),5rem)] leading-[0.9] font-extrabold tracking-[-0.055em]`}>
          <OutlinedHead className="h-[1.05em]" sizes="100px" thick={1.5} />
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

      <div className="relative">
        <Skyline />
        <p className="absolute inset-x-0 bottom-2.5 text-center text-sm">© {new Date().getFullYear()} Paco Lau</p>
      </div>
    </footer>
  );
}
