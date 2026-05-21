import MatrixRain from "@/components/MatrixRain";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="scanlines min-h-screen bg-background scroll-smooth">
      <MatrixRain />
      <Navbar />
      <AboutSection />
      <Footer />
    </div>
  );
};

export default About;
