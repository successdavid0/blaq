import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import WorkSection from "@/components/WorkSection";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <div className="divider" />
        <AboutSection />
        <div className="divider" />
        <WorkSection />
        <div className="divider" />
        <ServicesSection />
        <div className="divider" />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
