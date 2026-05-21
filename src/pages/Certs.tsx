import MatrixRain from "@/components/MatrixRain";
import Navbar from "@/components/Navbar";
import CertificationsSection from "@/components/CertificationsSection";
import Footer from "@/components/Footer";

const Certs = () => {
  return (
    <div className="scanlines min-h-screen bg-background scroll-smooth">
      <MatrixRain />
      <Navbar />
      <CertificationsSection />
      <Footer />
    </div>
  );
};

export default Certs;
