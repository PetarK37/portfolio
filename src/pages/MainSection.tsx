import AboutSection from "../components/layout/AboutSection";
import ContactSection from "../components/layout/ContactSection";
import ExperienceSection from "../components/layout/ExperienceSection";
import HeroSection from "../components/layout/HeroSection";
import ProjectsSection from "../components/layout/ProjectsSection";
import SkillsSection from "../components/layout/SkillsSection";

function MainSection() {
  return (
    <main className="w-full">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}

export default MainSection;
