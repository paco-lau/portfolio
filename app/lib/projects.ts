import firefoxBanner from "../../assets/projects/both/mozilla-firefox/firefox-banner.png";
import globalBanner from "../../assets/projects/design/global-inheritance/globalinheritance-banner.png";
import millpondBanner from "../../assets/projects/design/millpond-research/millpond-banner.png";
import gotourBanner from "../../assets/projects/design/gotourglobal/gotourglobal-banner.png";
import sslBanner from "../../assets/projects/data-science/ssl-aurora/ssl-banner.png";
import ziplineBanner from "../../assets/projects/data-science/zipline/zipline-banner.png";
import replateBanner from "../../assets/projects/design/replate/replate-banner.png";
import healthcareBanner from "../../assets/projects/data-science/healthcare-fraud/healthcare-fraud-banner.png";
import datagoodBanner from "../../assets/projects/design/datagood-merch-design/datagood-banner.png";

// `hover` is what the cursor says over the project's card; `nda` projects have no case study and are never recommended
export const projects = [
  {
    num: "04", title: "UC Berkeley DataGood Marketing", sub: "Feb 2026 - Current",
    gradient: "linear-gradient(135deg, #030001 0%, #030001 100%)",
    banner: datagoodBanner,
    categories: ["Brand", "Marketing"], pinned: false, current: false,
    hover: "View marketing work",
  },
  {
    num: "12", title: "UC Berkeley Space Sciences Lab Auroral Image Classification", sub: "Sep 2026 - Dec 2026",
    gradient: "linear-gradient(135deg, #1F4D3A 0%, #0B1C20 100%)",
    banner: sslBanner,
    categories: ["Data Science", "Machine Learning", "Modeling & Simulation", "Research"], pinned: false, current: false,
    hover: "View research",
  },
  {
    num: "09", title: "Zipline Split Risk Model & Simulator", sub: "Sep 2026 - Dec 2026",
    gradient: "linear-gradient(135deg, #1F3A4D 0%, #0B1620 100%)",
    banner: ziplineBanner,
    categories: ["Data Science", "Modeling & Simulation", "Product"], pinned: false, current: false, nda: true,
    hover: "View case study",
  },
  {
    num: "10", title: "Replate Dashboard Design", sub: "Sep 2026 - Dec 2026",
    gradient: "linear-gradient(135deg, #3D4A2A 0%, #161C0E 100%)",
    banner: replateBanner,
    categories: ["Brand", "Lead", "UI/UX", "Web"], pinned: false, current: false,
    hover: "View case study",
  },
  {
    num: "11", title: "UC Berkeley DataGood Healthcare Fraud Detection", sub: "Feb 2026 - May 2026",
    gradient: "linear-gradient(135deg, #4D1F2A 0%, #1C0B10 100%)",
    banner: healthcareBanner,
    categories: ["Data Science", "Machine Learning"], pinned: false, current: false,
    hover: "View analysis",
  },
  {
    num: "02", title: "Global Inheritance Brand & Website Re-Design", sub: "Feb 2026 - May 2026",
    gradient: "linear-gradient(135deg, #2A4A3A 0%, #0F1F18 100%)",
    banner: globalBanner,
    categories: ["Brand", "UI/UX", "Web"], pinned: false, current: false,
    hover: "View case study",
  },
  {
    num: "03", title: "GoTourGlobal Mobile App", sub: "Feb 2026 - May 2026",
    gradient: "linear-gradient(135deg, #5C3D6E 0%, #2A1A3A 100%)",
    banner: gotourBanner,
    categories: ["Coded", "Mobile", "UI/UX"], pinned: false, current: false,
    hover: "View case study",
  },
  {
    num: "05", title: "Mozilla Firefox Adaptive Performance Extension", sub: "Oct 2025 - Feb 2026",
    gradient: "linear-gradient(135deg, #A0522D 0%, #4A1A0A 100%)",
    banner: firefoxBanner,
    categories: ["Coded", "Data Science", "Modeling & Simulation", "Product", "UI/UX", "Web"], pinned: false, current: false,
    hover: "View case study",
  },
  {
    num: "06", title: "Mill Pond Research Brand & Website Re-Design", sub: "Sep 2025 - Dec 2025",
    gradient: "linear-gradient(135deg, #1A5276 0%, #0A2840 100%)",
    banner: millpondBanner,
    categories: ["Brand", "Coded", "Web", "UI/UX"], pinned: false, current: false,
    hover: "View case study",
  },
];

export type Project = typeof projects[number];

export const DATA_CATEGORY = "Data Science";
export const DESIGN_CATEGORIES = ["Brand", "Coded", "Lead", "Marketing", "Mobile", "UI/UX", "Web"];
export const DATA_FILTERS = ["Machine Learning", "Modeling & Simulation", "Research", "Product"];

/** Projects shown on the Data tab. */
export const dataProjects = projects.filter(p => !p.current && p.categories.includes(DATA_CATEGORY));

// Short names for browser tabs, which cut long titles off
const SHORT: Record<string, string> = {
  "12": "Space Sciences Lab", "09": "Zipline", "10": "Replate", "11": "Healthcare Fraud Detection",
  "02": "Global Inheritance", "03": "GoTourGlobal", "04": "DataGood", "05": "Mozilla Firefox",
  "06": "Mill Pond Research",
};

// What Google shows under each case study's title
const DESCRIPTIONS: Record<string, string> = {
  "04": "Marketing and merch for DataGood, UC Berkeley's data science for social good club: a bear mascot, shirt designs and a recruitment flyer by Paco Lau.",
  "12": "Can a model label aurora better when it sees the hour before each photo? Deep learning research by Paco Lau at UC Berkeley's Space Sciences Lab.",
  "09": "A split risk model and simulator for Zipline, the drone delivery company. A strategy consulting project by Paco Lau, under NDA.",
  "10": "How Paco Lau's team redesigned the donor dashboard for Replate, a food rescue nonprofit, to help donors cut surplus food at the source.",
  "11": "Finding Medicare providers worth a closer look from claims data alone: a fraud risk modeling project in Python by Paco Lau and DataGood at Berkeley.",
  "02": "Research, wireframes and final UI for the redesign of Global Inheritance, an art-driven environmental nonprofit at festivals like Coachella.",
  "03": "A mobile app for GoTourGlobal, a group travel company, to browse trips, follow itineraries and pay on the go. Built by Paco Lau as UX engineer.",
  "05": "A Firefox extension for Mozilla that saves memory and battery on its own, based on 88 survey responses, 15 interviews and benchmarks.",
  "06": "A new brand and website for Mill Pond Research, an AI security startup, designed with a team and built in React and Tailwind CSS by Paco Lau.",
};

/** Case study titles: "Paco Lau: <short name>" in the tab, the full project title in link previews. */
export const workMetadata = (num: string) => {
  const project = projects.find(p => p.num === num)!;
  const full = `Paco Lau: ${project.title}`;
  // Shares the preview picture of its section; projects in both (Firefox) use Design's
  const design = project.categories.some(c => DESIGN_CATEGORIES.includes(c));
  const images = [{ url: `/${design ? "design" : "data"}/opengraph-image.png`, width: 1200, height: 630, alt: `Paco Lau — ${design ? "Design" : "Data Science"}` }];
  return { title: SHORT[num], description: DESCRIPTIONS[num], openGraph: { title: full, images }, twitter: { card: "summary_large_image" as const, title: full, images } };
};
