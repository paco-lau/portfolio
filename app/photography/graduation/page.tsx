import GalleryPage from "../../components/photography/GalleryPage";
import graduateIcbMain from "../../../assets/photography/graduate/grad-icb-main.jpg";
import gradSaba1 from "../../../assets/photography/graduate/grad-saba-1.jpg";
import gradSaba3 from "../../../assets/photography/graduate/grad-saba-3.jpg";
import gradGirls2026 from "../../../assets/photography/graduate/grad-icb-girls2026pic.jpg";
import gradEthanball from "../../../assets/photography/graduate/grad-icb-ethanball.jpg";
import gradGuys2026 from "../../../assets/photography/graduate/grad-icb-guys2026pic.jpg";
import gradChampineIndv from "../../../assets/photography/graduate/grad-icb-champine-indv.jpg";
import gradChampine from "../../../assets/photography/graduate/grad-icb-champine.jpg";
import gradGroupSather from "../../../assets/photography/graduate/grad-icb-group2026sather.jpg";

export const metadata = {
  title: "Graduation Photography",
  description: "Graduation photos at UC Berkeley by Paco Lau: solo portraits, friend groups and champagne pops around campus and the Campanile.",
};

const columns = [
  [
    { id: 1, aspect: "portrait"  as const, gradient: "linear-gradient(160deg, #1a140a 0%, #3a2a10 50%, #6a4a20 100%)", image: graduateIcbMain, alt: "Graduate in a Berkeley stole walking across the grass with a bottle of champagne, friends following behind" },
    { id: 4, aspect: "landscape" as const, gradient: "linear-gradient(200deg, #1a1208 0%, #4a3010 50%, #8a6020 100%)", image: gradGirls2026, alt: "Seven graduates in white dresses and Class of 2026 stoles, looking back over their shoulders by a fountain" },
    { id: 7, aspect: "portrait"  as const, gradient: "linear-gradient(160deg, #140f08 0%, #3a2808 60%, #6a4a10 100%)", image: gradSaba3, alt: "Graduate laughing on a stone balustrade in the sun, one hand in their hair" },
  ],
  [
    { id: 2, aspect: "landscape" as const, gradient: "linear-gradient(180deg, #1a1508 0%, #3a2e10 50%, #6a5220 100%)", image: gradChampine, alt: "Row of graduates spraying champagne on the lawn below the Campanile" },
    { id: 5, aspect: "portrait"  as const, gradient: "linear-gradient(160deg, #180e08 0%, #3a2010 50%, #7a4020 100%)", image: gradEthanball, alt: "Graduate resting their head on a large stone sphere" },
    { id: 8, aspect: "portrait"  as const, gradient: "linear-gradient(160deg, #1a1208 0%, #3a2a10 50%, #5a4018 100%)", image: gradGroupSather, alt: "Group of graduates with their arms crossed on brick steps, the Campanile rising behind them" },
  ],
  [
    { id: 3, aspect: "portrait"  as const, gradient: "linear-gradient(160deg, #1a1208 0%, #4a3010 60%, #8a5818 100%)", image: gradSaba1, alt: "Graduate in a navy dress, stole and honor cords on a sunlit path lined with trees" },
    { id: 6, aspect: "landscape" as const, gradient: "linear-gradient(200deg, #120e08 0%, #2a2010 50%, #5a4020 100%)", image: gradGuys2026, alt: "Four graduates in white shirts and Class of 2026 stoles, side by side in front of a sculpture of metal rings" },
    { id: 9, aspect: "portrait"  as const, gradient: "linear-gradient(160deg, #1a1408 0%, #3a2c10 60%, #6a4e20 100%)", image: gradChampineIndv, alt: "Laughing graduate holding up two bottles of champagne" },
  ],
];

export default function GraduationPage() {
  return (
    <GalleryPage
      title="Graduation"
      next={{ name: "Portrait & Group", href: "/photography/portrait" }}
      columns={columns}
    />
  );
}
