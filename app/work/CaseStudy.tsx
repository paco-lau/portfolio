"use client";

import CtaButton from "../components/CtaButton";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import { motion, useInView } from "framer-motion";
import ProjectGridCard from "../components/ProjectGridCard";
import { projects, DATA_FILTERS, DESIGN_CATEGORIES, type Project } from "../lib/projects";

// Building blocks shared by the case-study pages under app/work/.

export const ease = [0.22, 1, 0.36, 1] as const;

export const SECTIONS = [
  { id: "role", label: "My Role" },
  { id: "research", label: "Research" },
  { id: "design", label: "Design &\nIteration" },
  { id: "final", label: "Final\nProduct" },
];

export function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div className="rounded-2xl p-6" style={{ backgroundColor: "#e8e3db", ...style }}>
      {children}
    </div>
  );
}

/** Role / Team lines under a case study's hero title. */
export function HeroMeta({ role, team }: { role: string; team?: string | string[] }) {
  // each label is one value line tall (h-6 = 16px × 1.5), so it centres on the first line;
  // row spacing is padding, not gap, so the divider line between the columns stays unbroken
  return (
    <dl className="font-sans grid grid-cols-[auto_1fr] items-start gap-x-6 mt-8 text-[#181a18]">
      <dt className="h-6 my-1 flex items-center text-sm font-medium text-[#181a18]/50">Role</dt>
      <dd className="border-l border-[#181a18]/20 pl-6 py-1">{role}</dd>
      {team && <>
        <dt className="h-6 my-1 flex items-center text-sm font-medium text-[#181a18]/50">Team</dt>
        <dd className="border-l border-[#181a18]/20 pl-6 py-1">{[team].flat().map(t => <span key={t} className="block">{t}</span>)}</dd>
      </>}
    </dl>
  );
}

/** "View on GitHub" for the case-study hero, in the site's light-blue button style, or outlined when it's the `secondary` button. */
export function GithubLink({ href, secondary }: { href: string; secondary?: boolean }) {
  return (
    <div className="mt-8">
      <CtaButton href={href} newTab secondary={secondary}>
        <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
        </svg>
        View on GitHub
      </CtaButton>
    </div>
  );
}

/** Case-study hero: badge, title, role/team on the left; banner over a slow accent glow on the right. */
export function CaseStudyHero({ badge, title, role, team, banner, accent, badgeText = "#F5F0E8", github }: {
  badge: string; title: string; role: string; team?: string | string[];
  banner: StaticImageData; accent: string; badgeText?: string; github?: string;
}) {
  return (
    <section
      // grows past one screen when the content is taller; the padding clears the navbar
      className="relative w-full min-h-screen pt-24 pb-12 lg:pb-24 flex items-center overflow-hidden"
      style={{
        backgroundColor: "#F5F0E8",
      }}
    >
      <div className="relative w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pl-4 sm:pl-8 md:pl-12 lg:pl-16 pr-4 sm:pr-8 md:pr-32 lg:pr-48">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
          <span
            className="font-sans inline-block"
            style={{ fontSize: "14px", fontWeight: 600, padding: "6px 16px", borderRadius: "999px", backgroundColor: accent, color: badgeText }}
          >
            {badge}
          </span>
          <h1 className="font-bold mt-6" style={{ fontSize: "clamp(2.25rem, 5.5vw * var(--zoom-fix), 4.5rem)", lineHeight: 1.08, color: "#181a18" }}>{title}</h1>
          <HeroMeta role={role} team={team} />
          {github && <GithubLink href={github} />}
        </motion.div>

        <div className="relative">
          <motion.div
            className="absolute pointer-events-none rounded-full"
            style={{
              width: 1040, height: 680, left: "50%", top: "50%", marginLeft: -520, marginTop: -340, zIndex: 0,
              background: `radial-gradient(ellipse, ${accent}59 0%, ${accent}1a 45%, transparent 70%)`,
            }}
            animate={{ scale: [1, 1.08, 0.95, 1] }}
            transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="relative rounded-2xl overflow-hidden shadow-2xl"
            style={{ zIndex: 1 }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
          >
            <Image src={banner} alt={title} priority className="w-full h-auto" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** Case-study header that fills the first screen in the project's color: title and one-line answer, a visual beside them, facts along the bottom. */
export function StoryHero({ ref, bg, dark = false, logo, kicker, title, tagline, visual, facts, children }: {
  ref?: React.Ref<HTMLElement>; bg: string; dark?: boolean; logo: StaticImageData; kicker: string; title: string; tagline?: string;
  visual: React.ReactNode; facts: [label: string, value: string][];
  /** buttons */
  children?: React.ReactNode;
}) {
  const rise = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } });
  return (
    // the padding clears the navbar
    <section id="overview" ref={ref} className="min-h-screen flex flex-col justify-center gap-10 pt-28 pb-12 pl-4 sm:pl-8 md:pl-12 lg:pl-16 pr-4 sm:pr-8 md:pr-32 lg:pr-48" style={{ backgroundColor: bg, color: dark ? "#F5F0E8" : "#181a18", ...(dark && { "--cta-line": "#F5F0E8" }) } as React.CSSProperties}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div {...rise(0)}>
          <div className="flex items-center gap-3">
            <Image src={logo} alt="" loading="eager" sizes="48px" className="size-10 md:size-12 object-contain" />
            <p className="font-sans text-lg opacity-80">{kicker}</p>
          </div>
          <h1 className="font-bold mt-5" style={{ fontSize: "clamp(2.5rem, 5.2vw * var(--zoom-fix), 5.25rem)", lineHeight: 1.02, letterSpacing: "-0.03em" }}>{title}</h1>
          {tagline && <p className="font-sans mt-5 max-w-[40ch]" style={{ fontSize: "clamp(1.15rem, 1.8vw * var(--zoom-fix), 1.5rem)", lineHeight: 1.4 }}>{tagline}</p>}
          <div className="flex flex-wrap gap-x-4 [&>div]:mt-6">{children}</div>
        </motion.div>
        <motion.div {...rise(0.1)}>{visual}</motion.div>
      </div>
      <dl className="font-sans grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-4">
        {facts.map(([label, value]) => (
          <div key={label} className="border-t border-current/35 pt-3">
            <dt className="text-sm opacity-80">{label}</dt>
            <dd className="mt-1 text-[17px] leading-snug">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// ---- Page building blocks: section layout, type, charts and lists. `accent` is the page's color. ----

export const pad = "pl-4 sm:pl-8 md:pl-12 lg:pl-16 pr-4 sm:pr-8 md:pr-32 lg:pr-48 py-10 md:py-12";
// long enough for two lines, short enough to read comfortably
export const lead: React.CSSProperties = { fontSize: "clamp(1.15rem, 1.8vw * var(--zoom-fix), 1.5rem)", lineHeight: 1.45, color: "#181a18", maxWidth: "70ch" };
export const small: React.CSSProperties = { fontSize: "15px", color: "rgba(24,26,24,0.65)", lineHeight: 1.6 };

/** Section heading with a hairline running to the right edge. */
export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-6 after:content-[''] after:flex-1 after:h-px after:bg-[#181a18]/20 font-bold mb-6" style={{ fontSize: "clamp(2rem, 5vw * var(--zoom-fix), 4rem)" }}>
      {children}
    </h2>
  );
}

/** A full-width section with its own background. */
export function Band({ id, ref, title, bg = "#F5F0E8", color = "#181a18", children }: {
  id: string; ref: React.Ref<HTMLElement>; title: string; bg?: string; color?: string; children: React.ReactNode;
}) {
  return (
    <section id={id} ref={ref} className={`${pad} md:!py-20 space-y-10`} style={{ backgroundColor: bg, color }}>
      <FadeIn>
        <h2 className="flex items-center gap-6 after:content-[''] after:flex-1 after:h-px after:bg-current after:opacity-25 font-bold" style={{ fontSize: "clamp(2rem, 5vw * var(--zoom-fix), 4rem)", lineHeight: 1.1 }}>{title}</h2>
      </FadeIn>
      {children}
    </section>
  );
}

/** The point a section makes, right under its title. Under about 60 characters fits on one line from 1024px up; no period at the end. */
export function Claim({ children }: { children: React.ReactNode }) {
  return <h3 className="font-bold" style={{ fontSize: "clamp(1.35rem, 2.3vw * var(--zoom-fix), 2.1rem)", lineHeight: 1.18 }}>{children}</h3>;
}

/** Short title with a line or two under it; `rule` draws a line of that color on top. */
export function Point({ title, rule, children }: { title: string; rule?: string; children: React.ReactNode }) {
  return (
    <div className="font-sans" style={rule ? { borderTop: `2px solid ${rule}`, paddingTop: "16px" } : undefined}>
      <h4 className="font-bold mb-2" style={{ fontSize: "20px", lineHeight: 1.25 }}>{title}</h4>
      <div style={{ fontSize: "17px", lineHeight: 1.55 }}>{children}</div>
    </div>
  );
}

/** Smaller heading inside a section. */
export const SubTitle = ({ children }: { children: React.ReactNode }) => <h4 className="font-bold mb-4" style={{ fontSize: "26px", lineHeight: 1.2 }}>{children}</h4>;

/** A screenshot with a soft frame. */
export function Shot({ src, alt, className = "", sizes = "(min-width: 1024px) 50vw, 95vw", eager = false }: { src: StaticImageData; alt: string; className?: string; sizes?: string; eager?: boolean }) {
  return (
    <div className={`rounded-2xl overflow-hidden shadow-lg ${className}`}>
      <Image src={src} alt={alt} sizes={sizes} loading={eager ? "eager" : "lazy"} className="w-full h-auto block" />
    </div>
  );
}

/** Results as a row of cards, each led by a big number; the first is filled with `bg`, the rest with `cardBg` (for sections that are already sand). */
export function ResultCards({ bg, cardBg, cards }: { bg: string; cardBg?: string; cards: { n: string; t: string; d: string }[] }) {
  return (
    // [&>div]:h-full lets the fade wrapper, and so the card, fill the row
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans [&>div]:h-full">
      {cards.map((c, i) => (
        <FadeIn key={c.t} delay={i * 0.06}>
          <Card style={{ height: "100%", ...(i === 0 ? { backgroundColor: bg, color: "#F5F0E8" } : cardBg && { backgroundColor: cardBg }) }}>
            <p className="font-bold mb-4" style={{ fontSize: "clamp(3rem, 5vw * var(--zoom-fix), 3.75rem)", lineHeight: 1, letterSpacing: "-0.04em" }}>{c.n}</p>
            <p style={{ fontSize: "17px", lineHeight: 1.55 }}><strong>{c.t}</strong> {c.d}</p>
          </Card>
        </FadeIn>
      ))}
    </div>
  );
}

/** Presentation slides in a frame that scrolls; they live in public/projects/<project>/slides. */
export function SlideDeck({ project, count, width, height, alt }: { project: string; count: number; width: number; height: number; alt: string }) {
  return (
    <FadeIn>
      <p className="font-sans mb-6" style={{ fontSize: "17px" }}>Scroll inside the frame to see all {count}.</p>
      <div tabIndex={0} role="region" aria-label="Presentation slides" className="rounded-2xl shadow-xl overflow-x-hidden overflow-y-auto" style={{ aspectRatio: `${width} / ${height}` }}>
        {Array.from({ length: count }, (_, i) => (
          <Image
            key={i}
            src={`/projects/${project}/slides/slide-${String(i + 1).padStart(2, "0")}.webp`}
            alt={`${alt}, slide ${i + 1}`}
            width={width}
            height={height}
            sizes="(min-width: 1024px) 80vw, 95vw"
            className="w-full h-auto block"
          />
        ))}
      </div>
    </FadeIn>
  );
}

/** "My Impact": a table of what I did and what it led to. */
export function Impact({ ref, claim, rows }: { ref: React.Ref<HTMLElement>; claim: string; rows: [did: string, ledTo: string][] }) {
  return (
    <Band id="impact" ref={ref} title="My Impact" bg="#7EC8E3">
      <FadeIn><Claim>{claim}</Claim></FadeIn>
      <FadeIn>
        <table className="w-full table-fixed text-left font-sans text-[17px] md:text-xl leading-snug [&_:is(th,td)]:align-middle">
          <thead>
            <tr className="border-b-2 border-[#181a18] text-[15px] md:text-base">
              <th scope="col" className="pb-3 font-medium">What I did</th>
              <td className="w-13 md:w-24" />
              <th scope="col" className="pb-3 font-medium">What it led to</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([did, ledTo]) => (
              <tr key={did} className="border-b border-[#181a18]/40">
                <th scope="row" className="py-5 font-bold">{did}</th>
                <td className="py-5"><span className="flex justify-center"><FlowArrow color="#181a18" /></span></td>
                <td className="py-5">{ledTo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </FadeIn>
    </Band>
  );
}

/** [ref, seen]: seen turns true once the element scrolls into view, so charts can assemble then. */
export function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  return [ref, useInView(ref, { once: true, margin: "-80px" })] as const;
}

// Charts animate with CSS transitions; reduced-motion visitors get the finished chart.
const grow = "transition-[width,background-color,transform,opacity] ease-out motion-reduce:transition-none";

/** Bar comparison; the first bar is the highlighted one. `flush` drops the top margin inside a gapped card. */
export function MiniBars({ bars, max, accent, flush = false }: { bars: { label: string; value: number; text: string }[]; max: number; accent: string; flush?: boolean }) {
  const [ref, seen] = useSeen<HTMLUListElement>();
  return (
    <ul ref={ref} className={`space-y-2.5 ${flush ? "" : "mt-5"}`}>
      {bars.map((b, i) => (
        <li key={b.label}>
          <div className="font-sans flex justify-between mb-1" style={{ fontSize: "13px", color: "rgba(24,26,24,0.6)" }}>
            <span>{b.label}</span><span className="font-semibold" style={{ color: "#181a18" }}>{b.text}</span>
          </div>
          <div className="h-2 rounded-full" style={{ backgroundColor: "#d9d3c8" }}>
            <div className={`h-2 rounded-full duration-1000 ${grow}`} style={{ width: seen ? `${(b.value / max) * 100}%` : 0, transitionDelay: `${i * 150}ms`, backgroundColor: i === 0 ? accent : "#B7B2A8" }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** 10×10 grid: `filled` of 100 squares in `on`, the rest in `off`. The filled squares light up one by one. */
export function Waffle({ filled, label, on, off }: { filled: number; label: string; on: string; off: string }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className="grid grid-cols-10 gap-1.5 w-full max-w-[300px] shrink-0" role="img" aria-label={label}>
      {Array.from({ length: 100 }, (_, i) => (
        <span key={i} className={`aspect-square rounded-[3px] duration-300 ${grow}`} style={{ backgroundColor: seen && i < filled ? on : off, transitionDelay: `${i * 45}ms` }} />
      ))}
    </div>
  );
}

/** Right-pointing arrow used to show flow. */
export function FlowArrow({ color }: { color: string }) {
  return (
    <svg width="28" height="14" viewBox="0 0 28 14" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 7h25M20 1l6 6-6 6" />
    </svg>
  );
}

/** Key phrase: bold ink with an accent underline, so a skimmer catches it. */
export function Key({ children, accent }: { children: React.ReactNode; accent: string }) {
  return <strong className="underline underline-offset-4 decoration-2" style={{ color: "#181a18", textDecorationColor: accent }}>{children}</strong>;
}

/** Title on the left, content on the right of a divider line, like the hero's Role/Team block. */
export function Labeled({ title, accent, children, titleWidth = 230 }: { title: string; accent: string; children: React.ReactNode; titleWidth?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[var(--title-w)_1fr] md:items-baseline gap-x-6 gap-y-4" style={{ "--title-w": `${titleWidth}px` } as React.CSSProperties}>
      <p className="font-sans font-bold" style={{ fontSize: "22px", color: accent }}>{title}</p>
      <div className="md:border-l md:pl-6" style={{ borderColor: "rgba(24,26,24,0.2)" }}>{children}</div>
    </div>
  );
}

/** Numbered list with plain accent numbers. */
export function Numbered({ items, accent, size = 16 }: { items: React.ReactNode[]; accent: string; size?: number }) {
  return (
    <ol className="space-y-3">
      {items.map((t, i) => (
        <li key={i} className="font-sans flex gap-3" style={{ ...small, fontSize: `${size}px` }}>
          <span className="font-semibold shrink-0 w-5" style={{ color: accent }}>{i + 1}.</span><span>{t}</span>
        </li>
      ))}
    </ol>
  );
}

export function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function Carousel({ items, aspectRatio, accent, autoPlay }: {
  items: { src: StaticImageData | string; alt: string }[]; aspectRatio: string; accent: string;
  /** ms between slides; pauses on hover and for reduced-motion users */
  autoPlay?: number;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = items.length;
  const go = (i: number) => setIndex((i + total) % total);

  useEffect(() => {
    if (!autoPlay || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setIndex(i => (i + 1) % total), autoPlay);
    return () => clearTimeout(t);
  }, [index, autoPlay, paused, total]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio, backgroundColor: "#F5F0E8" }}>
        <Image src={items[index].src} alt={items[index].alt} fill style={{ objectFit: "contain" }} />
      </div>
      <div className="flex items-center justify-between mt-4">
        <button
          onClick={() => go(index - 1)}
          aria-label="Previous"
          className="flex items-center justify-center rounded-full cursor-pointer"
          style={{ width: 32, height: 32, backgroundColor: "#e8e3db", color: "#181a18" }}
        >
          &#8249;
        </button>
        <div className="flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="rounded-full transition-all duration-300 cursor-pointer"
              style={{ width: i === index ? 20 : 8, height: 8, backgroundColor: i === index ? accent : "#B7B2A8" }}
            />
          ))}
        </div>
        <button
          onClick={() => go(index + 1)}
          aria-label="Next"
          className="flex items-center justify-center rounded-full cursor-pointer"
          style={{ width: 32, height: 32, backgroundColor: "#e8e3db", color: "#181a18" }}
        >
          &#8250;
        </button>
      </div>
    </div>
  );
}

// Each card shows the tags of the tab it lives on (design unless data-only),
// and is marked featured if it's that tab's pinned pick (see /design and /data).
const FEATURED = { data: "12", design: "05" };
const isDesign = (p: Project) => p.categories.some(c => DESIGN_CATEGORIES.includes(c));
const asOnTab = (p: Project) => {
  const design = isDesign(p);
  const tab = design ? DESIGN_CATEGORIES : DATA_FILTERS;
  return { categories: p.categories.filter(c => tab.includes(c)), pinned: p.num === (design ? FEATURED.design : FEATURED.data), featuredIn: design ? "Design" : "Data" };
};

/** Three picks: this tab's featured project, the most similar other one, then the other tab's featured project.
 *  A featured project can't pick itself, so it gets a second similar one instead. NDA projects are never picked. */
export function picksFor(num: string) {
  const self = projects.find(p => p.num === num)!;
  const [first, last] = isDesign(self) ? [FEATURED.design, FEATURED.data] : [FEATURED.data, FEATURED.design];
  const shared = (p: Project) => p.categories.filter(c => self.categories.includes(c)).length;
  // Most shared tags first. Sort is stable, so ties (and projects sharing none, which fill in when there's nothing similar) keep the list's newest-first order
  const similar = projects.filter(p => !p.nda && ![num, first, last].includes(p.num)).sort((a, b) => shared(b) - shared(a));
  const find = (n: string) => projects.filter(p => p.num === n && n !== num);
  return [...find(first), ...similar.slice(0, num === first ? 2 : 1), ...find(last)];
}

/** "Check out my other projects"; `title`/`intro` replace the heading. */
export function CaseStudyEnd({ num, title = "Check out my other projects:", intro }: { num: string; title?: string; intro?: string }) {
  return (
    <section className="bg-[#F5F0E8] pl-4 sm:pl-8 md:pl-12 lg:pl-16 pr-4 sm:pr-8 md:pr-32 lg:pr-48 pt-10 pb-32">
      <h2 className="flex items-center gap-6 after:content-[''] after:flex-1 after:h-px after:bg-[#181a18]/20 font-bold mb-8" style={{ fontSize: "clamp(2rem, 5vw * var(--zoom-fix), 4rem)" }}>{title}</h2>
      {intro && <p className="-mt-5 mb-8 text-[#181a18]/60" style={{ fontSize: "clamp(1rem, 1.6vw * var(--zoom-fix), 1.25rem)" }}>{intro}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {picksFor(num).map((p, i) => <ProjectGridCard key={p.num} {...p} {...asOnTab(p)} i={i} />)}
      </div>
    </section>
  );
}

/** Fixed scroll-spy rail: highlights the section in view, and slides up with the page once the footer arrives.
 *  Each label and dot, and each stretch of the line, switches to `onColor` while a section marked onColor is behind it. */
export function SectionRail({ accent, onColor, sectionRefs, footerWrapRef, sections = SECTIONS }: {
  accent: string;
  onColor?: { accent: string; text: string };
  sections?: { id: string; label: string; onColor?: boolean }[];
  sectionRefs: RefObject<(HTMLElement | null)[]>;
  footerWrapRef: RefObject<HTMLDivElement | null>;
}) {
  const [active, setActive] = useState(0);
  const [over, setOver] = useState(""); // one digit per button: 1 while it's over an onColor section
  const railRef = useRef<HTMLDivElement>(null);
  const page = { accent, text: "#181a18" };
  const color = onColor ?? page;

  useEffect(() => {
    const update = () => {
      // the last section to pass the top third. Checking mid-screen would skip a short one, since a jump puts it at the top
      const passed = sectionRefs.current.filter(el => el && el.getBoundingClientRect().top <= window.innerHeight / 3).length;
      setActive(Math.min(Math.max(passed, 1), sections.length) - 1);

      const rail = railRef.current!;
      const footerTop = footerWrapRef.current?.getBoundingClientRect().top ?? Infinity;
      const dots = Array.from(rail.querySelectorAll("button"), b => b.offsetTop + b.offsetHeight / 2); // their centers
      const [above, last] = dots.slice(-2);
      // stops with the footer as far below the last dot as the dot above it is
      rail.style.transform = `translateY(${Math.min(0, footerTop - (last - above) - rail.offsetTop - last)}px)`;

      const top = rail.getBoundingClientRect().top;
      const colored = sections.flatMap((s, i) => {
        const r = s.onColor && sectionRefs.current[i]?.getBoundingClientRect();
        return r ? [[r.top - top, r.bottom - top]] : [];
      });
      setOver(dots.map(y => (colored.some(([a, z]) => a <= y && y < z) ? 1 : 0)).join(""));
      // the line changes color right at each section's edge; 14 = where it starts
      const stops = colored.map(([a, z]) => `var(--page) ${a - 14}px, var(--color) ${a - 14}px ${z - 14}px, var(--page) ${z - 14}px`);
      const gradient = `linear-gradient(${["var(--page) 0px", ...stops, "var(--page) 100%"].join(", ")})`;
      rail.querySelectorAll<HTMLElement>(":scope > div").forEach(line => { line.style.backgroundImage = gradient; });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const resized = new ResizeObserver(update); // the page itself changing height
    resized.observe(document.body);
    return () => {
      resized.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sectionRefs, footerWrapRef, sections]);

  const line = (look: "text" | "accent") => ({ top: 14, width: 5, "--page": page[look], "--color": color[look] }) as React.CSSProperties;

  return (
    <div ref={railRef} className="hidden md:flex fixed right-6 top-[18vh] bottom-[18vh] z-40 flex-col justify-between items-center">
      <div className="absolute left-1/2 -translate-x-1/2 opacity-25" style={{ ...line("text"), bottom: 14 }} />
      {/* progress fill: the track fills up to the current section */}
      <div className="absolute left-1/2 -translate-x-1/2 transition-[height] duration-500" style={{ ...line("accent"), height: `calc((100% - 28px) * ${active / (sections.length - 1)})` }} />
      {sections.map((s, i) => {
        const look = over[i] === "1" ? color : page;
        return (
          <button
            key={s.id}
            onClick={() => sectionRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" })}
            className="relative flex w-[30px] items-center justify-center cursor-pointer"
            style={{ color: look.text }}
            aria-label={`Go to ${s.label}`}
          >
            {/* the other sections stay readable as a small, dimmed table of contents; hovering one brightens it */}
            <span
              className="absolute right-full mr-4 w-max max-w-[140px] whitespace-pre-line text-right font-sans leading-[1.3] transition-[font-size,opacity] duration-300 hover:!opacity-100"
              style={{ fontSize: active === i ? "15px" : "13px", fontWeight: active === i ? 700 : 500, opacity: active === i ? 1 : 0.65 }}
            >
              {s.label}
            </span>
            <span
              className="rounded-full transition-[width,height] duration-300"
              style={{
                width: active === i ? 30 : 18,
                height: active === i ? 30 : 18,
                backgroundColor: i <= active ? look.accent : "#B7B2A8",
                boxShadow: active === i ? `0 0 0 7px ${look.accent}40` : "none",
              }}
            />
          </button>
        );
      })}
    </div>
  );
}
