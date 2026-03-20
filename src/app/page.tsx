import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero/Hero";
import CertificationCards from "@/components/home/CertificationCards";
import AboutSection from "@/components/home/AboutSection";
import ClientsSection from "@/components/home/ClientsSection";
import ServicesSection from "@/components/home/ServicesSection";
import ContactCTA from "@/components/home/ContactCTA";
import Footer from "@/components/home/Footer";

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
