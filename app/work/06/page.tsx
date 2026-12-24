"use client";

import Image from "next/image";
import { useRef } from "react";
import CtaButton from "../../components/CtaButton";
import Footer from "../../components/Footer";
import { Band, Card, CaseStudyEnd, Claim, FadeIn, FlowArrow, GithubLink, Impact, Point, ResultCards, SectionRail, Shot, SlideDeck, StoryHero, SubTitle } from "../CaseStudy";

import logo from "../../../assets/projects/design/millpond-research/millpond-logo.webp";
import newHome from "../../../assets/projects/design/millpond-research/new-home.webp";
import oldHome from "../../../assets/projects/design/millpond-research/old-home.webp";
import moodboard from "../../../assets/projects/design/millpond-research/moodboard.webp";
import guidelines from "../../../assets/projects/design/millpond-research/guidelines.webp";
import wireframeHome from "../../../assets/projects/design/millpond-research/wireframe-home.webp";
import wireframeProducts from "../../../assets/projects/design/millpond-research/wireframe-products.webp";
import wireframeResources from "../../../assets/projects/design/millpond-research/wireframe-resources.webp";
import homeDesign from "../../../assets/projects/design/millpond-research/home-design.webp";
import homeCoded from "../../../assets/projects/design/millpond-research/home-coded.webp";
import companyDesign from "../../../assets/projects/design/millpond-research/company-design.webp";
import companyCoded from "../../../assets/projects/design/millpond-research/company-coded.webp";
import resourcesDesign from "../../../assets/projects/design/millpond-research/resources-design.webp";
import resourcesCoded from "../../../assets/projects/design/millpond-research/resources-coded.webp";

const NAVY = "#021F45"; // from the banner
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

const FINDINGS = [
  ["People don\u2019t trust AI governance", "Use clear, human language and visuals"],
  ["The technology is overwhelming", "Break ideas into simple explanations"],
  ["The brand looks different everywhere", "Build one design system"],
  ["Visitors don\u2019t get the \u201cwhy\u201d", "Explain the problem before the product"],
  ["Stakeholders want proof of value", "Put metrics and outcomes up front"],
];

const WIREFRAMES = [
  { src: wireframeHome, t: "Home", d: "Explains the problem before the product" },
  { src: wireframeProducts, t: "Products", d: "Breaks each tool into plain language" },
  { src: wireframeResources, t: "Resources", d: "Lets people dig deeper on their own time" },
];

const PAGES = [
  { t: "Home", design: homeDesign, coded: homeCoded },
  { t: "Company", design: companyDesign, coded: companyCoded },
  { t: "Resources", design: resourcesDesign, coded: resourcesCoded },
];

export default function MillPondCaseStudyPage() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const footerWrapRef = useRef<HTMLDivElement | null>(null);

  return (
    <>
      <SectionRail accent={NAVY} onColor={{ accent: "#7EC8E3", text: CREAM }} sectionRefs={sectionRefs} footerWrapRef={footerWrapRef} sections={SECTIONS} />

      <StoryHero
        ref={el => { sectionRefs.current[0] = el; }}
        bg={NAVY}
        dark
        logo={logo}
        kicker="Mill Pond Research, an AI security startup"
        title="Brand & Website Re-Design"
        visual={<Shot eager src={newHome} alt="Redesigned Mill Pond Research home page that says Secure the Future for Enterprise AI" />}
        facts={[
          ["My role", "UX Designer & Engineer"],
          ["Team", "1 lead, 4 UX designers, 2 UX engineers, 2 mentors"],
          ["When", "September - December 2025"],
        ]}
      >
        <div><CtaButton href="#slides">See the slides</CtaButton></div>
        <GithubLink secondary href="https://github.com/design-millpondresearch/millpond-uxab-frontend" />
      </StoryHero>

      <Band id="background" ref={el => { sectionRefs.current[1] = el; }} title="Background">
        <FadeIn><Claim>New visitors were coming, and the site was hard to follow</Claim></FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">
            <Point title="What is Mill Pond?">An AI governance and security startup. It monitors AI in real time, filters and protects prompts, and coordinates AI tools for large companies.</Point>
            <Point title="Why now?">TechCrunch had just picked them for its Startup Battlefield 200, so a lot of new people were about to land on the site.</Point>
            <Point title="Where did I fit in?">I was one of six people on the team. I helped design the site, then coded it with one other engineer.</Point>
          </div>
        </FadeIn>
        <FadeIn>
          <Card style={{ backgroundColor: NAVY, color: CREAM }}>
            <p className="font-sans text-[17px] opacity-80">The question</p>
            <p className="font-bold mt-3 max-w-[54ch]" style={{ fontSize: "clamp(1.35rem, 2.4vw * var(--zoom-fix), 1.9rem)", lineHeight: 1.3 }}>How might we build trust and clarity around Mill Pond Research&rsquo;s AI governance solutions, so organizations can easily understand, adopt, and feel confident in their AI oversight?</p>
          </Card>
        </FadeIn>
      </Band>

      <Band id="research" ref={el => { sectionRefs.current[2] = el; }} title="Research" bg={SAND}>
        <FadeIn><Claim>The old site was hard to understand and hard to trust</Claim></FadeIn>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <SubTitle>Four problems kept coming up</SubTitle>
            <ul className="font-sans space-y-3 list-disc pl-5" style={text}>
              <li>AI governance felt opaque, confusing, and hard to trust.</li>
              <li>Mill Pond&rsquo;s value was buried in dense, technical language.</li>
              <li>The message was too general and didn&rsquo;t speak to specific audiences.</li>
              <li>The brand wasn&rsquo;t consistent, and nothing set it apart.</li>
            </ul>
          </FadeIn>
          <FadeIn delay={0.06}>
            <Shot src={oldHome} alt="Old Mill Pond Research home page with a block of text beside a TechCrunch graphic" />
            <p className="font-sans mt-3" style={caption}>The old home page.</p>
          </FadeIn>
        </div>
        <FadeIn>
          <SubTitle>Each finding pointed to a fix</SubTitle>
          <table className="w-full table-fixed text-left font-sans text-[17px] leading-snug [&_:is(th,td)]:align-middle">
            <thead>
              <tr className="border-b-2 border-[#181a18] text-[15px]">
                <th scope="col" className="pb-3 font-medium">What we found</th>
                <td className="w-13 md:w-24" />
                <th scope="col" className="pb-3 font-medium">What the design should do</th>
              </tr>
            </thead>
            <tbody>
              {FINDINGS.map(([found, fix]) => (
                <tr key={found} className="border-b border-[#181a18]/25">
                  <th scope="row" className="py-4 font-normal">{found}</th>
                  <td className="py-4"><span className="flex justify-center"><FlowArrow color={NAVY} /></span></td>
                  <td className="py-4 font-bold">{fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </FadeIn>
      </Band>

      <Band id="design" ref={el => { sectionRefs.current[3] = el; }} title="Design">
        <FadeIn><Claim>Calm and serious, so people can trust it with their AI</Claim></FadeIn>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <SubTitle>1. Finding the look</SubTitle>
            <p className="font-sans" style={text}>We started with a moodboard: deep navy, soft blues, a warm off-white, and a classic serif paired with a clean sans. The brand had to feel steady, not flashy.</p>
          </FadeIn>
          <FadeIn delay={0.06}><Shot src={moodboard} alt="Moodboard with the color palette, typography, and imagery" /></FadeIn>
        </div>

        <FadeIn>
          <SubTitle>2. Wireframing the three pages that mattered most</SubTitle>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {WIREFRAMES.map(w => (
              <figure key={w.t}>
                <div className="relative rounded-xl overflow-hidden bg-white shadow-lg" style={{ aspectRatio: "502 / 748" }}>
                  <Image src={w.src} alt={`Wireframe of the ${w.t} page`} fill sizes="(min-width: 640px) 28vw, 95vw" className="object-cover object-top" />
                </div>
                <figcaption className="font-sans mt-3" style={caption}><strong className="block text-[17px] text-[#181a18]">{w.t}</strong>{w.d}</figcaption>
              </figure>
            ))}
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <SubTitle>3. Writing the brand guidelines</SubTitle>
            <p className="font-sans" style={text}>They cover the logo, type scale, and colors, so Mill Pond&rsquo;s team can keep everything consistent after we hand it off.</p>
          </FadeIn>
          <FadeIn delay={0.06}><Shot src={guidelines} alt="Brand guidelines for the logo, typography, and color" /></FadeIn>
        </div>
      </Band>

      <Band id="final" ref={el => { sectionRefs.current[4] = el; }} title="Final Product" bg={SAND}>
        <FadeIn><Claim>We designed the site, then built it in code</Claim></FadeIn>
        <FadeIn>
          <p className="font-sans" style={text}>It leads with the problem, explains each product in plain language, and puts proof where people look for it. We built it in React and Tailwind CSS and put it online with Vercel.</p>
        </FadeIn>
        {PAGES.map(p => (
          <FadeIn key={p.t}>
            <SubTitle>{p.t}</SubTitle>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {([["Design", p.design], ["Coded", p.coded]] as const).map(([kind, src]) => (
                <figure key={kind}>
                  <div className="relative rounded-2xl overflow-hidden bg-white shadow-lg" style={{ aspectRatio: "3 / 2" }}>
                    <Image src={src} alt={`${p.t} page, ${kind.toLowerCase()} version`} fill sizes="(min-width: 640px) 42vw, 95vw" className="object-cover object-top" />
                  </div>
                  <figcaption className="font-sans mt-3" style={caption}>{kind}</figcaption>
                </figure>
              ))}
            </div>
          </FadeIn>
        ))}
      </Band>

      <Band id="results" ref={el => { sectionRefs.current[5] = el; }} title="Results">
        <FadeIn><Claim>The company took over our code and kept building on it</Claim></FadeIn>
        <ResultCards bg={NAVY} cards={[
          { n: "5", t: "Pages coded.", d: "Home, Company, Resources, and one for each product, WorkBench and Xilos." },
          { n: "9 weeks", t: "From research to code.", d: "Discovery, wireframes, hi-fi design, then the front end." },
          { n: "1", t: "Brand kit.", d: "Guidelines and a design system the whole company can use." },
        ]} />
        <FadeIn>
          <p className="font-sans mb-6" style={text}>Mill Pond&rsquo;s own team started working in our code in January 2026. They have rebuilt parts of the site since, so it looks different today.</p>
          <CtaButton href="https://millpondresearch.com" newTab>Visit the site today</CtaButton>
        </FadeIn>
      </Band>

      <Impact
        ref={el => { sectionRefs.current[6] = el; }}
        claim="I helped design the site, then coded many of its pages"
        rows={[
          ["Worked on the brand and page designs with the team", "A brand kit, a design system, and hi-fi pages"],
          ["Coded the Company, Resources, WorkBench, and Xilos pages", "Designs turned into working pages in React and Tailwind CSS"],
          ["Made the site responsive and added a mobile menu", "A site that works on phones as well as desktops"],
          ["Added page effects and fixed spacing, buttons, and links", "A cleaner site to hand over to the company"],
        ]}
      />

      <Band id="slides" ref={el => { sectionRefs.current[7] = el; }} title="Slides" bg={NAVY} color={CREAM}>
        {/* slide 10 is an embedded Figma prototype that exports as a blank frame */}
        <SlideDeck project="millpond-research" count={16} skip={10} width={1920} height={1080} alt="Mill Pond Research final presentation" />
        <p className="font-sans text-[15px] leading-relaxed max-w-[90ch] opacity-80">
          A UX at Berkeley project for Mill Pond Research in Fall 2025. Team: Sophie Faustinelli, Zachary Liang, Paco Lau, Anika Wong, Laurice Corpuz, Priya Patel.
        </p>
      </Band>

      <CaseStudyEnd num="06" />

      <div ref={footerWrapRef}>
        <Footer />
      </div>
    </>
  );
}
