import { notFound } from "next/navigation";
import Footer from "../../components/Footer";
import { projects, workMetadata } from "../../lib/projects";
import { CaseStudyEnd, CaseStudyHero } from "../CaseStudy";
import ZippedLips from "../ZippedLips";

// Header details for projects whose full case study isn't written yet, or can't be (`nda` in projects.ts).
// Accents are sampled from each banner; light accents get ink badge text.
const headers: Record<string, { company: string; title: string; role: string; team?: string[]; accent: string; badgeText?: string }> = {
  "09": { company: "Zipline", title: "Split Risk Model & Simulator", role: "Strategy Consultant", team: ["1 Lead", "6 Strategy Consultants", "1 Mentor"], accent: "#643AED" },
  "04": { company: "DataGood at Berkeley", title: "Marketing & Merchandise", role: "Vice President of Marketing", accent: "#33151C" },
};

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return workMetadata((await params).id);
}

export default async function WorkPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find(p => p.num === id);
  const header = headers[id];
  if (!project || !header) notFound();

  return (
    <>
      <CaseStudyHero
        badge={`${header.company}\u2002|\u2002${project.sub}`}
        title={header.title}
        role={header.role}
        team={header.team}
        banner={project.banner}
        accent={header.accent}
        badgeText={header.badgeText}
      />
      {project.nda ? (
        <>
          <ZippedLips />
          <CaseStudyEnd num={id} />
        </>
      ) : <CaseStudyEnd num={id} title="Case study coming soon" intro="In the meantime, check out my other work:" />}
      <Footer />
    </>
  );
}
