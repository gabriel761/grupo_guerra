import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CertificationCards from "@/components/CertificationCards";
import AboutSection from "@/components/AboutSection";
import ClientsSection from "@/components/ClientsSection";
import ServicesSection from "@/components/ServicesSection";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <CertificationCards />
      <AboutSection />
      <ClientsSection />
      <ServicesSection />
      <ContactCTA />
      <Footer />
    </main>
  );
}
