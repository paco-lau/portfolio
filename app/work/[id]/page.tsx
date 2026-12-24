import { notFound } from "next/navigation";
import Footer from "../../components/Footer";
import { projects, workMetadata } from "../../lib/projects";
import { CaseStudyEnd, CaseStudyHero } from "../CaseStudy";

// Header details for projects whose full case study isn't written yet.
// Accents are sampled from each banner.
const headers: Record<string, { company: string; title: string; role: string; accent: string }> = {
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
        banner={project.banner}
        accent={header.accent}
      />
      <CaseStudyEnd num={id} title="Case study coming soon" intro="In the meantime, check out my other work:" />
      <Footer />
    </>
  );
}
