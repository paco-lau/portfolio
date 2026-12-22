import Link from "next/link";
import AboutMe from "../components/AboutMe";
import BuildPiece from "../components/BuildPiece";
import Footer from "../components/Footer";
import { projects } from "../lib/projects";

export const metadata = { title: "About" };

type Entry = { title: string; role?: string; sub: string; href?: string; hover?: string }; // `hover` is what the cursor says over a link

// Jobs shown under Employment; projects come from lib/projects.
const roles: Entry[] = [
  { title: "UC Berkeley EECS", role: "Student Assistant", sub: "Aug 2025 - Current" },
  { title: "UC Berkeley CED", role: "Comms Graphic Designer & Photo Assistant", sub: "Aug 2026 - Current" },
  { title: "Milpitas Unified (MUSD)", role: "Office Intern", sub: "Jun 2024 - Aug 2024" },
];

// Projects header (company) and subheader (your title, what you did), by project num.
// Projects without an entry fall back to their title.
const experience: Record<string, [company: string, what: string]> = {
  "10": ["Replate", "Project Lead, Donor Dashboard Design"],
  "12": ["UC Berkeley Space Sciences Lab", "Data Science Researcher, Aurora Classification"],
  "09": ["Zipline", "Strategy Consultant, Split Risk Model & Simulator"],
  "11": ["Healthcare Fraud Detection", "Data Science Researcher, Medicare Risk Modeling"],
  "02": ["Global Inheritance", "UI/UX Designer, Brand & Website Redesign"],
  "03": ["GoTourGlobal", "UX Engineer, Mobile App"],
  "05": ["Mozilla Firefox", "Designer & Engineer, Performance Extension"],
  "06": ["Mill Pond Research", "UX Designer & Engineer, Brand & Website Redesign"],
};

// Résumé order: ongoing first, then most recent end date, then most recent start.
const startOf = (sub: string) => Date.parse(`1 ${sub.split(" - ")[0]}`);
const endOf = (sub: string) => sub.endsWith("Current") ? Infinity : Date.parse(`1 ${sub.split(" - ").at(-1)}`);
const newestFirst = (a: Entry, b: Entry) => (endOf(b.sub) - endOf(a.sub)) || (startOf(b.sub) - startOf(a.sub));

// DataGood lives under Campus Involvement.
const history: Entry[] = projects
  .filter(p => !p.current && p.num !== "04")
  .map(p => ({ title: experience[p.num]?.[0] ?? p.title, role: experience[p.num]?.[1], sub: p.sub, href: `/work/${p.num}`, hover: p.hover }))
  .sort(newestFirst);

const campus: Entry[] = [
  { title: "DataGood at Berkeley", role: "VP of Marketing; prev. Research Associate", sub: "Feb 2026 - Current", href: "https://datagood.studentorg.berkeley.edu" },
  { title: "Invention Corps of Berkeley", role: "Project Manager; prev. Design Associate", sub: "Sep 2025 - Current", href: "https://inventioncorps.org" },
  { title: "imagiCal (AAF)", role: "Design Associate", sub: "Sep 2026 - Current", href: "https://imagical.club" },
  { title: "UX at Berkeley", role: "UX Engineering Associate; prev. UX Design Associate", sub: "Sep 2025 - May 2026", href: "https://uxab.org" },
  { title: "Hong Kong Student Association", role: "Media & Marketing Head; prev. Intern", sub: "Feb 2026 - Current" },
];

// Courses grouped by subject, so each kind of recruiter finds theirs fast.
const coursework: [subject: string, courses: [code: string, name: string][]][] = [
  ["Data & Statistics", [["DATA C100", "Principles & Techniques of Data Science"], ["STAT 134", "Concepts of Probability"]]],
  ["Computer Science", [["COMPSCI 61A", "Structure & Interpretation of Computer Programs"], ["COMPSCI 61B", "Data Structures"]]],
  ["Mathematics", [["MATH 54", "Linear Algebra & Differential Equations"], ["MATH 53", "Multivariable Calculus"]]],
  ["Economics & Business", [["ECON 140", "Econometrics"], ["ECON 101A", "Microeconomics (Quantitative)"], ["ECON 101B", "Macroeconomics (Quantitative)"], ["UGBA 10X", "Foundations of Business"]]],
];

const skills = [
  { group: "Languages & Tools", items: ["Python", "R", "SQL", "Java", "Git", "Excel"] },
  { group: "Python Libraries", items: ["Pandas", "Polars", "NumPy", "Matplotlib", "Seaborn", "statsmodels", "scikit-learn", "PyTorch"] },
  { group: "Data Platforms & BI", items: ["Snowflake", "dbt", "Airflow", "AWS", "Tableau", "Power BI"] },
  { group: "Methods", items: ["Machine Learning", "Statistical Modeling & Regression", "Feature Engineering", "Time-Series Analysis", "Anomaly & Outlier Detection", "A/B Testing", "Probability", "Linear Algebra", "Monte Carlo Simulation", "Financial Modeling & Valuation"] },
  { group: "Design & Web", items: ["Figma", "Wireframing & Prototyping", "User Research", "Usability Testing", "Visual & Brand Design", "Design Systems", "Adobe Creative Suite", "HTML/CSS", "JavaScript", "React"] },
  { group: "Product & Leadership", items: ["Project Leadership", "Product Roadmapping", "Cross-Functional Teamwork"] },
  { group: "Spoken Languages", items: ["English (Native)", "Cantonese (Native)", "Mandarin (Native)"] },
];

// Core skills, highlighted like the active filter pill.
const keySkills = new Set(["Python", "SQL", "R", "Excel", "Pandas", "scikit-learn", "Machine Learning", "Statistical Modeling & Regression", "Probability", "A/B Testing", "Figma", "React"]);

const pad = "px-6 sm:px-12 md:px-16 lg:px-24";
// Headings trail off into a thin rule: "Skills ——————"
const rule = "flex items-center gap-4 after:content-[''] after:flex-1 after:h-px";
const heading = `${rule} after:bg-white/15 font-bold text-white text-4xl md:text-6xl mb-8`;
const label = `${rule} after:bg-white/15 font-bold text-white text-3xl md:text-4xl mb-3`;

const entryTitle = "block text-xl md:text-2xl font-medium leading-tight text-white";

/** Stacked entry: company, what you did, then dates. Current roles get a blue dot. */
function Row({ title, role, sub, href, hover = "View organization" }: Entry) {
  const current = sub.endsWith("Current");
  // Only the words can be hovered or clicked, not the space beside them; the padding closes the gaps between lines
  const words = "pointer-events-auto py-1";
  const body = (
    <>
      <span className={`${entryTitle} group-hover:text-[#7EC8E3] transition-colors`}><span className={words}>{title}</span></span>
      {role && <span className="block text-white/60 mt-0.5"><span className={words}>{role}</span></span>}
      {sub && (
        <span className={`block text-sm mt-0.5 ${current ? "text-[#7EC8E3]" : "text-white/45"}`}>
          <span className={words}>
            {current && <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#7EC8E3] mr-2 align-middle" />}
            {sub}
          </span>
        </span>
      )}
    </>
  );
  const cls = "block py-2";
  return <li>{href ? <Link href={href} data-cursor={hover} data-cursor-eye className={`${cls} group pointer-events-none`} {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>{body}</Link> : <div className={cls}>{body}</div>}</li>;
}

export default function AboutPage() {
  return (
    <>
      <section className={`about-section overflow-x-clip ${pad} pt-28 bg-[#F5F0E8]`}>
        <AboutMe />
      </section>

      <div className="bg-[#F5F0E8]">
      <div className="bg-[#2a2c2a] rounded-t-[48px]">
      <section className={`${pad} pt-16 pb-20`}>
        {/* one cursor per section, on its first heading */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-14 lg:gap-12">
        <div>
          <div className={label}><BuildPiece id="about-education" how="type"><h2>Education</h2></BuildPiece></div>
          <BuildPiece id="about-education-list" how="deal" delay={0.2} duration={1.45} cursor={false}>
          <ul>
          <li className="py-2">
            <p className={entryTitle}>University of California, Berkeley</p>
            <p className="text-white/60 mt-0.5">B.A. Data Science</p>
            <p className="text-white/60">B.A. Economics</p>
            <p className="text-sm text-white/45 mt-0.5">Expected May 2028</p>
            <a href="#coursework" data-cursor="View relevant coursework" data-cursor-eye className="block w-fit text-sm text-[#7EC8E3] hover:text-white transition-colors mt-1.5">See relevant coursework below &darr;</a>
          </li>
          <li className="py-2">
            <p className={entryTitle}>The Chinese University of Hong Kong (CUHK)</p>
            <p className="text-white/60 mt-0.5">Summer Study Abroad</p>
            <p className="text-sm text-white/45 mt-0.5">Jun 2026 - Jul 2026</p>
          </li>
          </ul>
          </BuildPiece>

          <div className={`${label} mt-10`}><BuildPiece id="about-employment" how="type" delay={0.3} duration={0.8} cursor={false}><h2>Employment</h2></BuildPiece></div>
          <BuildPiece id="about-employment-list" how="deal" delay={0.5} duration={1.45} cursor={false}><ul>{[...roles].sort(newestFirst).map(e => <Row key={e.title} {...e} />)}</ul></BuildPiece>
        </div>

        <div>
          <div className={label}><BuildPiece id="about-experience" how="type" delay={0.1} duration={0.8} cursor={false}><h2>Experience</h2></BuildPiece></div>
          <BuildPiece id="about-experience-list" how="deal" delay={0.3} duration={1.45} cursor={false}><ul>{history.map(e => <Row key={e.title} {...e} />)}</ul></BuildPiece>
        </div>

        <div>
          <div className={label}><BuildPiece id="about-campus" how="type" delay={0.2} duration={0.8} cursor={false}><h2>Campus Involvement</h2></BuildPiece></div>
          <BuildPiece id="about-campus-list" how="deal" delay={0.4} duration={1.45} cursor={false}><ul>{[...campus].sort(newestFirst).map(e => <Row key={e.title} {...e} />)}</ul></BuildPiece>
        </div>
        </div>
      </section>

      <section className={`${pad} pb-16`}>
        <div className={heading}><BuildPiece id="about-skills" how="type"><h2>Skills</h2></BuildPiece></div>
        <p className="flex items-center gap-2.5 -mt-3 mb-6 text-sm text-white/60">
          <span className="w-7 h-3.5 rounded-full bg-[#7EC8E3]" aria-hidden="true" />
          Highlighted in blue: my core skills
        </p>
        <div className="flex flex-col">
          {skills.map(({ group, items }, i) => (
            <BuildPiece key={group} id={group} how="sprinkle" delay={i * 0.12} duration={1.7} cursor={false}>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-0 py-3 sm:py-0">
              <h3 className="font-sans text-sm font-medium text-white/50 sm:w-56 shrink-0 whitespace-nowrap sm:pt-5 sm:pb-3 sm:pr-6 sm:border-r border-white/15">{group}</h3>
              <ul className="flex flex-wrap gap-2 sm:py-3 sm:pl-6">
                {items.map(s => (
                  <li key={s} className={`text-sm px-3.5 py-1.5 rounded-full border ${keySkills.has(s) ? "bg-[#7EC8E3] border-[#7EC8E3] text-[#181a18] font-medium" : "border-white/20 text-white/85"}`}>{s}</li>
                ))}
              </ul>
            </div>
            </BuildPiece>
          ))}
        </div>
      </section>

      <section id="coursework" className={`${pad} pb-20`}>
        <div className={heading}><BuildPiece id="about-coursework" how="type"><h2>Coursework</h2></BuildPiece></div>
        <div className="flex flex-col">
          {coursework.map(([subject, courses], i) => (
            <BuildPiece key={subject} id={subject} how="fold" delay={i * 0.08} duration={0.6} cursor={false}>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-0 py-3 sm:py-0">
              <h3 className="font-sans text-sm font-medium text-white/50 sm:w-56 shrink-0 whitespace-nowrap sm:pt-4 sm:pb-3 sm:pr-6 sm:border-r border-white/15">{subject}</h3>
              <ul className="sm:py-3 sm:pl-6 space-y-1 text-white/60">
                {courses.map(([code, name]) => <li key={code}><span className="text-white">{code}</span>&ensp;{name}</li>)}
              </ul>
            </div>
            </BuildPiece>
          ))}
        </div>
      </section>

      <Footer />
      </div>
      </div>
    </>
  );
}
