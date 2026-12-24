"use client";

import { useRef } from "react";
import CtaButton from "../../components/CtaButton";
import Footer from "../../components/Footer";
import {
  Band, Card, CaseStudyEnd, Carousel, Claim, FadeIn, FlowArrow, GithubLink, Impact, MiniBars, Numbered, Point,
  ResultCards, SectionRail, Shot, SlideDeck, StoryHero, SubTitle,
} from "../CaseStudy";

import logo from "../../../assets/projects/both/mozilla-firefox/firefox-logo.webp";
import finalPopup from "../../../assets/projects/both/mozilla-firefox/final-deliverable.png";
import suggestedActions from "../../../assets/projects/both/mozilla-firefox/suggested-actions.png";
import settingsPrototype from "../../../assets/projects/both/mozilla-firefox/setting.png";
import wireframe1 from "../../../assets/projects/both/mozilla-firefox/wireframe-1.png";
import wireframe2 from "../../../assets/projects/both/mozilla-firefox/wireframe-2.png";
import wireframe3 from "../../../assets/projects/both/mozilla-firefox/wireframe-3.png";
import wireframe4 from "../../../assets/projects/both/mozilla-firefox/wireframe-4.png";
import dataAudit from "../../../assets/projects/both/mozilla-firefox/data.png";
import moreDataAudit from "../../../assets/projects/both/mozilla-firefox/more-data.png";

const ORANGE = "#FF7139"; // Firefox orange
const RUST = "#B23A0E"; // the same orange, dark enough to read as text on cream
const PURPLE = "#2A1758"; // from the banner
const INK = "#181a18";
const CREAM = "#F5F0E8";
const SAND = "#e8e3db";

const SECTIONS = [
  { id: "overview", label: "Overview", onColor: true },
  { id: "background", label: "Background" },
  { id: "research", label: "Research" },
  { id: "design", label: "Design" },
  { id: "final", label: "Final\nProduct" },
  { id: "results", label: "Results" },
  { id: "impact", label: "My Impact" },
  { id: "slides", label: "Slides", onColor: true },
];

const text: React.CSSProperties = { fontSize: "17px", lineHeight: 1.55 };
const caption: React.CSSProperties = { fontSize: "15px", color: "rgba(24,26,24,0.7)" };

const List = ({ items }: { items: React.ReactNode[] }) => <Numbered accent={RUST} size={17} items={items} />;

export default function FirefoxCaseStudyPage() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const footerWrapRef = useRef<HTMLDivElement | null>(null);

  return (
    <>
      <SectionRail accent={ORANGE} onColor={{ accent: ORANGE, text: CREAM }} sectionRefs={sectionRefs} footerWrapRef={footerWrapRef} sections={SECTIONS} />

      <StoryHero
        ref={el => { sectionRefs.current[0] = el; }}
        bg={PURPLE}
        dark
        logo={logo}
        kicker="Mozilla, the company behind Firefox"
        title="Adaptive Performance Extension"
        tagline="One rule can&rsquo;t fit every laptop. We designed a Firefox extension that saves memory and battery based on the machine it runs on."
        visual={
          <div className="flex items-start justify-center gap-4">
            <Shot eager src={finalPopup} alt="Final extension popup with suggested actions, browser usage, and all tabs" sizes="240px" className="w-1/2 max-w-[240px]" />
            <Shot eager src={suggestedActions} alt="Suggested actions view recommending tabs to sleep or close" sizes="240px" className="w-1/2 max-w-[240px]" />
          </div>
        }
        facts={[
          ["My role", "Designer and back-end engineer"],
          ["Team", "2 leads, 2 advisors, 6 designers and developers, 3 mentors"],
          ["When", "October 2025 - February 2026"],
        ]}
      >
        <div><CtaButton href="#slides">See the slides</CtaButton></div>
        <GithubLink secondary href="https://github.com/cjmc7e/firefox-adaptive-performance" />
      </StoryHero>

      <Band id="background" ref={el => { sectionRefs.current[1] = el; }} title="Background">
        <FadeIn><Claim>Firefox should save power without hiding what it&rsquo;s doing</Claim></FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">
            <Point title="What is Mozilla?">The company behind the Firefox browser, owned by the nonprofit Mozilla Foundation and known for putting privacy and users ahead of profit.</Point>
            <Point title="What did they want?">For Firefox to save memory and battery on its own, while still showing people what it&rsquo;s doing.</Point>
            <Point title="Where did I fit in?">I joined through Invention Corps of Berkeley, which pairs student teams with companies. I was one of 6 designers and developers, working on both the design and the back end.</Point>
          </div>
        </FadeIn>
      </Band>

      <Band id="research" ref={el => { sectionRefs.current[2] = el; }} title="Research" bg={SAND}>
        <FadeIn><Claim>Low-end laptops slow down much sooner than high-end ones</Claim></FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7">
            <Point rule={RUST} title="Audit">Compared Firefox with Chrome&rsquo;s tab management and mapped Firefox&rsquo;s own performance signals.</Point>
            <Point rule={RUST} title="Survey">88 responses on tabs, extensions, and power settings.</Point>
            <Point rule={RUST} title="Interview">15 users, to hear how those habits play out day to day.</Point>
            <Point rule={RUST} title="Benchmark">4 tests on 5 low-, mid-, and high-end machines, to see where each one slows down.</Point>
          </div>
        </FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start mb-3">
            <Shot src={dataAudit} alt="Internal audit of performance signals, their impact, and actions at low, medium, and high thresholds" />
            <Shot src={moreDataAudit} alt="Competitive audit of Chrome's tab management features and their Firefox equivalents" />
          </div>
          <p className="font-sans" style={caption}>First: Firefox&rsquo;s performance signals and actions. Second: Chrome&rsquo;s tab features, rated for Firefox.</p>
        </FadeIn>

        {/* The benchmark finding drove the product, so it gets the big card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">
          <div className="lg:col-span-2 lg:row-span-2 [&>div]:h-full">
            <FadeIn>
              <Card style={{ height: "100%", backgroundColor: PURPLE, color: CREAM, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "2rem" }}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <p className="font-bold shrink-0" style={{ fontSize: "clamp(4rem, 8vw * var(--zoom-fix), 6.5rem)", lineHeight: 1, letterSpacing: "-0.04em" }}>9&ndash;21&times;</p>
                  <p style={{ fontSize: "20px", lineHeight: 1.45 }}>slower on DOM-heavy pages for low-end laptops (&le;12 GB RAM) than high-end ones</p>
                </div>
                {/* relative slowdown on a 0..22x scale; the low-end bar is a range */}
                <div className="space-y-3" style={{ fontSize: "15px" }} role="img" aria-label="High-end machines at 1 times, low-end machines 9 to 21 times slower">
                  {[
                    { label: "High-end", left: 0, width: 100 / 22, text: "1\u00d7" },
                    { label: "Low-end", left: (9 / 22) * 100, width: (12 / 22) * 100, text: "9\u201321\u00d7" },
                  ].map(r => (
                    <div key={r.label} className="grid grid-cols-[80px_1fr_56px] items-center gap-3">
                      <span>{r.label}</span>
                      <div className="relative h-3 rounded-full" style={{ backgroundColor: "rgba(245,240,232,0.2)" }}>
                        <div className="absolute top-0 h-3 rounded-full" style={{ left: `${r.left}%`, width: `${r.width}%`, backgroundColor: ORANGE }} />
                      </div>
                      <span className="font-semibold text-right">{r.text}</span>
                    </div>
                  ))}
                </div>
                <p className="pt-6" style={{ ...text, borderTop: "1px solid rgba(245,240,232,0.3)" }}>
                  <strong>Why it matters:</strong> one rule can&rsquo;t fit every laptop.
                </p>
              </Card>
            </FadeIn>
          </div>
          <FadeIn delay={0.06}>
            <Card style={{ backgroundColor: CREAM }}>
              <p className="font-bold" style={{ fontSize: "2.25rem", lineHeight: 1 }}>87.5%</p>
              <p className="mt-2" style={text}>of surveyed users want simple device stats</p>
              <MiniBars accent={ORANGE} max={100} bars={[
                { label: "Want simple device stats", value: 87.5, text: "87.5%" },
                { label: "Use extensions lightly", value: 58, text: "58%" },
                { label: "Keep 6\u201315 tabs open", value: 47.7, text: "47.7%" },
              ]} />
            </Card>
          </FadeIn>
          <FadeIn delay={0.12}>
            <Card style={{ backgroundColor: CREAM }}>
              <p className="font-bold" style={{ fontSize: "2.25rem", lineHeight: 1 }}>475</p>
              <p className="mt-2" style={text}>benchmark datapoints from 4 tests on 5 machines, which I analyzed</p>
              <MiniBars accent={ORANGE} max={50} bars={[
                { label: "High-end: tabs before slowdown", value: 50, text: "30\u201350+" },
                { label: "Low-end: tabs before slowdown", value: 15, text: "10\u201315" },
              ]} />
            </Card>
          </FadeIn>
        </div>

        <FadeIn>
          <SubTitle>What users wanted</SubTitle>
          <List items={[
            <><strong>Performance:</strong> a speed and battery balance that fits their workflow</>,
            <><strong>Visibility:</strong> device stats in plain language, not hidden in the background</>,
            <><strong>Impact:</strong> privacy and users first, in line with Mozilla&rsquo;s promise</>,
          ]} />
        </FadeIn>
      </Band>

      <Band id="design" ref={el => { sectionRefs.current[3] = el; }} title="Design">
        <FadeIn><Claim>We tested four core screens in 8 follow-up interviews</Claim></FadeIn>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <Carousel
              accent={ORANGE}
              autoPlay={3500}
              aspectRatio="1124 / 708"
              items={[
                { src: wireframe1, alt: "Wireframe of the extension popup with watts saved and tab memory usage" },
                { src: wireframe2, alt: "Wireframes of tab management, computer performance, and settings screens" },
                { src: wireframe3, alt: "Wireframes of the performance popup and expandable settings panel" },
                { src: wireframe4, alt: "Wireframe of the memory usage popup with a usage graph and breakdown" },
              ]}
            />
          </FadeIn>
          <FadeIn delay={0.06}>
            <div className="space-y-8">
              <Point title="What worked"><List items={["Clean, simple UI", "Satisfying tab controls", "Useful for heavy tab users"]} /></Point>
              <Point title="What didn&rsquo;t"><List items={["Too much technical language", "Unclear what the main toggle does", "No multi-window support"]} /></Point>
            </div>
          </FadeIn>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-12 items-center">
          <FadeIn>
            <SubTitle>Users asked for a settings page</SubTitle>
            <p className="font-sans mb-5" style={text}>So we pulled every control into one place.</p>
            <List items={[
              "Performance level: Low, Balanced, or Aggressive",
              "Advanced display of what the extension is doing",
              "Sleep tabs automatically, by time or battery",
              "Dark mode",
            ]} />
          </FadeIn>
          <FadeIn delay={0.06}>
            <Shot src={settingsPrototype} alt="Mid-fidelity settings screen for the Adaptive Performance extension" sizes="260px" className="max-w-[260px] mx-auto" />
          </FadeIn>
        </div>
      </Band>

      <Band id="final" ref={el => { sectionRefs.current[4] = el; }} title="Final Product" bg={SAND}>
        <FadeIn><Claim>It shows live memory and CPU use, and suggests what to close</Claim></FadeIn>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <div className="flex items-start gap-4 justify-center">
              <Shot src={finalPopup} alt="Final extension popup with suggested actions, browser usage, and all tabs" sizes="280px" className="w-1/2 max-w-[280px]" />
              <Shot src={suggestedActions} alt="Suggested actions view recommending tabs to sleep or close" sizes="280px" className="w-1/2 max-w-[280px]" />
            </div>
          </FadeIn>
          <FadeIn delay={0.06}>
            <SubTitle>Features</SubTitle>
            <List items={[
              "Activity summary of what the extension is saving",
              "Suggested tabs to sleep or close",
              "Live memory and CPU use per tab",
              "Sort tabs by activity or resource use",
              "One-click sleep and close",
            ]} />
          </FadeIn>
        </div>

        {/* Two listeners feed one decision */}
        <FadeIn>
          <SubTitle>How it decides</SubTitle>
          <div className="font-sans grid grid-cols-1 lg:grid-cols-[1fr_1fr_auto_0.8fr] gap-6 items-center">
            {[
              { t: "Performance listener", d: "Buffering, memory limits, slow page loads, dropped frames" },
              { t: "Resource listener", d: "Idle tabs, domain clusters, background media, one-time pages" },
            ].map(l => (
              <Card key={l.t} style={{ backgroundColor: CREAM }}>
                <p className="font-bold mb-2" style={{ fontSize: "20px" }}>{l.t}</p>
                <p style={text}>{l.d}</p>
              </Card>
            ))}
            <span className="hidden lg:block"><FlowArrow color={INK} /></span>
            <Card style={{ backgroundColor: PURPLE, color: CREAM }}>
              <p className="font-bold mb-2" style={{ fontSize: "20px" }}>Suggested action</p>
              <p style={text}>Keep, sleep, or close each tab</p>
            </Card>
          </div>
        </FadeIn>
      </Band>

      <Band id="results" ref={el => { sectionRefs.current[5] = el; }} title="Results">
        <FadeIn><Claim>An extension that adapts to the laptop it runs on</Claim></FadeIn>
        <ResultCards bg={PURPLE} cards={[
          { n: "3 tiers", t: "Rules by laptop.", d: "Low-, mid-, and high-end machines each get their own, instead of one rule for all." },
          { n: "1 click", t: "Sleep or close.", d: "The extension suggests which tabs to act on, and one click does it." },
          { n: "Live", t: "Stats lead the popup.", d: "87.5% of surveyed users wanted simple device stats, so memory and CPU use are up front." },
        ]} />
        <FadeIn><SubTitle>What each laptop gets</SubTitle></FadeIn>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 !mt-4">
          {[
            { t: "Low-end", ram: "\u226412 GB RAM", find: "DOM-heavy pages run 9\u201321\u00d7 slower, and 10\u201315 tabs start a slowdown", act: "Suspend heavy tabs aggressively" },
            { t: "Mid-end", ram: "12\u201316 GB RAM", find: "Graphics is the bottleneck", act: "Suspend canvas, WebGL, and unwatched video tabs" },
            { t: "High-end", ram: ">16 GB RAM", find: "Handles 30\u201350+ tabs before slowing", act: "Suspend less and focus on memory" },
          ].map((b, i) => (
            <FadeIn key={b.t} delay={i * 0.06}>
              <Point rule={RUST} title={b.t}>
                <p className="mb-3" style={caption}>{b.ram}</p>
                <p className="mb-3">{b.find}</p>
                <p className="flex items-start gap-3 font-bold"><span className="mt-1.5 shrink-0"><FlowArrow color={RUST} /></span>{b.act}</p>
              </Point>
            </FadeIn>
          ))}
        </div>
      </Band>

      <Impact
        ref={el => { sectionRefs.current[6] = el; }}
        claim="My benchmark analysis set the rules the extension runs on"
        rows={[
          ["Analyzed the runtime benchmarks: 475 datapoints across 5 machines", "Separate rules for low-, mid-, and high-end laptops"],
          ["Led the competitive and internal audits", "A map of Firefox\u2019s performance signals, and Chrome\u2019s tab features rated for Firefox"],
          ["Co-led design exploration and the back-end logic for tab suggestions", "The popup suggests which tabs to keep, sleep, or close"],
        ]}
      />

      <Band id="slides" ref={el => { sectionRefs.current[7] = el; }} title="Slides" bg={PURPLE} color={CREAM}>
        <SlideDeck project="mozilla-firefox" count={49} width={1728} height={1117} alt="Mozilla Adaptive Performance presentation" />
        <p className="font-sans text-[15px] leading-relaxed max-w-[90ch] opacity-80">
          Invention Corps of Berkeley &times; Mozilla, Fall 2025. Project Leads: Daniel Lee, Connor McSeveney. Advised by Seeun Ahn and Tommy Nguyen. Designers: Paco Lau, Ethan Tam, Junho Choi, Samuel Hudson, Erin Pan, Kalyani Puthenpurayil. Mentored by Mike Conca, Karen Kim, and Tyler Thorne.
        </p>
      </Band>

      <CaseStudyEnd num="05" />

      <div ref={footerWrapRef}>
        <Footer />
      </div>
    </>
  );
}
