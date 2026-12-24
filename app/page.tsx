import CharacterCards from "./components/CharacterCards";
import HeroSection from "./components/HeroSection";
import ProjectsCard from "./components/ProjectsCard";

// Square picture for Google results, which crop the wide share image (opengraph-image.png) badly
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: "https://www.pacolau.com",
  primaryImageOfPage: "https://www.pacolau.com/paco-lau.png",
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CharacterCards>
        <HeroSection />
        <ProjectsCard />
      </CharacterCards>
    </>
  );
}
