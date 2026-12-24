import CharacterCards from "./components/CharacterCards";
import HeroSection from "./components/HeroSection";
import ProjectsCard from "./components/ProjectsCard";

export default function Home() {
  return (
    <CharacterCards>
      <HeroSection />
      <ProjectsCard />
    </CharacterCards>
  );
}
