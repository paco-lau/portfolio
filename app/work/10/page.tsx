"use client";

import type { StaticImageData } from "next/image";
import { useRef, useState } from "react";
import CtaButton from "../../components/CtaButton";
import Footer from "../../components/Footer";
import { Band, Card, CaseStudyEnd, Carousel, Claim, FadeIn, FlowArrow, Impact, Numbered, Point, ResultCards, SectionRail, Shot, SlideDeck, StoryHero, SubTitle } from "../CaseStudy";

import replateLogo from "../../../assets/projects/design/replate/replate-logo.webp";
import oldDashboard from "../../../assets/projects/design/replate/old-dashboard.webp";
import ideation from "../../../assets/projects/design/replate/ideation.webp";
import effortMatrix from "../../../assets/projects/design/replate/effort-matrix.webp";
import wireframe1 from "../../../assets/projects/design/replate/wireframe-1.webp";
import wireframe2 from "../../../assets/projects/design/replate/wireframe-2.webp";
import wireframe3 from "../../../assets/projects/design/replate/wireframe-3.webp";
import wireframe4 from "../../../assets/projects/design/replate/wireframe-4.webp";
import wireframe5 from "../../../assets/projects/design/replate/wireframe-5.webp";
import beforeNavbar from "../../../assets/projects/design/replate/before-navbar.webp";
import beforeImpact from "../../../assets/projects/design/replate/before-impact.webp";
import beforeTrends from "../../../assets/projects/design/replate/before-trends.webp";
import beforeChanges from "../../../assets/projects/design/replate/before-changes.webp";
import finalNavbar from "../../../assets/projects/design/replate/final-navbar.webp";
import finalImpact from "../../../assets/projects/design/replate/final-impact.webp";
import finalTrends from "../../../assets/projects/design/replate/final-trends.webp";
import finalChanges from "../../../assets/projects/design/replate/final-changes.webp";
import finalCalculator from "../../../assets/projects/design/replate/final-calculator.webp";
import finalMap from "../../../assets/projects/design/replate/final-map.webp";
import finalChatbot from "../../../assets/projects/design/replate/final-chatbot.webp";

const ACCENT = "#2BB081"; // Replate green
const GREEN = "#1A7A57"; // the same green, dark enough to read as text on cream
const DEEP = "#14634a"; // darker still, for cream text on top
const INK = "#181a18";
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

const List = ({ items }: { items: React.ReactNode[] }) => <Numbered accent={DEEP} size={17} items={items} />;

// Each part of the dashboard: what it does now, and what it looked like before (none = a new feature)
const FEATURES: { t: string; d: string; points: string[]; after: StaticImageData; alt: string; before?: StaticImageData; narrow?: boolean }[] = [
  {
    t: "Welcome & Time", after: finalNavbar, before: beforeNavbar, alt: "Redesigned dashboard header with a welcome message and a monthly, quarterly, or yearly switch",
    d: "The page opens with a personal message about the donor's impact. One bar sets the time period.",
    points: ["Filter by location", "Monthly, quarterly, or yearly", "PDF report and CSV export"],
  },
  {
    t: "Impact Summary", after: finalImpact, before: beforeImpact, alt: "Redesigned impact summary with pounds donated, worth, and partners fed",
    d: "Five equal cards became three, with pounds donated leading. Green arrows mean less surplus, which is the goal.",
    points: ["Pounds donated, with meals", "What the food was worth", "Nonprofit partners fed"],
  },
  {
    t: "Trends over Time", after: finalTrends, before: beforeTrends, alt: "Redesigned trends section with headline stats above a line chart",
    d: "Headline stats sum up the chart before you read it, and markers show which changes are significant.",
    points: ["Switch the metric, chart, or period", "Compare with last month or last year", "Trendline and significance markers"],
  },
  {
    t: "What Changed", after: finalChanges, before: beforeChanges, alt: "Redesigned what changed section with the top three changes and bars comparing two months",
    d: "The top three changes come first. Bars then compare each food category with the month before.",
    points: ["Top three changes", "Month vs. month bars", "Pick which categories to compare"],
  },
  {
    t: "Money Calculator", after: finalCalculator, alt: "Money conversion calculator with retail value, a category breakdown, and estimated tax savings",
    d: "Donors told us savings come first, so this turns pounds of food into dollars and estimated tax savings.",
    points: ["Retail value estimate", "Breakdown by food category", "Step-by-step tax estimate"],
  },
  {
    t: "Impact Map", after: finalMap, alt: "Map of the Bay Area with donation sites and the nonprofits that received the food",
    d: "The old location list is now a map of where food was picked up and where it went.",
    points: ["Donation sites, recipients, and routes", "Search by location", "Top item at each location"],
  },
  {
    t: "Markus Bot", after: finalChatbot, narrow: true, alt: "Markus Bot chat window with suggested questions about donations, reports, and taxes",
    d: "We kept Replate's original mascot and gave him a new chat window, so donors can ask instead of search.",
    points: ["Suggested questions", "Donation history and report downloads", "Answers about tax savings"],
  },
];

/** One feature at a time, with its old version beside it. */
function FeatureViewer() {
  const [index, setIndex] = useState(0);
  const f = FEATURES[index];
  const step = (by: number) => setIndex((index + by + FEATURES.length) % FEATURES.length);
  const button = "min-h-11 px-5 rounded-full border border-[#181a18] font-sans font-semibold cursor-pointer";
  return (
    <>
      <div className="flex flex-wrap gap-2.5">
        {FEATURES.map((x, i) => (
          <button key={x.t} onClick={() => setIndex(i)} aria-pressed={i === index} className={`${button} ${i === index ? "bg-[#7EC8E3]" : ""}`}>{x.t}</button>
        ))}
      </div>
      {/* min height keeps the buttons below from jumping between features */}
      <div aria-live="polite" className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-10 items-start my-8 lg:min-h-[540px]">
        <div>
          {!f.before && <p className="font-sans font-bold mb-2" style={{ fontSize: "15px", color: DEEP }}>New feature</p>}
          <h4 className="font-bold mb-3" style={{ fontSize: "28px", lineHeight: 1.15 }}>{f.t}</h4>
          <p className="font-sans mb-5" style={text}>{f.d}</p>
          <List items={f.points} />
          {f.before && (
            <div className="mt-6 max-w-[340px]">
              <p className="font-sans mb-2" style={caption}>Before</p>
              <Shot src={f.before} alt={`${f.t} in the old dashboard`} sizes="340px" className="!rounded-lg" />
            </div>
          )}
        </div>
        <Shot key={f.t} src={f.after} alt={f.alt} className={f.narrow ? "w-full max-w-[440px] mx-auto bg-white p-4" : ""} />
      </div>
      <div className="flex gap-3">
        <button onClick={() => step(-1)} className={button}>Previous</button>
        <button onClick={() => step(1)} className={`${button} bg-[#7EC8E3]`}>Next feature</button>
      </div>
    </>
  );
}

export default function ReplateCaseStudyPage() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const footerWrapRef = useRef<HTMLDivElement | null>(null);

  return (
    <>
      <SectionRail accent={GREEN} onColor={{ accent: INK, text: INK }} sectionRefs={sectionRefs} footerWrapRef={footerWrapRef} sections={SECTIONS} />

      <StoryHero
        ref={el => { sectionRefs.current[0] = el; }}
        bg={ACCENT}
        logo={replateLogo}
        kicker="Replate, a food rescue nonprofit"
        title="Donor Dashboard Design"
        tagline="Success means fewer donations. We redesigned the dashboard so businesses can see their surplus food and make less of it."
        visual={<Shot eager src={finalTrends} alt="Trends section of the new dashboard, with headline stats above a line chart" />}
        facts={[
          ["My role", "Project Lead"],
          ["Team", "5 designers, 2 advisors, 2 mentors"],
          ["When", "September - December 2026"],
        ]}
      >
        <div><CtaButton href="#slides">See the slides</CtaButton></div>
      </StoryHero>

      <Band id="background" ref={el => { sectionRefs.current[1] = el; }} title="Background">
        <FadeIn><Claim>Donating surplus food helps, but not creating it helps more</Claim></FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">
            <Point title="What is Replate?">A nonprofit that picks up surplus food from businesses and brings it to people who need it. Its donors get a dashboard that shows what they gave.</Point>
            <Point title="What was the twist?">Donors kept giving food steadily over time. Replate wants less surplus in the first place, called <strong>source reduction</strong>.</Point>
            <Point title="Why does it matter?">Less food made means less energy used and less harm to the environment.</Point>
          </div>
        </FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-5 [&>div]:h-full">
            <Card>
              <p className="font-sans mb-2">Where we started</p>
              <p className="font-bold" style={{ fontSize: "20px", lineHeight: 1.3 }}>Use Replate&rsquo;s AI algorithm to promote source reduction</p>
            </Card>
            <FlowArrow color={INK} />
            <Card style={{ backgroundColor: ACCENT }}>
              <p className="font-sans mb-2">Where we landed</p>
              <p className="font-bold" style={{ fontSize: "20px", lineHeight: 1.3 }}>Redesign the dashboard to turn donor data into useful insights</p>
            </Card>
          </div>
        </FadeIn>
        <FadeIn>
          <p className="font-sans mb-2" style={text}>How might we</p>
          <p className="font-bold max-w-[50ch]" style={{ fontSize: "clamp(1.3rem, 2.2vw * var(--zoom-fix), 1.75rem)", lineHeight: 1.35 }}>
            Redesign Replate&rsquo;s dashboard and turn donor data into useful insights, so donors see where surplus comes from and how to reduce it?
          </p>
        </FadeIn>
      </Band>

      <Band id="research" ref={el => { sectionRefs.current[2] = el; }} title="Research" bg={SAND}>
        <FadeIn><Claim>Donors had plenty of data and rarely opened it</Claim></FadeIn>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <div className="space-y-8">
              <Point title="Similar platforms">
                <p className="mb-3">We studied Copia, Goodr, Food Rescue Hero, and Careit.</p>
                <List items={[
                  <><strong>Worked:</strong> stats, graphs, and a strong welcome message</>,
                  <><strong>Didn&rsquo;t:</strong> too much data on one screen, weak contrast and hierarchy</>,
                ]} />
              </Point>
              <Point title="The old dashboard">
                <List items={[
                  "Unclear what it could do",
                  "Hard to navigate, so few donors used it",
                  "Numbers and reports donors couldn\u2019t act on",
                  "Confusion about what each metric meant",
                ]} />
              </Point>
            </div>
          </FadeIn>
          <FadeIn delay={0.06}>
            {/* cropped to the top; the full page is over twice as tall as it is wide */}
            <Shot src={oldDashboard} alt="The top of Replate's old dashboard, one long page of small cards, tables, and charts" sizes="400px" className="max-w-[400px] h-[400px] mx-auto" />
            <p className="font-sans mt-3 text-center" style={caption}>The top of the old dashboard</p>
          </FadeIn>
        </div>
        <FadeIn>
          <SubTitle>What donors told us in interviews</SubTitle>
          <List items={[
            <>They chose Replate for <strong>operations, compliance, and tax savings</strong></>,
            <>Useful insights <strong>depend on the industry and who is looking</strong></>,
            <>Donating eases guilt, but <strong>wasted donations hurt trust</strong> in Replate</>,
            <>The dashboard is <strong>hard to use and rarely opened</strong></>,
            <>Recording waste has to be <strong>quick</strong>, ideally just a photo</>,
          ]} />
        </FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7">
            <Point rule={DEEP} title="ROI over mission">Donors care about saving money first, ahead of the mission.</Point>
            <Point rule={DEEP} title="Impact keeps donors">Savings win the sale. Impact stories and real results keep donors.</Point>
            <Point rule={DEEP} title="Reports and numbers">They want clear numbers to act on, especially across many locations.</Point>
            <Point rule={DEEP} title="Compliance isn&rsquo;t budget">Rules create urgency, but don&rsquo;t make companies willing to pay.</Point>
          </div>
        </FadeIn>
      </Band>

      <Band id="design" ref={el => { sectionRefs.current[3] = el; }} title="Design">
        <FadeIn><Claim>We graded every idea by impact and effort before building</Claim></FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-[1.95fr_1fr] gap-6 items-center mb-3">
            <Shot src={ideation} alt="Brainstorming board with sticky notes grouped into six themes" />
            <Shot src={effortMatrix} alt="Effort matrix with feature ideas placed by impact and effort" className="max-w-[420px] mx-auto w-full" />
          </div>
          <p className="font-sans" style={caption}>First: ideas for insights, usability, influence, graphs, UI, and more. Second: the same ideas on the effort matrix.</p>
        </FadeIn>
        <FadeIn>
          <SubTitle>Key decisions</SubTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            <Point rule={DEEP} title="Color palette">Accents build hierarchy, and each color has a clear meaning.</Point>
            <Point rule={DEEP} title="Donor banner">A personal greeting that opens with the donor&rsquo;s impact.</Point>
            <Point rule={DEEP} title="Summary and trends">Key metrics first, in an order that&rsquo;s easy to act on.</Point>
            <Point rule={DEEP} title="Money conversion">Savings and return shown openly, since donors look for them first.</Point>
            <Point rule={DEEP} title="Removed history">It wasn&rsquo;t actionable, so taking it out cleared the clutter.</Point>
            <Point rule={DEEP} title="Map">Shows how far each donation reaches in the community.</Point>
          </div>
        </FadeIn>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <FadeIn>
            <SubTitle>Early wireframes</SubTitle>
            <Carousel
              accent={ACCENT}
              autoPlay={3500}
              aspectRatio="1200 / 860"
              items={[wireframe1, wireframe2, wireframe3, wireframe4, wireframe5].map((src, i) => ({ src, alt: `Early wireframe of the donor dashboard, ${i + 1} of 5` }))}
            />
            <p className="font-sans mt-4" style={text}><strong>What we kept:</strong> a welcome heading, statistics that show donations, and a chatbot.</p>
          </FadeIn>
          <FadeIn delay={0.06}>
            <SubTitle>Branding</SubTitle>
            <p className="font-sans mb-6" style={text}>A new palette built on Replate&rsquo;s green, with Manrope as the typeface.</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-5">
              {[
                ["Renewable Energy", "#2BB180"], ["Sage Green", "#E8EDDE"], ["Dark Spruce", "#2F4C31"], ["Burnt Orange", "#D27D00"],
                ["Solid Turquoise", "#49ABCC"], ["Carbon Black", "#181F1C"], ["Mint Cream", "#EFF9F0"], ["White", "#FFFFFF"],
              ].map(([name, hex]) => (
                <li key={name} className="w-[76px] text-center">
                  <span className="block mx-auto rounded-full" style={{ width: 48, height: 48, backgroundColor: hex, border: "1px solid rgba(24,26,24,0.15)" }} />
                  <span className="font-sans block mt-2" style={{ fontSize: "14px", lineHeight: 1.3 }}>{name}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </Band>

      <Band id="final" ref={el => { sectionRefs.current[4] = el; }} title="Final Product" bg={SAND}>
        <FadeIn><Claim>Donors see their impact, what changed, and what it&rsquo;s worth</Claim></FadeIn>
        <FadeIn><FeatureViewer /></FadeIn>
      </Band>

      <Band id="results" ref={el => { sectionRefs.current[5] = el; }} title="Results">
        <FadeIn><Claim>A dashboard donors can read quickly and act on</Claim></FadeIn>
        <ResultCards bg={DEEP} cards={[
          { n: "5 to 3", t: "Summary cards.", d: "Pounds donated now leads, instead of five equal boxes." },
          { n: "4 into 2", t: "Old sections combined.", d: "What You Donated, Repeat Items, and Surplus by Day joined Trends. By Location became the map." },
          { n: "3 new", t: "Features added.", d: "A money calculator, an impact map, and a chat assistant." },
        ]} />
      </Band>

      <Impact
        ref={el => { sectionRefs.current[6] = el; }}
        claim="I led the project from research to final design"
        rows={[
          ["Led five designers through research, ideas, wireframes, and the final design", "A complete redesign with three new features"],
          ["Guided the brief from \u201cuse the AI algorithm\u201d to \u201cmake donor data useful\u201d", "The work focused on the dashboard donors already had but rarely opened"],
          ["Had the team grade every idea by impact and effort", "Savings got its own section, and donation history came out"],
        ]}
      />

      <Band id="slides" ref={el => { sectionRefs.current[7] = el; }} title="Slides" bg={ACCENT}>
        <SlideDeck project="replate" count={34} width={1920} height={1080} alt="Replate donor dashboard presentation" />
        <p className="font-sans text-[15px] leading-relaxed max-w-[90ch]">
          Designed for Replate in Fall 2026. Project Lead: Paco Lau. Advised by Erin Pan and Sasha Khajanchi. Designers: Hanah Kim, Julie Hsu, Junho Choi, Kou Her, Stephanie Landeverde. Mentored by Anchit Desai and Jess Bradley.
        </p>
      </Band>

      <CaseStudyEnd num="10" />

      <div ref={footerWrapRef}>
        <Footer />
      </div>
    </>
  );
}
