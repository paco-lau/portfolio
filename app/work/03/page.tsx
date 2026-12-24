"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import CtaButton from "../../components/CtaButton";
import Footer from "../../components/Footer";
import { Band, Card, CaseStudyEnd, Claim, FadeIn, GithubLink, Impact, Point, ResultCards, SectionRail, Shot, SlideDeck, StoryHero, SubTitle } from "../CaseStudy";

import logo from "../../../assets/projects/design/gotourglobal/gotourglobal-logo.webp";
import mapWebsite from "../../../assets/projects/design/gotourglobal/map-website.webp";
import mapApp from "../../../assets/projects/design/gotourglobal/map-app.webp";
import explore from "../../../assets/projects/design/gotourglobal/app-explore.webp";
import search from "../../../assets/projects/design/gotourglobal/app-search.webp";
import trips from "../../../assets/projects/design/gotourglobal/app-trips.webp";
import itinerary from "../../../assets/projects/design/gotourglobal/app-itinerary.webp";
import profile from "../../../assets/projects/design/gotourglobal/app-profile.webp";
import payments from "../../../assets/projects/design/gotourglobal/app-payments.webp";
import order from "../../../assets/projects/design/gotourglobal/app-order.webp";
import posts from "../../../assets/projects/design/gotourglobal/app-posts.webp";

const CORAL = "#CC6F51"; // from the banner
const RUST = "#8F3A20"; // the same coral, dark enough for text on cream and cream text on top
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

const slide = (n: number) => `/projects/gotourglobal/slides/slide-${n}.webp`;

const SCREENS: { t: string; d: string; src: StaticImageData }[] = [
  { t: "Explore", d: "Browse popular trips and trips nearby", src: explore },
  { t: "Search", d: "Filter by destination, date, and trip type", src: search },
  { t: "Trips", d: "Upcoming and past trips in one place", src: trips },
  { t: "Itinerary", d: "A plan for each day of the trip", src: itinerary },
  { t: "Profile", d: "Your trips, posts, and payments", src: profile },
  { t: "Payments", d: "What you owe and when it\u2019s due", src: payments },
  { t: "Order summary", d: "Pay in full or pick a monthly plan", src: order },
  { t: "Posts", d: "Share photos and reviews afterward", src: posts },
];

export default function GoTourGlobalCaseStudyPage() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const footerWrapRef = useRef<HTMLDivElement | null>(null);

  return (
    <>
      <SectionRail accent={RUST} onColor={{ accent: INK, text: INK }} sectionRefs={sectionRefs} footerWrapRef={footerWrapRef} sections={SECTIONS} />

      <StoryHero
        ref={el => { sectionRefs.current[0] = el; }}
        bg={CORAL}
        logo={logo}
        kicker="GoTourGlobal, a group travel company"
        title="Mobile App"
        visual={
          <div className="flex justify-center gap-6">
            <Image src={explore} alt="Explore screen with popular trips and trips nearby" loading="eager" sizes="240px" className="w-[45%] max-w-[240px] h-auto" />
            <Image src={itinerary} alt="Itinerary screen with a day-by-day plan for Paris" loading="eager" sizes="240px" className="w-[45%] max-w-[240px] h-auto" />
          </div>
        }
        facts={[
          ["My role", "UX Engineer"],
          ["Team", "1 project manager, 4 UX designers, 1 UX engineer"],
          ["When", "February - May 2026"],
        ]}
      >
        <div><CtaButton href="#slides">See the slides</CtaButton></div>
        <GithubLink secondary href="https://github.com/paco-lau/gotourglobal_mobile" />
      </StoryHero>

      <Band id="background" ref={el => { sectionRefs.current[1] = el; }} title="Background">
        <FadeIn><Claim>Planning a trip is stressful, and it travels with you</Claim></FadeIn>
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">
            <Point title="What is GoTourGlobal?">A company that runs curated group trips and plans travel from start to finish.</Point>
            <Point title="What was the problem?">Most of it happened through an inquiry form and a website that was hard to get around. They wanted a mobile app.</Point>
            <Point title="Where did I fit in?">I was the UX engineer. While the designers worked on screens, I figured out how to build the app, then coded it.</Point>
          </div>
        </FadeIn>
        <FadeIn>
          <Card style={{ backgroundColor: RUST, color: "#F5F0E8" }}>
            <p className="font-sans text-[17px]">The question</p>
            <p className="font-bold mt-3 max-w-[50ch]" style={{ fontSize: "clamp(1.35rem, 2.4vw * var(--zoom-fix), 1.9rem)", lineHeight: 1.3 }}>How might we create a seamless mobile app that makes travelers feel at ease, and encourages stress-free travel on the go?</p>
          </Card>
        </FadeIn>
      </Band>

      <Band id="research" ref={el => { sectionRefs.current[2] = el; }} title="Research" bg={SAND}>
        <FadeIn><Claim>Travelers want fast navigation, order, and useful filters</Claim></FadeIn>
        <FadeIn>
          <SubTitle>We studied other travel apps and the old site</SubTitle>
          <p className="font-sans mb-6" style={text}>Luxe Travel, Airbnb, Black &amp; Traveled, and GoTourGlobal&rsquo;s own website.</p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">
            <Point rule={RUST} title="What works">Interactive maps, daily itineraries, expense tracking, booking in one app, and clean layouts with a strong navigation bar.</Point>
            <Point rule={RUST} title="What doesn&rsquo;t">Weak search and filters, no clear hierarchy, long scrolls, and calling support for unusual problems.</Point>
            <Point rule={RUST} title="GoTourGlobal&rsquo;s site">A good range of trips for different travelers, but the pages were cluttered and some links were broken.</Point>
          </div>
        </FadeIn>
        <FadeIn>
          <SubTitle>Three insights</SubTitle>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">
            <Point rule={RUST} title="Navigation">Fast, and easy to reach while they&rsquo;re on the go.</Point>
            <Point rule={RUST} title="Bookings and payments">One clear, organized place to manage them.</Point>
            <Point rule={RUST} title="Filters">Ones that help them find the kind of trip they want.</Point>
          </div>
        </FadeIn>
        <FadeIn>
          <SubTitle>Four kinds of travelers</SubTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-9">
            <Point rule={RUST} title="The parent">Travels with kids and grandparents. Needs activities everyone enjoys, stroller access, and no hidden costs.</Point>
            <Point rule={RUST} title="The solo traveler">Worries about safety. Needs solo itineraries, tips on neighborhoods and transit, and local events.</Point>
            <Point rule={RUST} title="The wellness traveler">Tired of the same suggestions. Wants a beautiful trip with fitness classes along the way.</Point>
            <Point rule={RUST} title="The group planner">Plans for a lot of friends. Needs a shared itinerary, split expenses, and a way to vote.</Point>
          </div>
        </FadeIn>
      </Band>

      <Band id="design" ref={el => { sectionRefs.current[3] = el; }} title="Design">
        <FadeIn><Claim>We cut a sprawling website down to three tabs</Claim></FadeIn>
        <FadeIn>
          <p className="font-sans mb-6" style={text}>We mapped the website first, then simplified it for mobile. With Explore, Trips, and Profile, your bookings are never more than a tap or two away.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <figure><Shot src={mapWebsite} alt="Map of the website's structure, branching in many directions" /><figcaption className="font-sans mt-3" style={caption}>The website</figcaption></figure>
            <figure><Shot src={mapApp} alt="Map of the app's simpler structure" /><figcaption className="font-sans mt-3" style={caption}>The app</figcaption></figure>
          </div>
        </FadeIn>
        <FadeIn>
          <SubTitle>From paper to screens</SubTitle>
          <p className="font-sans mb-6" style={text}>We went from paper sketches to gray wireframes to mid-fi screens in color. Each round cut more clutter, the main complaint about the old site.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {([[11, "Paper sketches of the app screens"], [13, "Mid-fidelity screens for profile, search, and itinerary"]] as const).map(([n, alt]) => (
              <div key={n} className="rounded-2xl overflow-hidden shadow-lg">
                <Image src={slide(n)} alt={alt} width={1920} height={1080} sizes="(min-width: 640px) 42vw, 95vw" className="w-full h-auto block" />
              </div>
            ))}
          </div>
        </FadeIn>
      </Band>

      <Band id="final" ref={el => { sectionRefs.current[4] = el; }} title="Final Product" bg={SAND}>
        <FadeIn><Claim>The whole trip lives in one app, from search to photos</Claim></FadeIn>
        <FadeIn>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {SCREENS.map(s => (
              <figure key={s.t}>
                <Image src={s.src} alt={`${s.t} screen`} sizes="(min-width: 1024px) 20vw, 45vw" className="w-full max-w-[240px] h-auto mx-auto" />
                <figcaption className="font-sans mt-4 text-center" style={caption}><strong className="block text-[17px] text-[#181a18]">{s.t}</strong>{s.d}</figcaption>
              </figure>
            ))}
          </div>
        </FadeIn>
      </Band>

      <Band id="results" ref={el => { sectionRefs.current[5] = el; }} title="Results">
        <FadeIn><Claim>The designs became an app you can tap through</Claim></FadeIn>
        <ResultCards bg={RUST} cards={[
          { n: "6", t: "Screens coded.", d: "Explore, Search, Trips, Itinerary, Profile, and Payments." },
          { n: "3", t: "Tabs.", d: "Swipe or tap between Explore, Trips, and Profile." },
          { n: "1", t: "Codebase.", d: "React Native runs the same code on iPhone and Android." },
        ]} />
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-9">
            <Point title="What works">Search has a calendar, trip types, and a visitor count. Trips switch between upcoming and past, and the Paris itinerary changes by day.</Point>
            <Point title="How it&rsquo;s built">React Native with TypeScript, which catches mistakes before they reach a phone.</Point>
            <Point title="What&rsquo;s left">It&rsquo;s a prototype with sample trips. The order summary and posts screens are designed but not coded yet.</Point>
          </div>
        </FadeIn>
      </Band>

      <Impact
        ref={el => { sectionRefs.current[6] = el; }}
        claim="I took the app from hi-fi designs to working code"
        rows={[
          ["Helped with the research and competitive audit", "Three insights that shaped the app"],
          ["Chose React Native and TypeScript", "One codebase for both iPhone and Android"],
          ["Coded the main screens from the designs", "Six screens you can tap through on a phone"],
          ["Built swiping between tabs", "Quick navigation on the go, the first thing travelers asked for"],
        ]}
      />

      <Band id="slides" ref={el => { sectionRefs.current[7] = el; }} title="Slides" bg={CORAL}>
        <SlideDeck project="gotourglobal" count={18} width={1920} height={1080} alt="GoTourGlobal midpoint presentation" />
        <p className="font-sans text-[15px] leading-relaxed max-w-[90ch]">
          These are from our midpoint presentation, before I coded the app. A UX at Berkeley project for GoTourGlobal in Spring 2026. Project Manager: Kiana George. UX Designers: Jannet Rashid, Tim Lee, Sahnon Panggabean, Camila Fernandez. UX Engineer: Paco Lau.
        </p>
      </Band>

      <CaseStudyEnd num="03" />

      <div ref={footerWrapRef}>
        <Footer />
      </div>
    </>
  );
}
