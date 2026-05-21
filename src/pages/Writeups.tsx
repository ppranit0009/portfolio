import MatrixRain from "@/components/MatrixRain";
import Navbar from "@/components/Navbar";
import CTFWriteupsSection from "@/components/CTFWriteupsSection";
import Footer from "@/components/Footer";

const Writeups = () => {
  return (
    <div className="scanlines min-h-screen bg-background scroll-smooth">
      <MatrixRain />
      <Navbar />
      <CTFWriteupsSection />
      <Footer />
    </div>
  );
};

export default Writeups;
