import GalleryPage from "../../components/photography/GalleryPage";
import portAndy from "../../../assets/photography/portrait/port-andy.jpg";
import portHarshini from "../../../assets/photography/portrait/port-harshini.jpg";
import portJoshnathan from "../../../assets/photography/portrait/port-hksa-joshnathan copy.jpg";
import portJaylen from "../../../assets/photography/portrait/port-jaylen.jpg";
import portDggroup from "../../../assets/photography/portrait/port-dggroup.jpg";
import portKylie from "../../../assets/photography/portrait/port-kylie.jpg";
import portLing from "../../../assets/photography/portrait/port-ling.jpg";
import portHksacny from "../../../assets/photography/portrait/port-hksacny.jpg";
import portMahi from "../../../assets/photography/portrait/port-mahi.jpg";

export const metadata = {
  title: "Portrait & Group Photography",
  description: "Portraits, headshots and group photos by Paco Lau, a photographer at UC Berkeley, for people, friends and student clubs.",
};

const columns = [
  [
    { id: 1, aspect: "portrait"  as const, gradient: "linear-gradient(160deg, #2a1f1a 0%, #5a3a2a 60%, #8a6050 100%)", image: portAndy, alt: "Portrait of a person in a black suit and open white collar against a dark doorway" },
    { id: 4, aspect: "landscape" as const, gradient: "linear-gradient(200deg, #3a2010 0%, #6a3a20 50%, #9a6040 100%)", image: portJoshnathan, alt: "Two friends in black jackets, arms crossed against the wind, on an overlook above the sea" },
    { id: 7, aspect: "portrait"  as const, gradient: "linear-gradient(160deg, #1a0f0a 0%, #4a2a1a 60%, #7a4a2a 100%)", image: portHksacny, alt: "Person in a gray hoodie holding up red paper with Chinese calligraphy at dusk" },
  ],
  [
    { id: 2, aspect: "landscape" as const, gradient: "linear-gradient(180deg, #1a1010 0%, #3a2020 50%, #6a3030 100%)", image: portJaylen, alt: "Smiling person in glasses and a gray blazer in front of carved wooden doors", scale: 1.04 },
    { id: 5, aspect: "portrait"  as const, gradient: "linear-gradient(160deg, #0f1a14 0%, #2a3a28 50%, #4a5a40 100%)", image: portHarshini, alt: "Black and white close-up of a person looking down, one hand in their long hair" },
    { id: 8, aspect: "landscape" as const, gradient: "linear-gradient(160deg, #1a1510 0%, #3a2e20 50%, #6a5030 100%)", image: portDggroup, alt: "Large group of students in business clothes, lined up in rows on stone steps" },
  ],
  [
    { id: 3, aspect: "portrait"  as const, gradient: "linear-gradient(160deg, #14100a 0%, #3a2a18 60%, #6a4a28 100%)", image: portLing, alt: "Smiling person in a white skirt with a hand by their face, beside warmly lit bookshelves" },
    { id: 6, aspect: "landscape" as const, gradient: "linear-gradient(200deg, #1a1208 0%, #4a3010 50%, #7a5020 100%)", image: portKylie, alt: "Person in black boots sitting on a sunny lawn, looking toward a building with tall columns" },
    { id: 9, aspect: "portrait"  as const, gradient: "linear-gradient(160deg, #1a1010 0%, #4a2020 60%, #8a3030 100%)", image: portMahi, alt: "Person in a black blazer with their arms crossed in front of carved wooden doors" },
  ],
];

export default function PortraitPage() {
  return (
    <GalleryPage
      title="Portrait & Group"
      next={{ name: "Urban & Landscape", href: "/photography/urban-landscape" }}
      columns={columns}
    />
  );
}
