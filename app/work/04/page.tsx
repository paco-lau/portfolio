"use client";

import { useRef } from "react";
import CtaButton from "../../components/CtaButton";
import Footer from "../../components/Footer";
import { Band, CaseStudyEnd, Claim, FadeIn, Impact, Point, SectionRail, Shot, StoryHero, SubTitle } from "../CaseStudy";

import logo from "../../../assets/projects/data-science/healthcare-fraud/datagood-logo.webp";
import springBack from "../../../assets/projects/design/datagood-merch-design/spring-back.webp";
import springFront from "../../../assets/projects/design/datagood-merch-design/spring-front.webp";
import bearPattern from "../../../assets/projects/design/datagood-merch-design/bear-pattern.webp";
import bearStand from "../../../assets/projects/design/datagood-merch-design/bear-stand.webp";
import bearFly from "../../../assets/projects/design/datagood-merch-design/bear-fly.webp";
import fallSketch from "../../../assets/projects/design/datagood-merch-design/fall-sketch.webp";
import fallBack from "../../../assets/projects/design/datagood-merch-design/fall-back.webp";
import fallFront from "../../../assets/projects/design/datagood-merch-design/fall-front.webp";
import flyerFront from "../../../assets/projects/design/datagood-merch-design/flyer-front.webp";
import flyerBack from "../../../assets/projects/design/datagood-merch-design/flyer-back.webp";

const BLACK = "#14060A"; // DataGood's black, with a little of its red
const ROSE = "#9B2C45"; // its pink, dark enough to read on cream
const CREAM = "#F5F0E8";
const SAND = "#e8e3db";

const SECTIONS = [
  { id: "overview", label: "Overview", onColor: true },
  { id: "background", label: "Background" },
  { id: "mascot", label: "Mascot" },
  { id: "merch", label: "Merch" },
  { id: "flyer", label: "Flyer", onColor: true },
  { id: "impact", label: "My Impact" },
];

const text: React.CSSProperties = { fontSize: "17px", lineHeight: 1.55 };

export default function DataGoodCaseStudyPage() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const footerWrapRef = useRef<HTMLDivElement | null>(null);

  return (
    <>
      <SectionRail accent={ROSE} onColor={{ accent: "#F29C9C", text: CREAM }} sectionRefs={sectionRefs} footerWrapRef={footerWrapRef} sections={SECTIONS} />

      <StoryHero
        ref={el => { sectionRefs.current[0] = el; }}
        bg={BLACK}
        dark
        logo={logo}
        kicker="DataGood at Berkeley, data science for social good"
        title="Marketing & Merchandise"
        visual={<Shot eager src={springBack} alt="Back of a black hoodie covered in line-drawn bears around a pink heart" />}
        facts={[
          ["My role", "Vice President of Marketing"],
          ["What I made", "Mascot art, hoodies, and a flyer"],
          ["When", "February 2026 - Present"],
        ]}
      >
        <div><CtaButton href="#merch">See the merch</CtaButton></div>
        <div><CtaButton secondary newTab href="https://datagood.studentorg.berkeley.edu">Visit DataGood</CtaButton></div>
      </StoryHero>

      <Band id="background" ref={el => { sectionRefs.current[1] = el; }} title="Background">
        <FadeIn><Claim>Half heart, half data</Claim></FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">
            <Point title="What is DataGood?">A UC Berkeley club that partners with nonprofits on data science and machine learning projects, pro bono.</Point>
            <Point title="What&rsquo;s the idea?">One symbol runs through everything: a heart that&rsquo;s solid on one side and a graph of dots and lines on the other.</Point>
            <Point title="Where did I fit in?">I joined as a researcher in February 2026 and became Vice President of Marketing in May.</Point>
          </div>
        </FadeIn>
      </Band>

      <Band id="mascot" ref={el => { sectionRefs.current[2] = el; }} title="Mascot" bg={SAND}>
        <FadeIn><Claim>A patched-up bear makes data feel friendly</Claim></FadeIn>
        <FadeIn>
          <p className="font-sans" style={text}>The bear wears its heart as a patch over one eye. It can hold up a chart, or drift off with a heart that&rsquo;s half graph.</p>
        </FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Shot src={bearStand} alt="Cartoon bear with a heart-shaped eye patch, holding a drawing of the DataGood heart" />
            <Shot src={bearFly} alt="Sleeping cartoon bear attached to a heart by graph lines" />
          </div>
        </FadeIn>
      </Band>

      <Band id="merch" ref={el => { sectionRefs.current[3] = el; }} title="Merch">
        <FadeIn><Claim>One hoodie design for each semester</Claim></FadeIn>

        <FadeIn>
          <SubTitle>Spring 2026: a crowd of bears</SubTitle>
          <p className="font-sans mb-6" style={text}>I drew the bear in different poses and packed them around the heart. White lines keep it bold on black, and pink is saved for the heart.</p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <Shot src={bearPattern} alt="Line drawings of bears packed around a pink heart" sizes="(min-width: 1024px) 28vw, 95vw" />
            <Shot src={springBack} alt="Back of the spring hoodie with the bear design" sizes="(min-width: 1024px) 28vw, 95vw" />
            <Shot src={springFront} alt="Front of the spring hoodie with a small DG logo" sizes="(min-width: 1024px) 28vw, 95vw" />
          </div>
        </FadeIn>

        <FadeIn>
          <SubTitle>Fall 2026: a city in a heart</SubTitle>
          <p className="font-sans mb-6" style={text}>The solid half fills up with a skyline and icons for health, food, plants, and money, the kinds of things data can help with. The other half stays a graph. On the front, the club&rsquo;s name takes the same shape.</p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <Shot src={fallSketch} alt="Early drawing of the city half of the heart" sizes="(min-width: 1024px) 28vw, 95vw" />
            <Shot src={fallBack} alt="Back of the fall hoodie with the city heart, Berkeley, CA, and DataGood FA26" sizes="(min-width: 1024px) 28vw, 95vw" />
            <Shot src={fallFront} alt="Front of the fall hoodie with DataGood lettered in the shape of a heart" sizes="(min-width: 1024px) 28vw, 95vw" />
          </div>
        </FadeIn>
      </Band>

      <Band id="flyer" ref={el => { sectionRefs.current[4] = el; }} title="Flyer" bg={BLACK} color={CREAM}>
        <FadeIn><Claim>Recruiting, drawn as a trip through space</Claim></FadeIn>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12 items-center">
          <FadeIn>
            <div className="space-y-8">
              <Point rule={CREAM} title="Front">The neon logo and the club in five words: data science for social good.</Point>
              <Point rule={CREAM} title="Back">A dashed path links every step in order, from open applications to decisions, so new students can see what comes next.</Point>
              <Point rule={CREAM} title="Style">Black, pink, and circuit lines keep it matched to the merch.</Point>
            </div>
          </FadeIn>
          <FadeIn delay={0.06}>
            <div className="grid grid-cols-2 gap-6">
              <Shot src={flyerFront} alt="Front of the fall 2026 flyer with the neon DG logo" sizes="(min-width: 1024px) 26vw, 45vw" />
              <Shot src={flyerBack} alt="Back of the fall 2026 flyer with the recruiting timeline" sizes="(min-width: 1024px) 26vw, 45vw" />
            </div>
          </FadeIn>
        </div>
      </Band>

      <Impact
        ref={el => { sectionRefs.current[5] = el; }}
        claim="I gave the club one look across its merch and recruiting"
        rows={[
          ["Drew the bear in a range of poses", "Art that works on its own or as a pattern"],
          ["Designed the spring and fall hoodies", "A new design for each semester, tied together by one heart"],
          ["Designed the fall 2026 flyer", "Every recruiting date, in order, on one page"],
        ]}
      />

      <CaseStudyEnd num="04" />

      <div ref={footerWrapRef}>
        <Footer />
      </div>
    </>
  );
}
