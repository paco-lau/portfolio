"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import Footer from "../../components/Footer";
import {
  Card, CaseStudyEnd, CaseStudyHero, Carousel, FadeIn, FlowArrow, Key as KeyBase, Labeled as LabeledBase,
  Numbered as NumberedBase, SectionRail, SectionTitle, lead, pad, small,
} from "../CaseStudy";

import banner from "../../../assets/projects/design/replate/replate-banner.png";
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
const INK = "#181a18";
const INK_SOFT = "rgba(24,26,24,0.8)"; // on the green cards

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "research", label: "Research" },
  { id: "design", label: "Design" },
  { id: "final", label: "Final\nProduct" },
];

const text: React.CSSProperties = { ...small, fontSize: "17px" };
const caption: React.CSSProperties = { fontSize: "13px", color: "rgba(24,26,24,0.6)" };

const Key = (p: { children: React.ReactNode }) => <KeyBase accent={ACCENT} {...p} />;
const Labeled = (p: { title: string; children: React.ReactNode; titleWidth?: number }) => <LabeledBase accent={GREEN} {...p} />;
const Numbered = (p: { items: React.ReactNode[]; size?: number }) => <NumberedBase accent={GREEN} {...p} />;

/** A screenshot with a soft frame. */
function Shot({ src, alt, className = "", sizes = "(min-width: 1024px) 50vw, 95vw" }: { src: StaticImageData; alt: string; className?: string; sizes?: string }) {
  return (
    <div className={`rounded-2xl overflow-hidden shadow-lg ${className}`}>
      <Image src={src} alt={alt} sizes={sizes} className="w-full h-auto block" />
    </div>
  );
}

// Each part of the dashboard: what it does now, and what it looked like before (none = a new feature)
const FEATURES: { t: string; d: string; points: string[]; after: StaticImageData; alt: string; before?: StaticImageData }[] = [
  {
    t: "Welcome & Time Selection", after: finalNavbar, before: beforeNavbar, alt: "Redesigned dashboard header with a welcome message and a monthly, quarterly, or yearly switch",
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
    t: "Money Conversion Calculator", after: finalCalculator, alt: "Money conversion calculator with retail value, a category breakdown, and estimated tax savings",
    d: "Donors told us savings come first, so this turns pounds of food into dollars and estimated tax savings.",
    points: ["Retail value estimate", "Breakdown by food category", "Step-by-step tax estimate"],
  },
  {
    t: "Impact Map", after: finalMap, alt: "Map of the Bay Area with donation sites and the nonprofits that received the food",
    d: "The old location list is now a map of where food was picked up and where it went.",
    points: ["Donation sites, recipients, and routes", "Search by location", "Top item at each location"],
  },
];

export default function ReplateCaseStudyPage() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const footerWrapRef = useRef<HTMLDivElement | null>(null);

  return (
    <>
      <SectionRail accent={ACCENT} sectionRefs={sectionRefs} footerWrapRef={footerWrapRef} sections={SECTIONS} />

      <CaseStudyHero
        badge={"Replate\u2002|\u2002Sep 2026 - Dec 2026"}
        title="Donor Dashboard Design"
        role="Project Lead"
        team={["1 Lead", "2 Advisors", "5 Designers", "2 Mentors"]}
        banner={banner}
        accent={ACCENT}
        badgeText={INK}
      />

      <div className="bg-[#F5F0E8]">
        {/* ---------------- OVERVIEW ---------------- */}
        <section id="overview" ref={el => { sectionRefs.current[0] = el; }} className={pad}>
          <FadeIn>
            <SectionTitle>Overview</SectionTitle>
          </FadeIn>

          <FadeIn>
            <div className="space-y-8 mb-10">
              <Labeled title="What is Replate?">
                <p className="font-sans" style={text}>
                  A nonprofit that picks up surplus food from businesses and brings it to people who need it. Its donors get a dashboard that shows what they gave.
                </p>
              </Labeled>
              <Labeled title="My Role">
                <p className="font-sans" style={text}>
                  Project Lead. I led a team of five designers from research to the final dashboard, with support from two advisors and two mentors.
                </p>
              </Labeled>
            </div>
          </FadeIn>

          <FadeIn>
            <p className="font-sans mb-10" style={lead}>
              Donating surplus food helps. Not creating it helps more. We redesigned Replate&rsquo;s dashboard so donors can see where their surplus comes from, and make less of it.
            </p>
          </FadeIn>

          {/* The twist drove everything after it, so it gets the big card */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 lg:row-span-2 [&>div]:h-full">
              <FadeIn>
                <Card style={{ height: "100%", backgroundColor: ACCENT, color: INK, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "2rem" }}>
                  <p className="font-sans font-bold" style={{ fontSize: "26px", color: INK_SOFT }}>The Twist</p>
                  <div>
                    <p className="font-bold" style={{ fontSize: "clamp(2.5rem, 5.5vw * var(--zoom-fix), 4.5rem)", lineHeight: 1.05 }}>Success means fewer donations.</p>
                    <p className="font-sans mt-5" style={{ fontSize: "20px", lineHeight: 1.45 }}>
                      Replate&rsquo;s donors kept giving food steadily over time. Replate wants the opposite: less surplus in the first place, called <strong>source reduction</strong>.
                    </p>
                  </div>
                  <div className="flex items-start gap-3 pt-6" style={{ borderTop: "1px solid rgba(24,26,24,0.25)" }}>
                    <span className="mt-1.5 shrink-0"><FlowArrow color={INK} /></span>
                    <p className="font-sans" style={{ fontSize: "17px", lineHeight: 1.6, color: INK_SOFT }}>
                      <strong style={{ color: INK }}>Why it matters:</strong> less food made means less energy used and less harm to the environment.
                    </p>
                  </div>
                </Card>
              </FadeIn>
            </div>
            {[
              { t: "Where We Started", d: "Use Replate’s AI algorithm to promote source reduction." },
              { t: "Where We Landed", d: "Redesign the dashboard to turn donor data into useful insights." },
            ].map((c, i) => (
              <FadeIn key={c.t} delay={0.06 * (i + 1)}>
                <Card style={{ height: "100%" }}>
                  <p className="font-bold mb-3" style={{ fontSize: "20px", color: INK }}>{c.t}</p>
                  <p className="font-sans" style={text}>{c.d}</p>
                </Card>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <div className="mt-12">
              <Labeled title="How Might We">
                <p className="font-sans" style={{ ...lead, fontWeight: 600 }}>
                  Redesign Replate&rsquo;s dashboard and turn donor data into <Key>useful insights</Key>, so donors see <Key>where surplus comes from</Key> and <Key>how to reduce it</Key>?
                </p>
              </Labeled>
            </div>
          </FadeIn>
        </section>

        {/* ---------------- RESEARCH ---------------- */}
        <section id="research" ref={el => { sectionRefs.current[1] = el; }} className={pad}>
          <FadeIn>
            <SectionTitle>Research</SectionTitle>
            <p className="font-sans mb-10" style={lead}>We studied similar platforms, the old dashboard, and what donors told us in interviews.</p>
          </FadeIn>

          <FadeIn>
            <p className="font-sans mb-6" style={text}>For the competitive analysis, we looked at Copia, Goodr, Food Rescue Hero, and Careit.</p>
          </FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-14">
            <FadeIn>
              <Labeled title="Worked" titleWidth={120}>
                <Numbered size={17} items={["Stats, numbers, and graphs", "A strong welcome message"]} />
              </Labeled>
            </FadeIn>
            <FadeIn delay={0.06}>
              <Labeled title="Didn&rsquo;t" titleWidth={120}>
                <Numbered size={17} items={["Too much data on one screen", "Weak contrast and hierarchy"]} />
              </Labeled>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-12 items-center mb-14">
            <FadeIn>
              <Shot src={oldDashboard} alt="Replate's old dashboard, one long page of small cards, tables, and charts" sizes="260px" className="max-w-[260px] mx-auto" />
              <p className="font-sans mt-3 text-center" style={caption}>The old dashboard</p>
            </FadeIn>
            <div className="space-y-10">
              <FadeIn>
                <p className="font-sans" style={lead}>The old dashboard had plenty of data, but donors couldn&rsquo;t do much with it.</p>
              </FadeIn>
              <FadeIn>
                <Labeled title="Usability" titleWidth={120}>
                  <Numbered size={17} items={["Unclear what the dashboard could do", "Hard to navigate, so few donors used it"]} />
                </Labeled>
              </FadeIn>
              <FadeIn delay={0.06}>
                <Labeled title="Statistics" titleWidth={120}>
                  <Numbered size={17} items={["Numbers and reports they couldn’t act on", "Confusion about what each metric meant"]} />
                </Labeled>
              </FadeIn>
            </div>
          </div>

          <FadeIn>
            <div className="mb-10">
              <Labeled title="What We Heard">
                <Numbered size={17} items={[
                  <>Donors chose Replate for <Key>operations, compliance, and tax savings</Key></>,
                  <>Which insights are useful <Key>depends on the industry and who is looking</Key></>,
                  <>Donating eases guilt, but <Key>wasted donations hurt trust</Key> in Replate</>,
                  <>The dashboard is <Key>hard to use and rarely opened</Key></>,
                  <>Recording waste has to be <Key>quick</Key>, ideally just a photo</>,
                ]} />
              </Labeled>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { t: "ROI > Mission", d: "Donors care about saving money first, ahead of the mission." },
              { t: "Impact = Retention", d: "Savings win the sale. Impact stories and real results keep donors." },
              { t: "Reports & Numbers", d: "Donors want clear numbers they can act on, especially across many locations." },
              { t: "Compliance ≠ Budget", d: "Rules create urgency, but don’t make companies willing to pay." },
            ].map((c, i) => (
              <FadeIn key={c.t} delay={i * 0.06}>
                <Card style={{ height: "100%", ...(i === 0 && { backgroundColor: ACCENT }) }}>
                  <p className="font-bold mb-3" style={{ fontSize: "20px", color: INK }}>{c.t}</p>
                  <p className="font-sans" style={{ ...small, ...(i === 0 && { color: INK_SOFT }) }}>{c.d}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ---------------- DESIGN ---------------- */}
        <section id="design" ref={el => { sectionRefs.current[2] = el; }} className={pad}>
          <FadeIn>
            <SectionTitle>Design</SectionTitle>
            <p className="font-sans mb-10" style={lead}>We brainstormed features around six themes, then graded every idea by impact and effort to decide what to build.</p>
          </FadeIn>

          <FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-[1.95fr_1fr] gap-6 items-center mb-3">
              <Shot src={ideation} alt="Brainstorming board with sticky notes grouped into six themes" />
              <Shot src={effortMatrix} alt="Effort matrix with feature ideas placed by impact and effort" className="max-w-[420px] mx-auto w-full" />
            </div>
            <p className="font-sans mb-12" style={caption}>First: ideas for insights, usability, influence, graphs, UI, and more. Second: the same ideas on the effort matrix.</p>
          </FadeIn>

          <FadeIn>
            <h3 className="font-bold mb-6" style={{ fontSize: "clamp(1.5rem, 2.5vw * var(--zoom-fix), 2rem)" }}>Key Decisions</h3>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {[
              { t: "Color Palette", d: "Accents that build hierarchy and give each color a clear meaning." },
              { t: "Donor Banner", d: "A personal greeting that opens with the donor’s impact." },
              { t: "Summary & Trends", d: "Key metrics first, in an order that’s easy to act on." },
              { t: "Money Conversion", d: "Savings and return shown openly, since donors look for them first." },
              { t: "Removed History", d: "It wasn’t actionable, so taking it out cleared the clutter." },
              { t: "Map", d: "Shows how far each donation reaches in the community." },
            ].map((c, i) => (
              <FadeIn key={c.t} delay={i * 0.05}>
                <Card style={{ height: "100%" }}>
                  <p className="font-bold mb-2" style={{ fontSize: "20px", color: INK }}>{c.t}</p>
                  <p className="font-sans" style={small}>{c.d}</p>
                </Card>
              </FadeIn>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-14">
            <FadeIn>
              <Carousel
                accent={ACCENT}
                autoPlay={3500}
                aspectRatio="1200 / 860"
                items={[wireframe1, wireframe2, wireframe3, wireframe4, wireframe5].map((src, i) => ({ src, alt: `Early wireframe of the donor dashboard, ${i + 1} of 5` }))}
              />
            </FadeIn>
            <FadeIn delay={0.06}>
              <p className="font-sans mb-6" style={lead}>Early wireframes explored different layouts. Three ideas made it to the final design.</p>
              <Labeled title="Kept" titleWidth={120}>
                <Numbered size={17} items={["A welcome heading", "Statistics that show donations", "A chatbot"]} />
              </Labeled>
            </FadeIn>
          </div>

          <FadeIn>
            <Labeled title="Branding">
              <p className="font-sans mb-6" style={text}>A new palette built on Replate&rsquo;s green, with Manrope as the typeface.</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-5">
                {[
                  ["Renewable Energy", "#2BB180"], ["Sage Green", "#E8EDDE"], ["Dark Spruce", "#2F4C31"], ["Burnt Orange", "#D27D00"],
                  ["Solid Turquoise", "#49ABCC"], ["Carbon Black", "#181F1C"], ["Mint Cream", "#EFF9F0"], ["White", "#FFFFFF"],
                ].map(([name, hex]) => (
                  <li key={name} className="w-[76px] text-center">
                    <span className="block mx-auto rounded-full" style={{ width: 48, height: 48, backgroundColor: hex, border: "1px solid rgba(24,26,24,0.15)" }} />
                    <span className="font-sans block mt-2" style={{ ...caption, lineHeight: 1.3 }}>{name}</span>
                  </li>
                ))}
              </ul>
            </Labeled>
          </FadeIn>
        </section>

        {/* ---------------- FINAL PRODUCT ---------------- */}
        <section id="final" ref={el => { sectionRefs.current[3] = el; }} className={pad}>
          <FadeIn>
            <SectionTitle>Final Product</SectionTitle>
            <p className="font-sans mb-12" style={lead}>
              A dashboard that greets donors with their impact, shows what changed, and puts a dollar value on their surplus.
            </p>
          </FadeIn>

          <div className="space-y-16">
            {FEATURES.map(f => (
              <div key={f.t} className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-12 items-center">
                <FadeIn>
                  {!f.before && <p className="font-sans font-bold mb-2" style={{ fontSize: "15px", color: GREEN }}>New feature</p>}
                  <h3 className="font-bold mb-3" style={{ fontSize: "clamp(1.5rem, 2.5vw * var(--zoom-fix), 2rem)", lineHeight: 1.15 }}>{f.t}</h3>
                  <p className="font-sans mb-5" style={text}>{f.d}</p>
                  <Numbered items={f.points} />
                  {f.before && (
                    <div className="mt-6 max-w-[340px]">
                      <p className="font-sans mb-2" style={caption}>Before</p>
                      <Shot src={f.before} alt={`${f.t} in the old dashboard`} sizes="340px" className="!rounded-lg" />
                    </div>
                  )}
                </FadeIn>
                <FadeIn delay={0.08}>
                  <Shot src={f.after} alt={f.alt} />
                </FadeIn>
              </div>
            ))}

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-12 items-center">
              <FadeIn>
                <p className="font-sans font-bold mb-2" style={{ fontSize: "15px", color: GREEN }}>New feature</p>
                <h3 className="font-bold mb-3" style={{ fontSize: "clamp(1.5rem, 2.5vw * var(--zoom-fix), 2rem)", lineHeight: 1.15 }}>Markus Bot</h3>
                <p className="font-sans mb-5" style={text}>We kept Replate&rsquo;s original mascot and gave him a new chat window, so donors can ask instead of search.</p>
                <Numbered items={["Suggested questions", "Donation history and report downloads", "Answers about tax savings"]} />
              </FadeIn>
              <FadeIn delay={0.08}>
                <Shot src={finalChatbot} alt="Markus Bot chat window with suggested questions about donations, reports, and taxes" className="max-w-[440px] mx-auto bg-white p-4" />
              </FadeIn>
            </div>
          </div>

          <FadeIn>
            <div className="mt-16">
              <Labeled title="What We Moved">
                <Numbered size={17} items={[
                  <><Key>What You Donated</Key> wasn&rsquo;t actionable on its own, so it became a graph in Trends over Time</>,
                  <><Key>Repeat Items</Key> and <Key>Surplus by Day of Week</Key> joined it there</>,
                  <><Key>By Location</Key> became the map</>,
                ]} />
              </Labeled>
            </div>
          </FadeIn>

          {/* Presentation slides */}
          <FadeIn>
            <p className="font-sans mb-6 mt-14" style={{ fontSize: "17px", fontWeight: 700, color: GREEN }}>Presentation Slides</p>
            <div
              className="rounded-2xl shadow-xl mx-auto"
              style={{ aspectRatio: "1920 / 1080", maxWidth: "90%", overflowY: "auto", overflowX: "hidden" }}
            >
              {Array.from({ length: 34 }, (_, i) => (
                <Image
                  key={i}
                  src={`/projects/replate/slides/slide-${String(i + 1).padStart(2, "0")}.webp`}
                  alt={`Replate donor dashboard presentation, slide ${i + 1}`}
                  width={1920}
                  height={1080}
                  sizes="(min-width: 1024px) 80vw, 95vw"
                  className="w-full h-auto block"
                />
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="font-sans mt-10" style={{ ...caption, lineHeight: 1.8 }}>
              Designed for Replate in Fall 2026. Project Lead: Paco Lau. Advised by Erin Pan and Sasha Khajanchi. Designers: Hanah Kim, Julie Hsu, Junho Choi, Kou Her, Stephanie Landeverde. Mentored by Anchit Desai and Jess Bradley.
            </p>
          </FadeIn>
        </section>
      </div>

      <CaseStudyEnd num="10" />

      <div ref={footerWrapRef}>
        <Footer />
      </div>
    </>
  );
}
