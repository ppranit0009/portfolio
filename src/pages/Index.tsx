import MatrixRain from "@/components/MatrixRain";
import Navbar from "@/components/Navbar";
import TerminalHero from "@/components/TerminalHero";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="scanlines min-h-screen bg-background scroll-smooth">
      <MatrixRain />
      <Navbar />
      <TerminalHero />
      <AboutSection />
      <Footer />
    </div>
  );
};

export default Index;
