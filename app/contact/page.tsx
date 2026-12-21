"use client";

import { useState } from "react";
import Image from "next/image";
import mailbox from "../../assets/contact/paco-mailbox.webp";
import Footer from "../components/Footer";
import Arrow from "../components/Arrow";
import BuildPiece from "../components/BuildPiece";

const LINKS = [
  {
    value: "pacolau@berkeley.edu",
    href: "mailto:pacolau@berkeley.edu",
    description: "Click to copy",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 7l10 7 10-7" />
      </svg>
    ),
  },
  {
    value: "View My Resume",
    href: "/RESUME-for-portfolio.pdf",
    description: "View or download my resume",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M9 15h6" />
        <path d="M9 11h1" />
      </svg>
    ),
  },
  {
    value: "linkedin.com/in/pacolau",
    href: "https://www.linkedin.com/in/pacolau/",
    description: "Let's connect professionally",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    value: "github.com/paco-lau",
    href: "https://github.com/paco-lau",
    description: "See what I'm building",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
];

function LinkRow({ value, href, description, icon, isLast }: {
  value: string; href: string; description: string; icon: React.ReactNode; isLast: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [copied, setCopied] = useState(false);
  // Email copies instead of opening a mail app
  const copy = (e: React.MouseEvent) => {
    if (!href.startsWith("mailto:")) return;
    e.preventDefault();
    navigator.clipboard?.writeText(value).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  };

  return (
    <a
      href={href}
      className="group"
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
      onClick={copy}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "block",
        borderTop: "1px solid rgba(255,255,255,0.1)",
        borderBottom: isLast ? "1px solid rgba(255,255,255,0.1)" : undefined,
        cursor: "pointer", textDecoration: "none",
      }}
    >
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "28px 0",
        transform: hovered ? "translateX(8px)" : "translateX(0px)",
        transition: "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)",
      }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <span style={{ color: hovered ? "#7EC8E3" : "rgba(255,255,255,0.4)", transition: "color 0.2s", flexShrink: 0 }}>
          {icon}
        </span>
        <span style={{ color: hovered ? "#7EC8E3" : "white", fontWeight: 600, fontSize: "clamp(1.1rem, 2.5vw, 1.75rem)", letterSpacing: "-0.01em", transition: "color 0.2s" }}>
          {value}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <span className="hidden sm:inline" aria-live="polite" style={{ color: copied ? "#7EC8E3" : "rgba(255,255,255,0.3)", fontSize: 14 }}>{copied ? "Copied to clipboard" : description}</span>
        <Arrow size={22} className="text-white/25 group-hover:text-white/70" />
      </div>
      </div>
    </a>
  );
}

// Only the heading gets a cursor; everything is in place by 1.5s
export default function ContactPage() {

  return (
    <main style={{ backgroundColor: "#F5F0E8", minHeight: "100vh" }}>

      {/* CREAM HEADER */}
      <div style={{ position: "relative" }} className="px-4 sm:px-10 md:px-16 pt-32 pb-6 md:pb-16">
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: "radial-gradient(circle, rgba(24,26,24,0.18) 1.5px, transparent 1.5px)",
          backgroundSize: "36px 36px",
        }} />

        <BuildPiece id="contact-heading" how="type" className="w-fit">
        <h1 style={{ color: "#181a18", fontWeight: 700, lineHeight: 1, letterSpacing: "-0.03em", fontSize: "clamp(2rem, 10vw, 9rem)", position: "relative", margin: 0 }}>
          Get in touch.
        </h1>
        </BuildPiece>

        {/* Hops up from behind the dark card, which covers his legs (the bottom fifth of the drawing).
            On wide screens he stands about 130px after the heading, which is 5.87 times its font size wide */}
        <div className="absolute bottom-0 right-4 sm:right-10 md:right-16 lg:right-auto lg:left-[calc(4rem+min(67.8vw,976px))] translate-y-1/5 w-[28vw] sm:w-[min(21vw,300px)]">
          <BuildPiece id="contact-mailbox" how="hop" delay={0.5} duration={1} cursor={false}>
            <div>
              <div className="cast">
                <Image src={mailbox} alt="Cartoon of Paco smiling and putting a letter in a mailbox" loading="eager" sizes="(min-width: 640px) 21vw, 28vw" className="w-full h-auto" />
              </div>
            </div>
          </BuildPiece>
        </div>
      </div>

      {/* DARK CARD */}
      <div style={{ position: "relative", backgroundColor: "#2a2c2a", borderRadius: "48px 48px 0 0" }}>
        <div className="px-6 sm:px-10 md:px-16 pt-12 md:pt-16">

          <BuildPiece id="contact-text" how="write" delay={0.4} duration={0.7} cursor={false} className="mb-12">
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "clamp(1rem, 1.5vw, 1.15rem)", margin: 0 }}>
              I&apos;m always open to new opportunities, collaborations, or just a good conversation.
            </p>
          </BuildPiece>

          <div>
            {LINKS.map(({ value, href, description, icon }, i) => (
              <BuildPiece key={value} id={`contact-${value}`} how="fold" delay={0.6 + i * 0.1} duration={0.6} cursor={false}>
              <LinkRow
                value={value}
                href={href}
                description={description}
                icon={icon}
                isLast={i === LINKS.length - 1}
              />
              </BuildPiece>
            ))}
          </div>

          <div style={{ height: 128 }} />
        </div>

        <Footer />
      </div>
    </main>
  );
}
