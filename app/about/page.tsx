import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import campusHead from "../../assets/about/heads/campus.webp";
import books from "../../assets/about/books.webp";
import courseworkHead from "../../assets/about/heads/coursework.webp";
import educationHead from "../../assets/about/heads/education.webp";
import employmentHead from "../../assets/about/heads/employment.webp";
import experienceHead from "../../assets/about/heads/experience.webp";
import educationBare from "../../assets/about/heads/layers/education.webp";
import educationProp from "../../assets/about/heads/layers/education-prop.webp";
import employmentBare from "../../assets/about/heads/layers/employment.webp";
import employmentProp from "../../assets/about/heads/layers/employment-prop.webp";
import experienceBare from "../../assets/about/heads/layers/experience.webp";
import experienceProp from "../../assets/about/heads/layers/experience-prop.webp";
import experienceBlank from "../../assets/about/heads/layers/experience-blank.webp";
import experienceEyes from "../../assets/about/heads/layers/experience-eyes.webp";
import dataTool from "../../assets/about/tools/data.webp";
import modelingTool from "../../assets/about/tools/modeling.webp";
import designTool from "../../assets/about/tools/design.webp";
import leadershipTool from "../../assets/about/tools/leadership.webp";
import skillsHead from "../../assets/about/heads/skills.webp";
import AboutMe from "../components/AboutMe";
import shelf from "../../assets/about/wall/shelf.webp";
import BuildPiece from "../components/BuildPiece";
import Footer from "../components/Footer";
import berkeleyPhoto from "../../assets/about/clubs/berkeley.webp";
import datagoodPhoto from "../../assets/about/clubs/datagood.webp";
import hksaPhoto from "../../assets/about/clubs/hksa.webp";
import inventionPhoto from "../../assets/about/clubs/invention-corps.webp";
import imagicalPhoto from "../../assets/about/clubs/imagical.webp";
import uxPhoto from "../../assets/about/clubs/ux.webp";
import Swing from "../components/Swing";
import OffTheClock from "../components/OffTheClock";
import PickPaco from "../components/PickPaco";
import { PropHead, PropScene, type Head } from "../components/PropScene";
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

// Shown as badges: the clubs, leadership roles first, then Berkeley. `paint` picks the header color from PAINT: 0 blue, 1 yellow, 2 red.
// Newest role first, each with when it was held
const campus: { club: string; paint: number; about: string; photo: StaticImageData; roles: [title: string, when: string, degrees?: string][]; past?: boolean; href?: string }[] = [
  { club: "DataGood at Berkeley", paint: 1, about: "Data Science for Social Good, Tech Consulting", photo: datagoodPhoto, roles: [["VP of Marketing", "May 2026 - Current"], ["Research Associate", "Feb 2026 - May 2026"]], href: "https://datagood.studentorg.berkeley.edu" },
  { club: "Hong Kong Student Association", paint: 2, about: "Hong Kong Culture & Community", photo: hksaPhoto, roles: [["Vice President", "Dec 2026 - Current"], ["Media & Marketing Head", "May 2026 - Dec 2026"], ["Media & Marketing Intern", "Feb 2026 - May 2026"]] },
  { club: "Invention Corps of Berkeley", paint: 2, about: "Design + Engineering, Consulting", photo: inventionPhoto, roles: [["Design Advisor", "Dec 2026 - Current"], ["Project Manager", "May 2026 - Dec 2026"], ["Design Associate", "Sep 2025 - May 2026"]], href: "https://inventioncorps.org" },
  { club: "imagiCal (AAF)", paint: 0, about: "Marketing: from Strategy to Design", photo: imagicalPhoto, roles: [["Design Associate", "Sep 2026 - Current"]], href: "https://imagical.club" },
  { club: "UX at Berkeley", paint: 1, about: "UX Design & Engineering Consulting", photo: uxPhoto, roles: [["UX Engineering Associate", "Dec 2025 - May 2026"], ["UX Design Associate", "Sep 2025 - Dec 2025"]], past: true, href: "https://uxab.org" },
  { club: "UC Berkeley", paint: 0, about: "I am a student above all these, after all", photo: berkeleyPhoto, roles: [["Undergraduate Student", "Expected May 2028", "B.A. Data Science\nB.A. Economics"]], href: "https://www.berkeley.edu" },
];

// Courses grouped by subject, so each kind of recruiter finds theirs fast.
const coursework: [subject: string, courses: [code: string, name: string][]][] = [
  ["Data & Statistics", [["DATA C100", "Principles & Techniques of Data Science"], ["STAT 134", "Concepts of Probability"]]],
  ["Economics & Business", [["ECON 140", "Econometrics"], ["ECON 101A", "Microeconomics (Quantitative)"], ["ECON 101B", "Macroeconomics (Quantitative)"], ["UGBA 10X", "Foundations of Business"]]],
  ["Computer Science", [["COMPSCI 61A", "Structure & Interpretation of Computer Programs"], ["COMPSCI 61B", "Data Structures"]]],
  ["Mathematics", [["MATH 54", "Linear Algebra & Differential Equations"], ["MATH 53", "Multivariable Calculus"]]],
];

// `key` skills are the strongest, marked with a highlighter.
const skills: { group: string; tool: StaticImageData; key: string[]; rest: string[] }[] = [
  { group: "Data & Code", tool: dataTool, key: ["Python", "SQL", "R", "Excel", "Pandas", "Git"], rest: ["Java", "Polars", "NumPy", "Matplotlib", "Seaborn", "Tableau", "Power BI", "Snowflake", "dbt", "Airflow", "AWS"] },
  { group: "Modeling & Statistics", tool: modelingTool, key: ["Machine Learning", "Statistical Modeling & Regression", "scikit-learn", "A/B Testing", "Probability"], rest: ["Feature Engineering", "Time-Series Analysis", "Anomaly & Outlier Detection", "Financial Modeling & Valuation"] },
  { group: "Design", tool: designTool, key: ["Figma", "React"], rest: ["JavaScript", "HTML/CSS", "Wireframing & Prototyping", "User Research", "Usability Testing", "Visual & Brand Design", "Design Systems", "Adobe Creative Suite"] },
  { group: "Leadership & Spoken Languages", tool: leadershipTool, key: [], rest: ["Project Leadership", "Product Roadmapping", "Cross-Functional Teamwork", "Languages: English, Cantonese and Mandarin (all native)"] },
];

const pad = "px-6 sm:px-12 md:px-16 lg:px-24";
const card = "rounded-[28px] bg-[#F5F0E8] px-6 md:px-9 pt-7 pb-4";
const list = "divide-y divide-[#181a18]/12";
const drawn = "fill-none stroke-current stroke-[2.8] [stroke-linecap:round] [stroke-linejoin:round]"; // a marker line
/** A card's title, with my head dressed for it. */
function Title({ head, children }: { head: Head; children: string }) {
  return (
    <div className="flex items-center gap-4 mb-3">
      <PropHead head={head} sizes="96px" className="cast w-20 md:w-24" />
      <h2 data-scene="title" className="font-bold text-[28px] md:text-4xl leading-tight">{children}</h2>
    </div>
  );
}

/** One line of a card: company and what you did, with the dates across from them. Current roles get a blue dot. */
function Row({ title, role, sub, href, hover = "View organization", children }: Entry & { children?: React.ReactNode }) {
  const current = sub.endsWith("Current");
  // Only the words can be hovered or clicked, not the space beside them; the padding closes the gaps between lines
  const words = "pointer-events-auto py-1";
  const body = (
    <>
      <span className="block">
        <span className="block text-xl font-semibold leading-tight group-hover:text-[#7EC8E3] transition-colors"><span className={words}>{title}</span></span>
        {role && <span className="block text-[#181a18]/65 mt-1"><span className={words}>{role}</span></span>}
        {children}
      </span>
      <span className={`block text-sm mt-1 shrink-0 sm:whitespace-nowrap ${current ? "text-[#45A5CB] font-bold" : "text-[#181a18]/60"}`}>
        <span className={words}>
          {current && <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#45A5CB] mr-2 align-middle" />}
          {sub}
        </span>
      </span>
    </>
  );
  const cls = "block sm:flex justify-between gap-6 py-4";
  return <li data-scene="line">{href ? <Link href={href} data-cursor={hover} data-cursor-eye className={`${cls} group pointer-events-none`} {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>{body}</Link> : <div className={cls}>{body}</div>}</li>;
}

const skillsCard = (
  <>
  <p data-scene="skill" className="mb-7 w-fit -ml-[0.35em]"><mark className="marker">Highlighted</mark> = my strongest skills</p>
  <div className="grid lg:grid-cols-2 gap-x-14 gap-y-10 pb-5">
    {skills.map(({ group, tool, key, rest }) => (
      <div key={group}>
        <h3 data-scene="skill" className="flex items-center gap-3.5 mb-4 font-sans font-bold text-2xl md:text-3xl leading-tight"><Image src={tool} alt="" sizes="56px" className="size-14 shrink-0 object-contain" />{group}</h3>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-lg leading-relaxed">
          {key.map(s => <li key={s} data-scene="skill" className="-ml-[0.35em]"><mark className="marker">{s}</mark></li>)}
          {rest.map(s => <li key={s} data-scene="skill">{s}</li>)}
        </ul>
      </div>
    ))}
  </div>
  </>
);

const PAINT = ["#7EC8E3", "#F2BE45", "#DE5C4E"];

const campusCard = (
  <BuildPiece id="about-campus-list" how="deal" duration={1.45} cursor={false}>
  <ul className="grid auto-rows-fr grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
    {campus.map(({ club, paint, about, photo, roles, past, href }) => {
      const Tag = href ? "a" : "div";
      return (
        <li key={club} className="relative hover:z-10">
          <Tag {...(href && { href, target: "_blank", rel: "noopener noreferrer", "data-cursor": "View organization", "data-cursor-eye": true })} className="group block h-full [--top:124px] sm:[--top:100px]">
            <Swing amount={0.6} light={2.5} bump>
            <div className="relative flex flex-col h-full">
            <span className="inked rounded-[20px]" style={{ background: `linear-gradient(${PAINT[paint]} var(--top), #3a4157 var(--top) calc(var(--top) + 3px), transparent 0)` }} />
            <span className="inked rounded-full !inset-x-[calc(50%-24px)] !top-3 !bottom-auto h-3 bg-[#F5F0E8]" />
            <span className="relative will-change-transform h-(--top) pt-6 flex flex-col justify-center px-1 text-center leading-tight"><span className="block font-bold text-xl xl:text-[19px] min-[90rem]:text-[22px] leading-tight"><span className={href ? "sweep" : ""}>{club}</span></span><span className="block mt-1 text-sm leading-tight text-balance">{about}</span></span>
            <div className="relative flex-1 flex gap-2.5 sm:gap-4 xl:gap-2.5 min-[90rem]:gap-4 px-2.5 sm:px-4 xl:px-2.5 min-[90rem]:px-4 pt-5 pb-6">
              <span className="relative shrink-0 w-[25vw] max-w-24 sm:max-w-none sm:w-[118px] xl:w-[104px] min-[90rem]:w-[118px] max-[359px]:w-16 max-[359px]:max-h-28 rounded-xl border-3 border-[#3a4157] bg-[#fff8ea] overflow-hidden"><Image src={photo} alt="" sizes="118px" className="absolute inset-0 size-full object-cover object-top" /></span>
              <div className="flex-1 min-w-0">
                {roles.map(([title, when, degrees], n) => (
                  <div key={title} className="relative pl-5 pb-3 last:pb-0 leading-tight">
                    {n < roles.length - 1 && <span className="absolute left-[4.5px] top-3 -bottom-1.5 w-[2.5px] bg-[#3a4157]" />}
                    <span className={`absolute left-0 top-[5px] size-[11.5px] rounded-full border-[2.5px] border-[#3a4157] ${n || past ? "bg-[#F5F0E8]" : "bg-[#7EC8E3]"}`} />
                    <span className={n || past ? "block text-[12.5px] sm:text-[15px] xl:text-[13px] min-[90rem]:text-[15px] text-[#181a18]/75" : "block font-bold text-[17px] max-[359px]:text-sm sm:text-lg min-[90rem]:text-[19px] leading-tight"}>{title}</span>
                    {degrees && <span className="block my-1 text-[13px] sm:text-[15px] xl:text-[13.5px] min-[90rem]:text-[15px] text-[#181a18]/75 whitespace-pre-line">{degrees}</span>}
                    <span className={`block mt-0.5 text-[13px] ${n || past ? "text-[#181a18]/60" : "font-bold text-[#45A5CB]"}`}>{when}</span>
                  </div>
                ))}
              </div>
            </div>
            </div>
            </Swing>
          </Tag>
        </li>
      );
    })}
  </ul>
  </BuildPiece>
);

// How each book lies in its subject's pile, top to bottom, so no two piles match (each pair of touching colors is used once): space on its left and right (% of the shelf), half its thickness (px), tilt (degrees), color
const [BLUE, YELLOW, RED] = PAINT, CREAM = "#F5F0E8";
const PILES: [left: number, right: number, thick: number, tilt: number, color: string][][] = [
  [[9, 3, 11, -0.6, CREAM], [2, 17, 16, 0, BLUE]],
  [[19, 4, 10, 0.7, CREAM], [3, 12, 15, 0, YELLOW], [6, 9, 9, 0, RED], [2, 3, 13, 0, BLUE]],
  [[1, 8, 12, 0, BLUE], [16, 3, 9, 0, YELLOW]],
  [[4, 5, 15, 0, CREAM], [7, 13, 10, 0, RED]],
];

// Each course is a book, stacked on a shelf for its subject.
const courseworkCard = (
  // Clipped at the card's top edge, so the books don't fall across the buttons
  <div className="grid lg:grid-cols-2 gap-x-14 gap-y-10 items-end [clip-path:inset(-1.75rem_-1.5rem)]">
    {coursework.map(([subject, courses], n) => (
      <BuildPiece key={subject} id={subject} how="drop" delay={n * 0.1} duration={1.1} cursor={false}>
        <div className="flex flex-col">
          <h3 className="order-last font-sans font-bold text-2xl mt-1">{subject}</h3>
          <ul>
            {courses.map(([code, name], i) => {
              const [left, right, thick, tilt, color] = PILES[n][i];
              return (
                <li key={code} className="relative -mb-[3px] flex items-center justify-between gap-3 pl-8 sm:pl-9 pr-4 leading-tight font-semibold" style={{ marginLeft: `${left}%`, marginRight: `${right}%`, paddingBlock: thick, transform: `rotate(${tilt}deg)` }}>
                  <span className="inked rounded-l-[10px] rounded-r-[5px]" style={{ background: `linear-gradient(90deg, transparent 14px, #3a4157 14px 17px, transparent 17px), ${color}` }} />
                  <span className="relative">{name}</span>
                  <span className="relative shrink-0 text-[13px] font-bold">{code}</span>
                </li>
              );
            })}
          </ul>
          <Image src={shelf} alt="" sizes="(min-width: 1024px) 40vw, 90vw" className="relative w-full h-auto -mt-[1.2%]" />
        </div>
      </BuildPiece>
    ))}
  </div>
);

const picks = [
  { id: "skills", label: "Skills", head: [skillsHead] as Head, content: skillsCard },
  { id: "campus", label: "Campus Involvement", head: [campusHead] as Head, content: campusCard },
  { id: "coursework", label: "Coursework", head: [courseworkHead] as Head, content: courseworkCard },
];

export default function AboutPage() {
  return (
    <>
      <section className={`about-section overflow-x-clip ${pad} pt-28 bg-[#F5F0E8]`}>
        <AboutMe />
      </section>

      <div className="bg-[#F5F0E8]">
      <div className="bg-[#2a2c2a] rounded-t-[48px]">
      <section className={`${pad} pt-16 pb-14 text-[#181a18]`}>
        <div className="grid xl:grid-cols-2 gap-3 lg:gap-5 items-start mb-14 lg:mb-20">
          <div className="grid gap-3 lg:gap-5">
            <div className={card}>
              <PropScene how="toss">
              <Title head={[educationHead, educationBare, educationProp]}>Education</Title>
              <ul className={list}>
                <Row title="University of California, Berkeley" role="B.A. Data Science & B.A. Economics" sub="Expected May 2028">
                  <a href="#coursework" className="flex items-center gap-3 w-fit font-bold text-[#45A5CB] hover:text-[#181a18] transition-colors mt-3 mb-3 sm:mb-1">
                    <Image src={books} alt="" sizes="50px" className="w-[50px] h-auto" />
                    <span className="relative">
                      See relevant courses
                      <svg viewBox="0 0 200 8" preserveAspectRatio="none" aria-hidden className={`${drawn} absolute left-0 -bottom-1.5 w-full h-[7px]`}><path vectorEffect="non-scaling-stroke" d="M2 5C40 2 75 3 110 4.5S170 5 198 2.5" /></svg>
                    </span>
                    <svg viewBox="0 0 22 30" aria-hidden className={`${drawn} w-5 shrink-0 -ml-1`}><path d="M4 3c8 3 11 11 9 22M6.5 19.5c2 2 4.5 4 6.3 6.5 1.7-3 3.7-5 6.2-6.8" /></svg>
                  </a>
                </Row>
                <Row title="The Chinese University of Hong Kong" role="Summer Study Abroad" sub="Jun 2026 - Jul 2026" />
              </ul>
              </PropScene>
            </div>
            <div className={card}>
              <PropScene how="write">
              <Title head={[employmentHead, employmentBare, employmentProp]}>Employment</Title>
              <ul className={list}>{[...roles].sort(newestFirst).map(e => <Row key={e.title} {...e} />)}</ul>
              </PropScene>
            </div>
          </div>
          <div className={card}>
            <PropScene how="read">
            <Title head={[experienceHead, experienceBare, experienceProp, experienceBlank, experienceEyes]}>Experience</Title>
            <ul className={list}>{history.map(e => <Row key={e.title} {...e} />)}</ul>
            </PropScene>
          </div>
        </div>
        <div className="mb-5 lg:mb-7"><BuildPiece id="about-more" how="type" duration={0.8} cursor={false}><h2 className="font-bold text-white text-4xl md:text-5xl">Check out more</h2></BuildPiece></div>
        {/* Roughens the outlines of the badges and books (.inked), so they look drawn */}
        <svg className="absolute w-0 h-0" aria-hidden="true"><filter id="ink"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="4" xChannelSelector="R" yChannelSelector="G" /></filter></svg>
        <PropScene how="nod" watch="#skills-card"><PickPaco picks={picks} /></PropScene>
      </section>

      <OffTheClock />
      <Footer />
      </div>
      </div>
    </>
  );
}
