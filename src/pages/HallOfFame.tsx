import MatrixRain from "@/components/MatrixRain";
import Navbar from "@/components/Navbar";
import HallOfFameSection from "@/components/HallOfFameSection";
import Footer from "@/components/Footer";

const HallOfFame = () => {
  return (
    <div className="scanlines min-h-screen bg-background scroll-smooth">
      <MatrixRain />
      <Navbar />
      <HallOfFameSection />
      <Footer />
    </div>
  );
};

export default HallOfFame;
