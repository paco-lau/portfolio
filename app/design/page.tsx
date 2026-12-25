import designer from "../../assets/about/paco-designer.webp";
import WorkIndex from "../components/WorkIndex";
import { projects, DESIGN_CATEGORIES } from "../lib/projects";

export const metadata = {
  title: "Design",
  description: "UI/UX, brand and web design projects by Paco Lau, including work for Mozilla Firefox, Replate, Global Inheritance and Mill Pond Research.",
};

// Data-only projects live on the Data tab; cross-disciplinary ones appear in both.
const visible = projects.filter(p => !p.current && p.categories.some(c => DESIGN_CATEGORIES.includes(c)));

export default function DesignPage() {
  return (
    <WorkIndex
      title="Design"
      drawing={{ src: designer, alt: "Cartoon of Paco in a red beret holding a giant pencil" }}
      items={visible}
      categories={["All", ...DESIGN_CATEGORIES]}
      pinned="05"
      emptyText="No projects in this category yet."
    />
  );
}
