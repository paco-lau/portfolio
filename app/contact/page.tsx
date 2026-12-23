"use client";

import { useState } from "react";
import Image from "next/image";
import emailIcon from "../../assets/contact/icons/email.webp";
import githubIcon from "../../assets/contact/icons/github.webp";
import linkedinIcon from "../../assets/contact/icons/linkedin.webp";
import resumeIcon from "../../assets/contact/icons/resume.webp";
import Footer from "../components/Footer";
import BuildPiece from "../components/BuildPiece";
import MailHeader from "./MailHeader";
import WallCalendar from "./WallCalendar";

// `hover` is what the cursor says, with the eyes if `eye`
const LINKS = [
  {
    name: "Email", value: "pacolau@berkeley.edu", href: "mailto:pacolau@berkeley.edu", hover: "Copy",
    icon: emailIcon,
  },
  {
    name: "Résumé", value: "View or download", href: "/RESUME-for-portfolio.pdf", hover: "View", eye: true,
    icon: resumeIcon,
  },
  {
    name: "LinkedIn", value: "in/pacolau", href: "https://www.linkedin.com/in/pacolau/", hover: "Connect",
    icon: linkedinIcon,
  },
  {
    name: "GitHub", value: "paco-lau", href: "https://github.com/paco-lau", hover: "Explore", eye: true,
    icon: githubIcon,
  },
];

function ContactLink({ name, value, href, hover, eye, icon }: typeof LINKS[number]) {
  const [copied, setCopied] = useState(false);
  const mail = href.startsWith("mailto:");
  // Email copies instead of opening a mail app
  const copy = (e: React.MouseEvent) => {
    if (!mail || !navigator.clipboard) return;
    e.preventDefault();
    navigator.clipboard.writeText(value).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  };

  return (
    <a href={href} onClick={copy} data-cursor={copied ? "Copied!" : hover} data-cursor-eye={eye} {...(!mail && { target: "_blank", rel: "noopener noreferrer" })} className="cast group flex w-fit items-center gap-5">
      <Image src={icon} alt="" sizes="88px" className="w-18 shrink-0 -m-1 sm:w-22" />
      <span className="transition-colors group-hover:text-[#7EC8E3]">
        <span className="block text-2xl leading-tight font-bold tracking-[-0.02em] sm:text-3xl">{name}</span>
        <span aria-live="polite" className="mt-1 block opacity-65">{copied ? "Copied" : value}</span>
      </span>
    </a>
  );
}

// A bird brings the title (2s) and I post its letter (4s); everything else is in place by 1.6s
export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E8] font-sans">
      {/* Padded so the title's letters are midway between the menu and the card */}
      <div className="relative px-4 sm:px-10 md:px-16 pt-29 pb-9 sm:pt-32 sm:pb-12 md:pb-[57px]">
        <MailHeader />
      </div>

      <div className="relative rounded-t-[48px] bg-[#2a2c2a] text-[#F5F0E8]">
        <div className="grid gap-14 px-6 pt-12 pb-20 sm:px-10 md:px-16 md:pt-16 md:pb-24 xl:grid-cols-[1fr_1.35fr] xl:gap-16">
          <div id="book" className="scroll-mt-28 xl:order-1"><WallCalendar /></div>

          <div className="flex flex-col">
            <BuildPiece id="contact-text" how="write" delay={0.4} duration={0.7} cursor={false}>
              <p className="text-2xl leading-snug font-semibold tracking-[-0.02em] sm:text-3xl">I&apos;m always open to new opportunities, collaborations, or just a good conversation.</p>
            </BuildPiece>
            <BuildPiece id="contact-links" how="folds" delay={0.4} duration={1.2} cursor={false} className="mt-12 xl:mt-9 [&>.piece-content]:grid [&>.piece-content]:gap-8 md:max-xl:[&>.piece-content]:grid-cols-2">
              {LINKS.map(link => <ContactLink key={link.name} {...link} />)}
            </BuildPiece>
          </div>
        </div>

        <Footer />
      </div>
    </main>
  );
}
