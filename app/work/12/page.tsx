"use client";

import Image from "next/image";
import { useRef } from "react";
import CtaButton from "../../components/CtaButton";
import Footer from "../../components/Footer";
import { Band, Card, CaseStudyEnd, Claim, FadeIn, GithubLink, Impact, MiniBars, Numbered, Point, SectionRail, StoryHero, Waffle, useSeen } from "../CaseStudy";

import sky1 from "../../../assets/projects/data-science/ssl-aurora/sky-1.webp";
import sky2 from "../../../assets/projects/data-science/ssl-aurora/sky-2.webp";
import sky3 from "../../../assets/projects/data-science/ssl-aurora/sky-3.webp";
import sky4 from "../../../assets/projects/data-science/ssl-aurora/sky-4.webp";
import sslLogo from "../../../assets/projects/data-science/ssl-aurora/ssl-logo.webp";
import sslPoster from "../../../assets/projects/data-science/ssl-aurora/ssl-poster.webp";

const NAVY = "#091F40"; // the SSL navy from the banner
const CREAM = "#F5F0E8";
const SAND = "#e8e3db";

const SECTIONS = [
  { id: "overview", label: "Overview", onColor: true },
  { id: "background", label: "Background" },
  { id: "approach", label: "Approach" },
  { id: "results", label: "Results" },
  { id: "impact", label: "My Impact" },
  { id: "next", label: "Next Steps" },
  { id: "poster", label: "Poster", onColor: true },
];

const results = [
  { model: "Smoothing", f1: 0.48 },
  { model: "Single photo", f1: 0.47 },
  { model: "GRU with history", f1: 0.42 },
  { model: "GRU without history", f1: 0.40 },
  { model: "Chance", f1: 0.17 },
];

const bigNumber: React.CSSProperties = { fontSize: "clamp(3.5rem, 6vw * var(--zoom-fix), 4.75rem)", lineHeight: 1, letterSpacing: "-0.04em" };
const cardText: React.CSSProperties = { fontSize: "17px", lineHeight: 1.5 };

/** The 95% interval on a -2 to +8 scale; the bar crossing the zero line is the point. */
function Interval() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} role="img" aria-label="95% confidence interval from -0.7 to +6.7, estimate +1.8, crossing zero">
      <div className="relative h-8">
        <span className="absolute top-0 bottom-0 w-px" style={{ left: "20%", backgroundColor: "rgba(9,31,64,0.6)" }} />
        {/* the estimate lands first, then the interval spreads out from it (origin = +1.8's spot on the bar) */}
        <span className="absolute top-1/2 -translate-y-1/2 h-1.5 rounded-full transition-transform duration-1000 ease-out delay-500 motion-reduce:transition-none" style={{ left: "13%", width: "74%", backgroundColor: "rgba(9,31,64,0.4)", transformOrigin: "33.8% 50%", scale: seen ? "1 1" : "0 1" }} />
        <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full transition-[scale] duration-500 ease-out motion-reduce:transition-none" style={{ left: "38%", backgroundColor: NAVY, scale: seen ? 1 : 0 }} />
      </div>
      <div className="relative h-5 font-sans text-[13px]">
        {[["13%", "\u22120.7"], ["20%", "0"], ["38%", "+1.8"], ["87%", "+6.7"]].map(([left, label]) => (
          <span key={label} className="absolute -translate-x-1/2" style={{ left }}>{label}</span>
        ))}
      </div>
    </div>
  );
}

export default function SSLCaseStudyPage() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const footerWrapRef = useRef<HTMLDivElement | null>(null);

  return (
    <>
      <SectionRail accent={NAVY} onColor={{ accent: "#7EC8E3", text: CREAM }} sectionRefs={sectionRefs} footerWrapRef={footerWrapRef} sections={SECTIONS} />

      <StoryHero
        ref={el => { sectionRefs.current[0] = el; }}
        bg={NAVY}
        dark
        logo={sslLogo}
        kicker="Space Sciences Lab, UC Berkeley"
        title="Auroral Image Classification"
        tagline="Do earlier sky photos help a model spot aurora? Not clearly. The labels it learned from were the bigger problem."
        visual={
          <div className="grid grid-cols-2 gap-1 max-w-[460px] mx-auto">
            {/* the circle trims the black corners off each photo */}
            {[sky1, sky2, sky3, sky4].map((src, i) => (
              <Image key={i} src={src} alt={`All-sky camera photo ${i + 1} of 4`} loading="eager" sizes="230px" className="w-full h-auto [clip-path:circle(44.5%)]" />
            ))}
          </div>
        }
        facts={[
          ["My role", "Data Science Researcher, temporal models"],
          ["Team", "1 senior researcher, 7 researchers, 1 mentor"],
          ["When", "September - December 2026"],
        ]}
      >
        <div><CtaButton href="#poster">See the poster</CtaButton></div>
        <GithubLink secondary href="https://github.com/ML-for-AGO-All-Sky-Imager" />
      </StoryHero>

      <Band id="background" ref={el => { sectionRefs.current[1] = el; }} title="Background">
        <FadeIn><Claim>Thirty years of sky photos, and most have no labels</Claim></FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">
            <Point title="What is the Space Sciences Lab?">UC Berkeley&rsquo;s research lab for space physics. It helps run NASA&rsquo;s THEMIS mission, whose ground cameras photograph the aurora.</Point>
            <Point title="What was the problem?">The Antarctic Geophysical Observatory (AGO) has 30 years of mostly unlabeled sky photos. A model that labels them could open up that archive.</Point>
            <Point title="Where did I fit in?">I joined through Berkeley Data Discovery, as one of 8 student researchers. My group worked on temporal models.</Point>
          </div>
        </FadeIn>
        <FadeIn>
          <Card style={{ backgroundColor: NAVY, color: CREAM }}>
            <p className="font-sans text-[17px] opacity-80">The question</p>
            <p className="font-bold mt-3 max-w-[40ch]" style={{ fontSize: "clamp(1.35rem, 2.4vw * var(--zoom-fix), 1.9rem)", lineHeight: 1.3 }}>Does a model label aurora better when it also sees the 30 to 60 minutes before each photo?</p>
          </Card>
        </FadeIn>
      </Band>

      <Band id="approach" ref={el => { sectionRefs.current[2] = el; }} title="Approach" bg={SAND}>
        <FadeIn><Claim>One pipeline, four models, the same photos</Claim></FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7">
            <Point rule={NAVY} title="Embed">Crop one camera field and turn it into features with a frozen DINOv2 model.</Point>
            <Point rule={NAVY} title="Add history">Attach photos from the previous 0, 30 or 60 minutes of the same night, with the time gaps.</Point>
            <Point rule={NAVY} title="Compare">Run four models on the same photos. The GRU without history is the control, so any gain comes from the history.</Point>
            <Point rule={NAVY} title="Score">Macro-F1, so rare labels count equally. A paired bootstrap tests if a gap is real.</Point>
          </div>
        </FadeIn>
        <FadeIn><Claim>Before using real photos, I checked the pipeline</Claim></FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">
            {[
              { n: "81%", t: "It matches published work", d: "The OATH paper reports about 82% on the same benchmark." },
              { n: "0.998", t: "It finds a planted pattern", d: "The GRU with history caught it, at 0.998 F1. The control scored only 0.26." },
              { n: "Chance", t: "It isn\u2019t fooled by noise", d: "With random labels, every model scored at chance, so none saw the test data in training." },
            ].map(c => (
              <div key={c.n}>
                <p className="font-bold mb-3" style={{ fontSize: "3.25rem", lineHeight: 1, letterSpacing: "-0.03em", color: NAVY }}>{c.n}</p>
                <Point title={c.t}>{c.d}</Point>
              </div>
            ))}
          </div>
        </FadeIn>
      </Band>

      <Band id="results" ref={el => { sectionRefs.current[3] = el; }} title="Results">
        <FadeIn><Claim>Unreliable labels were the real limit, not missing history</Claim></FadeIn>
        {/* [&>div]:h-full lets the fade wrapper, and so the card, fill the row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans [&>div]:h-full">
          <FadeIn>
            <Card style={{ height: "100%", backgroundColor: NAVY, color: CREAM, display: "flex", flexDirection: "column", gap: "1rem" }}>
              <p className="font-bold" style={bigNumber}>21%</p>
              <p className="mb-auto" style={cardText}><strong>Labels rarely agreed.</strong> Two label sets for the same 500 photos matched 21% of the time, which is chance level (Cohen&rsquo;s &kappa; = 0.01).</p>
              <div className="max-w-[190px]"><Waffle on={CREAM} off="rgba(245,240,232,0.15)" filled={21} label="21 of 100 squares filled: 21% of photos got the same label from both label sets" /></div>
            </Card>
          </FadeIn>
          <FadeIn delay={0.06}>
            <Card style={{ height: "100%", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <p className="font-bold" style={bigNumber}>+1.8</p>
              <p className="mb-auto" style={cardText}><strong>History did not clearly help.</strong> The GRU gained 1.8 points of macro-F1, but the 95% interval includes zero.</p>
              <Interval />
            </Card>
          </FadeIn>
          <FadeIn delay={0.12}>
            <Card style={{ height: "100%", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <p className="font-bold" style={bigNumber}>0.48</p>
              <p className="mb-auto" style={cardText}><strong>Simple smoothing scored best.</strong> It beat both GRU models. Chance is 0.17.</p>
              <MiniBars accent={NAVY} flush max={0.5} bars={results.map(r => ({ label: r.model, value: r.f1, text: r.f1.toFixed(2) }))} />
            </Card>
          </FadeIn>
        </div>
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <Point title="Why it matters">No model score means much until the labels are reliable.</Point>
            <Point title="Limits of this test">
              <Numbered accent={NAVY} size={17} items={[
                "Small sample: 500 photos from 5 nights",
                "Half are labeled \u201cunsure,\u201d where most errors land, along with photos that have external light",
                "Weak label agreement makes every score noisy",
                "Only one feature model, DINOv2, was tested",
              ]} />
            </Point>
          </div>
        </FadeIn>
      </Band>

      <Impact
        ref={el => { sectionRefs.current[4] = el; }}
        claim="My tests moved the team from new models to fixing labels"
        rows={[
          ["Reproduced the published OATH benchmark", "The team got a baseline it could trust"],
          ["Built the Colab pipeline that compares four models on identical photos", "The team could test fairly whether earlier photos help"],
          ["Showed that weak labels, not the model, were the main limit", "The next step changed to one shared labeling rule"],
        ]}
      />

      <Band id="next" ref={el => { sectionRefs.current[5] = el; }} title="Next Steps" bg={SAND}>
        <FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7">
            <Point rule={NAVY} title="One labeling rule">Agree on one rule and 4 classes.</Point>
            <Point rule={NAVY} title="More photos">Rerun on the full set of about 5,000, split by night.</Point>
            <Point rule={NAVY} title="Other features">Compare DINOv2 with DINOv3 and THEMIS SimCLR.</Point>
            <Point rule={NAVY} title="Missing frames">Try GRU-D, which is built to handle gaps.</Point>
          </div>
        </FadeIn>
      </Band>

      <Band id="poster" ref={el => { sectionRefs.current[6] = el; }} title="Poster" bg={NAVY} color={CREAM}>
        <FadeIn>
          <Image
            src={sslPoster}
            alt="Research poster: Evaluating Auroral Image Classifiers for the Antarctic Geophysical Observatory"
            sizes="(min-width: 1024px) 80vw, 95vw"
            className="w-full h-auto rounded-2xl"
          />
        </FadeIn>
        <p className="font-sans text-[15px] leading-relaxed max-w-[90ch] opacity-80">
          Berkeley Data Discovery at the Space Sciences Laboratory, Fall 2026. Team: Paco Lau, Sumedh Borkar, Nandini Prasad, Harry Wang, Brayden Yang, Winston Lin, Nicholas Pedersen, Omar Aslai. Supervised by Yen-Jung Wu.
        </p>
      </Band>

      <CaseStudyEnd num="12" />

      <div ref={footerWrapRef}>
        <Footer />
      </div>
    </>
  );
}
