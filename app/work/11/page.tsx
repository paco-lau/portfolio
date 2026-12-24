"use client";

import Image from "next/image";
import { useRef } from "react";
import CtaButton from "../../components/CtaButton";
import Footer from "../../components/Footer";
import { Band, Card, CaseStudyEnd, Claim, FadeIn, Impact, Point, ResultCards, SectionRail, SlideDeck, StoryHero, SubTitle } from "../CaseStudy";

import logo from "../../../assets/projects/data-science/healthcare-fraud/datagood-logo.webp";

const MAROON = "#4A1E28"; // from the banner
const CREAM = "#F5F0E8";
const SAND = "#e8e3db";

const SECTIONS = [
  { id: "overview", label: "Overview", onColor: true },
  { id: "background", label: "Background" },
  { id: "data", label: "Data" },
  { id: "approach", label: "Approach" },
  { id: "results", label: "Results" },
  { id: "impact", label: "My Impact" },
  { id: "next", label: "Next Steps" },
  { id: "slides", label: "Slides", onColor: true },
];

const text: React.CSSProperties = { fontSize: "17px", lineHeight: 1.55 };
const caption: React.CSSProperties = { fontSize: "15px", color: "rgba(24,26,24,0.7)" };

const knn = { src: "/projects/healthcare-fraud/knn-scores.webp", w: 790, h: 490, alt: "Histogram of kNN outlier scores for fraud and non-fraud providers; fraud-labeled providers stretch into the long right tail" };
const intervals = { src: "/projects/healthcare-fraud/prediction-intervals.webp", w: 649, h: 470, alt: "Scatter plot of predicted vs actual reimbursement with the 95% prediction interval; points above the upper line are flagged" };

const models = { src: "/projects/healthcare-fraud/model-scores.webp", w: 2048, h: 717, alt: "Score distributions by fraud label for the baseline and full models; fraud cases spike at 1.0 in both, higher in the full model" };

/** A notebook chart on a white card, so matplotlib's white background sits cleanly. */
function Chart({ src, alt, w, h, eager = false }: typeof knn & { eager?: boolean }) {
  return (
    <div className="rounded-2xl overflow-hidden shadow-lg bg-white p-4">
      <Image src={src} alt={alt} sizes="(min-width: 1024px) 80vw, 95vw" width={w} height={h} loading={eager ? "eager" : "lazy"} className="w-full h-auto block" />
    </div>
  );
}

/** Big number with a line under it. */
function Stat({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <div className="font-sans">
      <p className="font-bold mb-3" style={{ fontSize: "3.25rem", lineHeight: 1, letterSpacing: "-0.03em", color: MAROON }}>{value}</p>
      <p style={text}>{children}</p>
    </div>
  );
}

// Per provider, medians
const compare = [
  { metric: "Excess dollars above the expected range", fraud: "$19,483", clean: "$0" },
  { metric: "Largest one-week spike in excess", fraud: "$8,653", clean: "$0" },
  { metric: "Weeks with claims on file", fraud: "19", clean: "4" },
  { metric: "Worst week\u2019s share of flagged claims", fraud: "50%", clean: "0%" },
];

export default function HealthcareFraudCaseStudyPage() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const footerWrapRef = useRef<HTMLDivElement | null>(null);

  return (
    <>
      <SectionRail accent={MAROON} onColor={{ accent: "#7EC8E3", text: CREAM }} sectionRefs={sectionRefs} footerWrapRef={footerWrapRef} sections={SECTIONS} />

      <StoryHero
        ref={el => { sectionRefs.current[0] = el; }}
        bg={MAROON}
        dark
        logo={logo}
        kicker="DataGood at Berkeley, research project"
        title="Medicare Claims Risk Modeling"
        tagline="Can claims data show which providers deserve a closer look? Yes, once you compare each claim to what it should have cost."
        visual={<Chart eager {...knn} />}
        facts={[
          ["My role", "Data Science Researcher"],
          ["Team", "2 project managers, 4 data science researchers"],
          ["When", "February - May 2026"],
        ]}
      >
        <div><CtaButton href="#slides">See the slides</CtaButton></div>
      </StoryHero>

      <Band id="background" ref={el => { sectionRefs.current[1] = el; }} title="Background">
        <FadeIn><Claim>Medicare fraud often looks like billing a little too much</Claim></FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">
            <Point title="What is DataGood?">A UC Berkeley club for data science for social good. This was one of its research projects.</Point>
            <Point title="What was the problem?">Fraud usually isn&rsquo;t one obviously fake bill. It&rsquo;s a provider who bills a little more than they should, a little more often, for a long time.</Point>
            <Point title="Where did I fit in?">I was one of four researchers, with two project managers. Each week we built a new way to score providers in Python, and I wrote up what each one was telling us.</Point>
          </div>
        </FadeIn>
        <FadeIn>
          <Card style={{ backgroundColor: MAROON, color: CREAM }}>
            <p className="font-sans text-[17px] opacity-80">The question</p>
            <p className="font-bold mt-3 max-w-[40ch]" style={{ fontSize: "clamp(1.35rem, 2.4vw * var(--zoom-fix), 1.9rem)", lineHeight: 1.3 }}>Using only claims data, can we tell which providers are worth a closer look?</p>
          </Card>
        </FadeIn>
      </Band>

      <Band id="data" ref={el => { sectionRefs.current[2] = el; }} title="Data" bg={SAND}>
        <FadeIn><Claim>A big bill isn&rsquo;t suspicious on its own</Claim></FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">
            <Stat value="40,007">inpatient claims after cleaning</Stat>
            <Stat value="2,021">providers in our 30,000-claim sample, each labeled fraud or not</Stat>
            <Stat value="57.6%">accuracy of a first model using just two dollar amounts, barely better than guessing</Stat>
          </div>
        </FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">
            <Point rule={MAROON} title="The dataset">Public Medicare claims, with each provider labeled as potential fraud or not. I focused on inpatient claims, and the final model added outpatient ones.</Point>
            <Point rule={MAROON} title="Cleaning and features">I used length of stay, diagnosis and procedure code counts, and the 20 most common diagnosis groups. I dropped negative payouts and stays over 30 days.</Point>
            <Point rule={MAROON} title="Why that model fell short">It only saw the reimbursement and deductible. A long stay with many procedures should cost a lot, so we needed to know what each claim should have cost.</Point>
          </div>
        </FadeIn>
      </Band>

      <Band id="approach" ref={el => { sectionRefs.current[3] = el; }} title="Approach">
        <FadeIn><Claim>Three signals, then one model that uses them all</Claim></FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <SubTitle>1. Is this claim too expensive?</SubTitle>
            <div className="font-sans space-y-4" style={text}>
              <p>I fit a regression that predicts a claim&rsquo;s payout from its length of stay, code counts, and diagnosis group, with a 95% prediction interval. Anything above that range was flagged, and the amount over it counted as <strong>excess dollars</strong>.</p>
              <p>Adding context nearly doubled what the model explained (R&sup2; from 0.09 to 0.17). Each extra procedure code added about $3,692 to the expected payout. About <strong>4.4% of claims</strong> were flagged.</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.06}>
            <Chart {...intervals} />
            <p className="font-sans mt-3" style={caption}>Each dot is a claim. Dots above the dashed blue line cost more than the 95% range allows.</p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <SubTitle>2. Does this provider look like anyone else?</SubTitle>
            <div className="font-sans space-y-4" style={text}>
              <p>We gave each provider a profile: claim count, share flagged, number flagged, total excess, and biggest single excess. After scaling, a kNN score measured how far each one sits from its 10 closest neighbors.</p>
              <p>The average score for fraud-labeled providers was <strong>almost double</strong> (0.094 vs. 0.054). A high score is a strong red flag, but a low one doesn&rsquo;t clear a provider.</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.06}>
            <Chart {...knn} />
            <p className="font-sans mt-3" style={caption}>Non-fraud providers cluster near zero. The long tail to the right is almost all fraud-labeled.</p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <SubTitle>3. Did something spike?</SubTitle>
            <p className="font-sans" style={text}>An overall profile can hide a provider who&rsquo;s fine most of the year, then has one really bad week. So I grouped every claim by week and looked at each provider&rsquo;s worst week, average week, and how often they had any flagged claim.</p>
          </FadeIn>
          <FadeIn delay={0.06}>
            <Card>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <Stat value="9 of 10">providers with the biggest one-week spike were labeled fraud</Stat>
                <Stat value="$53.5K">the single worst week of excess billing we found</Stat>
              </div>
            </Card>
          </FadeIn>
        </div>

        <FadeIn>
          <SubTitle>4. What happens when one model uses it all?</SubTitle>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-9 mb-8">
            <Point rule={MAROON} title="Baseline model">Number of claims, claim size, total billing, and the mix of inpatient and outpatient claims.</Point>
            <Point rule={MAROON} title="Full model">Adds the share of claims above expected cost, excess dollars, billing per patient, kNN scores, and weekly patterns.</Point>
          </div>
          <Chart {...models} />
          <p className="font-sans mt-3" style={caption}>Each provider&rsquo;s fraud score, from 0 to 1. Left: baseline. Right: full model.</p>
        </FadeIn>
      </Band>

      <Band id="results" ref={el => { sectionRefs.current[4] = el; }} title="Results" bg={SAND}>
        <FadeIn><Claim>The full model flagged more fraud with higher confidence</Claim></FadeIn>
        <ResultCards bg={MAROON} cardBg={CREAM} cards={[
          { n: "225 vs. 200", t: "Fraud cases at the top score.", d: "The full model gave its highest score to about 225, up from about 200 for the baseline." },
          { n: "10 of 10", t: "Most excess dollars.", d: "Every provider in the top 10 was labeled fraud." },
          { n: "10 of 10", t: "Most isolated.", d: "The 10 providers furthest from their peers were all labeled fraud." },
        ]} />
        <FadeIn>
          <SubTitle>The typical provider in each group</SubTitle>
          <table className="w-full text-left font-sans [&_:is(th,td)]:py-3.5 [&_:is(th,td)]:align-middle [&_:is(th,td):not(:first-child)]:pl-4 [&_:is(th,td):not(:first-child)]:text-right" style={text}>
            <thead>
              <tr className="border-b-2 border-[#181a18]">
                <th scope="col" className="font-medium">Median, per provider</th>
                <th scope="col" className="font-bold">Fraud</th>
                <th scope="col" className="font-medium">Not fraud</th>
              </tr>
            </thead>
            <tbody>
              {compare.map(r => (
                <tr key={r.metric} className="border-b border-[#181a18]/25">
                  <th scope="row" className="font-normal">{r.metric}</th>
                  <td className="font-bold" style={{ color: MAROON }}>{r.fraud}</td>
                  <td>{r.clean}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">
            <Point title="The tradeoff">The full model was slower to clear honest providers. Their scores centered around 0.2, instead of close to 0.</Point>
            <Point title="Small overbilling adds up">The top provider, PRV52019, billed about $483K above what the model expected across 511 claims. Only 6.3% of its claims were flagged.</Point>
            <Point title="Why it takes three signals">They catch different patterns: steady overbilling, a few huge claims, and short bursts.</Point>
          </div>
        </FadeIn>
      </Band>

      <Impact
        ref={el => { sectionRefs.current[5] = el; }}
        claim="The signals I worked on went into the final fraud model"
        rows={[
          ["Cleaned the inpatient claims and built the features", "40,007 claims ready to model"],
          ["Built the regression with prediction intervals", "Excess dollars and the share of claims above expected cost, both used in the full model"],
          ["Worked on the kNN outlier scores for providers", "A peer comparison in the full model, whose top 10 were all labeled fraud"],
          ["Built the weekly spike metrics", "Weekly billing patterns in the full model, which an overall profile can hide"],
        ]}
      />

      <Band id="next" ref={el => { sectionRefs.current[6] = el; }} title="Next Steps" bg={SAND}>
        <FadeIn><Claim>Unusual isn&rsquo;t always fraud</Claim></FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7">
            <Point rule={MAROON} title="More clinical context">A rare, expensive illness can look like an outlier too.</Point>
            <Point rule={MAROON} title="Stronger models">Try Random Forest and Gradient Boosting.</Point>
            <Point rule={MAROON} title="A tougher test">Score providers the model hasn&rsquo;t seen before.</Point>
            <Point rule={MAROON} title="Better timing">Look at billing patterns beyond weekly totals.</Point>
          </div>
        </FadeIn>
      </Band>

      <Band id="slides" ref={el => { sectionRefs.current[7] = el; }} title="Slides" bg={MAROON} color={CREAM}>
        <SlideDeck project="healthcare-fraud" count={17} width={1920} height={1080} alt="Healthcare Fraud Detection and Analysis presentation" />
        <p className="font-sans text-[15px] leading-relaxed max-w-[90ch] opacity-80">
          DataGood at Berkeley, Spring 2026. Project Managers: Zen Huang and Kristen Li. Team: Mirabelle Anderson, Raina Bae, Paco Lau, Yaneri Sanchez.
        </p>
      </Band>

      <CaseStudyEnd num="11" />

      <div ref={footerWrapRef}>
        <Footer />
      </div>
    </>
  );
}
