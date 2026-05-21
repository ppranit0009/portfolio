import MatrixRain from "@/components/MatrixRain";
import Navbar from "@/components/Navbar";
import SkillsSection from "@/components/SkillsSection";
import Footer from "@/components/Footer";

const Skills = () => {
  return (
    <div className="scanlines min-h-screen bg-background scroll-smooth">
      <MatrixRain />
      <Navbar />
      <SkillsSection />
      <Footer />
    </div>
  );
};

export default Skills;
