"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";
import CtaButton from "../../components/CtaButton";
import Footer from "../../components/Footer";
import { Band, Card, CaseStudyEnd, Claim, FadeIn, FlowArrow, Impact, Numbered, Point, ResultCards, SectionRail, Shot, SlideDeck, StoryHero, SubTitle } from "../CaseStudy";

import logo from "../../../assets/projects/design/global-inheritance/global-inheritance-logo.webp";
import oldHome from "../../../assets/projects/design/global-inheritance/old-home.webp";
import wireframeCoachella from "../../../assets/projects/design/global-inheritance/wireframe-coachella.png";
import wireframeCallToArtists from "../../../assets/projects/design/global-inheritance/wireframe-call-to-artists.png";
import wireframePrograms from "../../../assets/projects/design/global-inheritance/wireframe-programs.png";
import wireframeAbout from "../../../assets/projects/design/global-inheritance/wireframe-about.png";
import finalLanding from "../../../assets/projects/design/global-inheritance/final-landing.png";
import finalAbout from "../../../assets/projects/design/global-inheritance/final-about.png";
import finalProgram from "../../../assets/projects/design/global-inheritance/final-program.png";
import finalNews from "../../../assets/projects/design/global-inheritance/final-news.png";
import finalDonate from "../../../assets/projects/design/global-inheritance/final-donate.png";
import finalGetInvolved from "../../../assets/projects/design/global-inheritance/final-get-involved.png";
import finalPartnerships from "../../../assets/projects/design/global-inheritance/final-partnerships.webp";
import finalContact from "../../../assets/projects/design/global-inheritance/final-contact.webp";
import finalArtists from "../../../assets/projects/design/global-inheritance/final-artists.webp";

const BLUE = "#0B6BA0"; // the banner's blue, dark enough for cream text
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

const List = ({ items }: { items: React.ReactNode[] }) => <Numbered accent={BLUE} size={17} items={items} />;

const TAKEAWAYS = [
  { t: "Show the mission and the incentives fast", items: ["Clear, short language", "Visual hierarchy", "Program highlights", "Visual storytelling", "Measurable outcomes", "Testimonials"] },
  { t: "Guide people toward taking action", items: ["Buttons and links", "Calls to action throughout", "Shorter pages", "Action confirmation", "Program and event filters", "Grouped categories"] },
];

const WIREFRAMES = [
  { src: wireframeCoachella, t: "Coachella", d: "New: activations and volunteer sign-up" },
  { src: wireframeCallToArtists, t: "Call to Artists", d: "New: apply and join the artist community" },
  { src: wireframePrograms, t: "Programs", d: "New: a gallery of every initiative" },
  { src: wireframeAbout, t: "About", d: "Refreshed: mission, history, milestones" },
];

// sampled from the style guide in the deck
const PALETTE = [
  { name: "Primary", colors: [["Dark Sea", "#0A3C4B"], ["Butter", "#FEF5DA"], ["Tangerine", "#FF8600"]] },
  { name: "Secondary", colors: [["Sea", "#8EBFF0"], ["Matcha", "#B5B500"], ["Blush", "#F55F88"], ["Blue Tint", "#93DAD7"]] },
];

const PAGES: { t: string; d: string; points: string[]; src: StaticImageData }[] = [
  { t: "Landing", src: finalLanding, d: "Leads with the mission, impact numbers, partners, and initiatives, so it\u2019s easy to learn and stay engaged.", points: ["Globe that shows impact", "Program cards", "Quick sign-up"] },
  { t: "About", src: finalAbout, d: "Tells the mission and history through animation and interactive storytelling.", points: ["Mission statement", "Timeline", "Impact metrics"] },
  { t: "Programs", src: finalProgram, d: "Shows the wide range of programs in one lively, browsable place.", points: ["Program card carousel", "Image gallery", "Recent updates"] },
  { t: "News", src: finalNews, d: "Collects news coverage, blog posts, and press features.", points: ["Sorting", "Most recent news first", "Key tags highlighted"] },
  { t: "Donate", src: finalDonate, d: "Builds trust by showing where the money goes, with ways to donate up front.", points: ["Clear breakdown of funds", "Easy ways to donate", "Testimonials"] },
  { t: "Get Involved", src: finalGetInvolved, d: "Brings volunteer opportunities together, so people can find a cause they care about.", points: ["Current opportunities", "Organized in one database", "Frequently asked questions"] },
];

const FIXES = [
  ["The site\u2019s purpose was unclear and text-heavy", "The landing page opens with the mission and impact numbers"],
  ["Pages were scattered and repeated each other", "A permanent navigation bar and a clearer site structure"],
  ["Volunteering and donating weren\u2019t obvious", "Frequent calls to action and one volunteer hub"],
  ["Visuals, testimonials, and impact were underused", "An impact globe, a timeline, and testimonials"],
];

/** One redesigned page at a time. */
function PageViewer() {
  const [index, setIndex] = useState(0);
  const p = PAGES[index];
  return (
    <>
      <div className="flex flex-wrap gap-2.5">
        {PAGES.map((x, i) => (
          <button key={x.t} onClick={() => setIndex(i)} aria-pressed={i === index} className={`min-h-11 px-5 rounded-full border border-[#181a18] font-sans font-semibold cursor-pointer ${i === index ? "bg-[#7EC8E3]" : ""}`}>{x.t}</button>
        ))}
      </div>
      <div aria-live="polite" className="grid grid-cols-1 lg:grid-cols-[1fr_1.8fr] gap-8 lg:gap-10 items-center mt-8">
        <div>
          <h4 className="font-bold mb-3" style={{ fontSize: "28px", lineHeight: 1.15 }}>{p.t}</h4>
          <p className="font-sans mb-5" style={text}>{p.d}</p>
          <List items={p.points} />
        </div>
        <Shot key={p.t} src={p.src} alt={`Redesigned ${p.t} page`} className="bg-white" />
      </div>
    </>
  );
}

export default function GlobalInheritanceCaseStudyPage() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const footerWrapRef = useRef<HTMLDivElement | null>(null);

  return (
    <>
      <SectionRail accent={BLUE} onColor={{ accent: "#7EC8E3", text: CREAM }} sectionRefs={sectionRefs} footerWrapRef={footerWrapRef} sections={SECTIONS} />

      <StoryHero
        ref={el => { sectionRefs.current[0] = el; }}
        bg={BLUE}
        dark
        logo={logo}
        logoAlt="Global Inheritance"
        kicker="An art-driven nonprofit at festivals like Coachella"
        title="Brand & Website Re-Design"
        visual={<Shot eager src={finalLanding} alt="Redesigned landing page that says Together we can tackle the world's biggest problems, with a Get Involved button" />}
        facts={[
          ["My role", "Website UI/UX Designer"],
          ["Team", "1 lead, 6 designers, 2 advisors, 1 mentor"],
          ["When", "February - May 2026"],
        ]}
      >
        <div><CtaButton href="#slides">See the slides</CtaButton></div>
      </StoryHero>

      <Band id="background" ref={el => { sectionRefs.current[1] = el; }} title="Background">
        <FadeIn><Claim>The website wasn&rsquo;t keeping up with the work</Claim></FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">
            <Point title="What is Global Inheritance?">A 501(c)(3) nonprofit that uses art to inspire action on environmental and social issues.</Point>
            <Point title="What do they do?">Installations, Carpoolchella, speaker series, and cultural activations at festivals like Coachella.</Point>
            <Point title="Where did I fit in?">I was one of six designers. I worked on the research, the personas, the wireframes, and the final UI.</Point>
          </div>
        </FadeIn>
        <FadeIn>
          <Card style={{ backgroundColor: BLUE, color: CREAM }}>
            <p className="font-sans text-[17px]">The question</p>
            <p className="font-bold mt-3 max-w-[52ch]" style={{ fontSize: "clamp(1.35rem, 2.4vw * var(--zoom-fix), 1.9rem)", lineHeight: 1.3 }}>How might we redesign Global Inheritance&rsquo;s website to sustainably communicate its year-round impact, ensure intentionality, and inspire broader connections to take action?</p>
          </Card>
        </FadeIn>
      </Band>

      <Band id="research" ref={el => { sectionRefs.current[2] = el; }} title="Research" bg={SAND}>
        <FadeIn><Claim>People cared, but the site didn&rsquo;t show them what to do</Claim></FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <SubTitle>1. We audited the old site</SubTitle>
            <List items={[
              <><strong>Clarity:</strong> the purpose was unclear, and the pages were heavy with text.</>,
              <><strong>Navigation:</strong> pages were scattered, repeated, and long. People prefer simple browsing they can filter.</>,
              <><strong>Actions:</strong> volunteering and donating weren&rsquo;t obvious, and nothing guided people to a next step.</>,
              <><strong>Visuals:</strong> key information was buried, and visuals, testimonials, and impact were underused.</>,
            ]} />
          </FadeIn>
          <FadeIn delay={0.06}>
            <Shot src={oldHome} alt="Old Global Inheritance home page that says Together we can inspire millions, with a Submit Art button" />
            <p className="font-sans mt-3" style={caption}>The old home page. Its main button was &ldquo;Submit Art.&rdquo;</p>
          </FadeIn>
        </div>

        <FadeIn>
          <SubTitle>2. We compared four similar organizations</SubTitle>
          <p className="font-sans mb-6" style={text}>The Ocean Cleanup, Eventbrite, Catchafire, and charity: water.</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-9">
            <Point rule={BLUE} title="What works">Strong, contrasting branding, and credibility backed by statistics and evidence.</Point>
            <Point rule={BLUE} title="What doesn&rsquo;t">Too much text, too many competing buttons, and navigation that changes from page to page.</Point>
          </div>
        </FadeIn>

        <FadeIn>
          <SubTitle>3. We surveyed nine past volunteers</SubTitle>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">
            <Point rule={BLUE} title="Signing up had friction">The sign-up flow added extra steps between being interested and getting involved.</Point>
            <Point rule={BLUE} title="It&rsquo;s more than the cause">Volunteers come for the events, the environmental mission, and career growth.</Point>
            <Point rule={BLUE} title="Incentives weren&rsquo;t clear">Almost no one felt the incentives for volunteering were clearly communicated.</Point>
          </div>
        </FadeIn>
      </Band>

      <Band id="design" ref={el => { sectionRefs.current[3] = el; }} title="Design">
        <FadeIn><Claim>Two takeaways from the research guided the design</Claim></FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-9">
            {TAKEAWAYS.map(k => (
              <Point key={k.t} rule={BLUE} title={k.t}>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 mt-3 list-disc pl-5">
                  {k.items.map(i => <li key={i}>{i}</li>)}
                </ul>
              </Point>
            ))}
          </div>
        </FadeIn>

        <FadeIn>
          <SubTitle>We wireframed three new pages and a refreshed About</SubTitle>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {WIREFRAMES.map(w => (
              <figure key={w.t}>
                <div className="relative rounded-xl overflow-hidden bg-white shadow-lg" style={{ aspectRatio: "380 / 682" }}>
                  <Image src={w.src} alt={`Wireframe of the ${w.t} page`} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-contain object-top" />
                </div>
                <figcaption className="font-sans mt-3" style={caption}><strong className="block text-[17px] text-[#181a18]">{w.t}</strong>{w.d}</figcaption>
              </figure>
            ))}
          </div>
        </FadeIn>

        <FadeIn>
          <SubTitle>The brand got a lighter tone and a second palette</SubTitle>
          <div className="flex flex-wrap gap-x-14 gap-y-8">
            {PALETTE.map(g => (
              <div key={g.name} className="font-sans">
                <p className="font-bold mb-3" style={text}>{g.name}</p>
                <div className="flex gap-5">
                  {g.colors.map(([name, hex]) => (
                    <div key={name} className="flex flex-col items-center gap-2" style={caption}>
                      <span className="size-14 rounded-full border border-[#181a18]/15" style={{ backgroundColor: hex }} />{name}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </Band>

      <Band id="final" ref={el => { sectionRefs.current[4] = el; }} title="Final Product" bg={SAND}>
        <FadeIn><Claim>Every page now has a clear job and a way to get involved</Claim></FadeIn>
        <FadeIn><PageViewer /></FadeIn>
        <FadeIn>
          <SubTitle>Partnerships, Contact, and Call to Artists</SubTitle>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {([[finalPartnerships, "Partnerships"], [finalContact, "Contact"], [finalArtists, "Call to Artists"]] as const).map(([src, t]) => (
              <Shot key={t} src={src} alt={`Redesigned ${t} page`} sizes="(min-width: 640px) 30vw, 95vw" />
            ))}
          </div>
          <p className="font-sans mt-6" style={text}><strong>Coachella</strong> is the tenth page. It brings the energy of the event online, with activations, volunteer requirements, and a simple sign-up form.</p>
        </FadeIn>
      </Band>

      <Band id="results" ref={el => { sectionRefs.current[5] = el; }} title="Results">
        <FadeIn><Claim>Each problem from the audit got an answer in the design</Claim></FadeIn>
        <ResultCards bg={BLUE} cards={[
          { n: "10", t: "Pages redesigned.", d: "All of them share one visual system." },
          { n: "3", t: "New pages.", d: "Coachella, Call to Artists, and Programs each got a home of their own." },
          { n: "4 of 4", t: "Audit problems addressed.", d: "Clarity, navigation, actions, and visuals." },
        ]} />
        <FadeIn>
          <table className="w-full table-fixed text-left font-sans text-[17px] leading-snug [&_:is(th,td)]:align-middle">
            <thead>
              <tr className="border-b-2 border-[#181a18] text-[15px]">
                <th scope="col" className="pb-3 font-medium">What we found</th>
                <td className="w-13 md:w-24" />
                <th scope="col" className="pb-3 font-medium">What we designed</th>
              </tr>
            </thead>
            <tbody>
              {FIXES.map(([found, designed]) => (
                <tr key={found} className="border-b border-[#181a18]/25">
                  <th scope="row" className="py-4 font-normal">{found}</th>
                  <td className="py-4"><span className="flex justify-center"><FlowArrow color={BLUE} /></span></td>
                  <td className="py-4 font-bold">{designed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </FadeIn>
      </Band>

      <Impact
        ref={el => { sectionRefs.current[6] = el; }}
        claim="I worked on the site from the first audit to the final UI"
        rows={[
          ["Contributed to the competitive analysis and website audit", "Four problems for the redesign to solve"],
          ["Helped turn the survey findings into personas and takeaways", "Two personas and two takeaways that guided the design"],
          ["Designed wireframes with the team", "Layouts for three new pages and a refreshed About page"],
          ["Designed final UI with the team", "Ten pages that share one visual system"],
        ]}
      />

      <Band id="slides" ref={el => { sectionRefs.current[7] = el; }} title="Slides" bg={BLUE} color={CREAM}>
        <SlideDeck project="global-inheritance" count={41} width={1920} height={1080} alt="Global Inheritance brand and website re-design presentation" />
        <p className="font-sans text-[15px] leading-relaxed max-w-[90ch]">
          A collaboration between ICB and Global Inheritance in Spring 2026. Project Lead: Katie Wang. Advised by Taylor Tsan and Tanvi Patil. Designers: Paco Lau, Georgia Hadley, Julie Hsu, Katie Hion, Sasha Khajanchi, Shaylyn Tran. Mentored by Eric Ritz.
        </p>
      </Band>

      <CaseStudyEnd num="02" />

      <div ref={footerWrapRef}>
        <Footer />
      </div>
    </>
  );
}
