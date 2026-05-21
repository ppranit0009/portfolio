import MatrixRain from "@/components/MatrixRain";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Contact = () => {
  return (
    <div className="scanlines min-h-screen bg-background scroll-smooth">
      <MatrixRain />
      <Navbar />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Contact;
