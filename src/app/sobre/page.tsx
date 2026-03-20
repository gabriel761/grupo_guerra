import Navbar from "@/components/home/Navbar";
import SobreHero from "@/components/sobre/SobreHero";
import SobreServiceTabs from "@/components/sobre/SobreServiceTabs";
import ContactCTA from "@/components/home/ContactCTA";
import Footer from "@/components/home/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sobre Nós | Grupo Guerra",
    description:
        "Somos uma empresa de ponta no fornecimento de serviços de engenharia, construção e manutenção para o setor industrial.",
};

export default function SobrePage() {
    return (
        <main className="min-h-screen">
            <Navbar />
            <SobreHero />
            <SobreServiceTabs />
            <ContactCTA
                variant="banner"
                title="Quer saber mais sobre o nosso trabalho?"
                subtitle="Clique aqui embaixo e entre em contato com agente"
                imageSrc="/images/cta-harbor.png"
                imageAlt="Guindastes industriais em operação ao entardecer, representando o setor portuário e de infraestrutura pesada."
            />
            <Footer />
        </main>
    );
}
