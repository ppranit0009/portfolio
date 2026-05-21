import MatrixRain from "@/components/MatrixRain";
import Navbar from "@/components/Navbar";
import ProjectsSection from "@/components/ProjectsSection";
import Footer from "@/components/Footer";

const Projects = () => {
  return (
    <div className="scanlines min-h-screen bg-background scroll-smooth">
      <MatrixRain />
      <Navbar />
      <ProjectsSection />
      <Footer />
    </div>
  );
};

export default Projects;
