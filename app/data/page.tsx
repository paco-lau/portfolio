import data from "../../assets/about/paco-data.webp";
import WorkIndex from "../components/WorkIndex";
import { dataProjects, DATA_FILTERS } from "../lib/projects";

export const metadata = {
  title: "Data",
  description: "Data science projects by Paco Lau: machine learning, modeling, simulation and research, from aurora images to Medicare fraud detection.",
};

export default function DataPage() {
  return (
    <WorkIndex
      title="Data"
      drawing={{ src: data, alt: "Cartoon of Paco holding up a chart" }}
      items={dataProjects}
      categories={["All", ...DATA_FILTERS]}
      pinned="12"
      emptyText={dataProjects.length === 0 ? "No data projects yet." : "No projects in this category yet."}
    />
  );
}
