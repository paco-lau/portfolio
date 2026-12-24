import Image from "next/image";
import Footer from "../../components/Footer";
import { workMetadata } from "../../lib/projects";
import { CaseStudyEnd, StoryHero } from "../CaseStudy";
import ZippedLips from "../ZippedLips";

import drone from "../../../assets/projects/data-science/zipline/zipline-drone.webp";
import logo from "../../../assets/projects/data-science/zipline/zipline-logo.webp";

export const metadata = workMetadata("09");

/** Under an NDA, so there's a header but no case study */
export default function ZiplinePage() {
  return (
    <>
      <StoryHero
        bg="#643AED" // Zipline purple, from the banner
        dark
        logo={logo}
        kicker="Zipline, a drone delivery company"
        title="Split Risk Model & Simulator"
        visual={<Image src={drone} alt="Zipline delivery drone carrying a paper bag" loading="eager" sizes="420px" className="w-full max-w-[420px] h-auto mx-auto" />}
        facts={[
          ["My role", "Strategy Consultant"],
          ["Team", "1 lead, 6 strategy consultants, 1 mentor"],
          ["When", "September - December 2026"],
        ]}
      />
      <ZippedLips />
      <CaseStudyEnd num="09" />
      <Footer />
    </>
  );
}
