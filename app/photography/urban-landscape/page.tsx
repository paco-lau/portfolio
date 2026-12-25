import GalleryPage from "../../components/photography/GalleryPage";
import urbanLandscapeMain from "../../../assets/photography/urban-landscape/urbanland-victoriaharbor-main.jpg";
import urbanPointReyes from "../../../assets/photography/urban-landscape/urbanland-pointreyes.jpg";
import urbanTahoe from "../../../assets/photography/urban-landscape/urbanland-tahoe.jpg";
import urbanTokyoSkytree from "../../../assets/photography/urban-landscape/urbanland-tokyoskytree.jpg";
import urbanZhangjiajie from "../../../assets/photography/urban-landscape/urbanland-zhangjiajie.jpg";

export const metadata = {
  title: "Urban & Landscape Photography",
  description: "City nights and wild landscapes by Paco Lau, from Hong Kong's Victoria Harbour and Tokyo Skytree to Zhangjiajie, Lake Tahoe and Point Reyes.",
};

const columns = [
  [
    { id: 1, aspect: "portrait"  as const, gradient: "linear-gradient(160deg, #0d1f2d 0%, #1a3a4a 50%, #2d6080 100%)", image: urbanLandscapeMain, alt: "Boat with red sails crossing Victoria Harbour in Hong Kong at night, its lights reflected in the water" },
    { id: 4, aspect: "portrait"  as const, gradient: "linear-gradient(180deg, #0a1a2a 0%, #1a3050 50%, #2a4a70 100%)", image: urbanTahoe, alt: "River rushing over rocks through a sunlit pine forest near Lake Tahoe" },
    { id: 7, aspect: "landscape" as const, gradient: "linear-gradient(160deg, #0a1520 0%, #152a3a 50%, #204060 100%)" },
  ],
  [
    { id: 2, aspect: "portrait"  as const, gradient: "linear-gradient(160deg, #1a1a14 0%, #3a3a28 60%, #5a5a3a 100%)", image: urbanPointReyes, alt: "Beam of light over a cliff and the waves at Point Reyes, California" },
    { id: 5, aspect: "landscape" as const, gradient: "linear-gradient(200deg, #0d2030 0%, #1a3848 50%, #2a5868 100%)" },
    { id: 8, aspect: "portrait"  as const, gradient: "linear-gradient(160deg, #101820 0%, #203040 50%, #304858 100%)", image: urbanZhangjiajie, alt: "Tree-topped sandstone pillars in the mist at Zhangjiajie, China" },
  ],
  [
    { id: 3, aspect: "landscape" as const, gradient: "linear-gradient(160deg, #0a1a14 0%, #1a3a28 50%, #2a5a3a 100%)" },
    { id: 6, aspect: "portrait"  as const, gradient: "linear-gradient(160deg, #0d1a28 0%, #1a3040 60%, #2a4858 100%)", image: urbanTokyoSkytree, alt: "Tokyo Skytree at night, its lights blurred into streaks" },
    { id: 9, aspect: "landscape" as const, gradient: "linear-gradient(200deg, #0a1520 0%, #1a2e40 50%, #2a4a60 100%)" },
  ],
];

export default function UrbanLandscapePage() {
  return (
    <GalleryPage
      title="Urban & Landscape"
      next={{ name: "Graduation", href: "/photography/graduation" }}
      columns={columns}
    />
  );
}
