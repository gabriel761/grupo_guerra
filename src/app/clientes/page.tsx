import Navbar from "@/components/home/Navbar";
import ClientsSection from "@/components/home/ClientsSection";
import PhotoGallery from "@/components/clientes/PhotoGallery";
import ContactCTA from "@/components/home/ContactCTA";
import Footer from "@/components/home/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Clientes e Estruturas | Grupo Guerra",
    description:
        "Conheça nossos clientes satisfeitos e nossa infraestrutura de ponta, incluindo instalações de usinagem e bases operacionais modernas.",
};

const nossaEstruturaImages = [
    {
        src: "/images/estrutura-1.png",
        alt: "Interior de galpão industrial com equipamentos metálicos de grande porte na cor azul e ponte rolante amarela.",
    },
    {
        src: "/images/estrutura-2.jpg",
        alt: "Caminhão amarelo realizando o transporte de grande equipamento industrial azul em frente a galpão metálico.",
    },
    {
        src: "/images/estrutura-3.png",
        alt: "Estrutura metálica vermelha sendo içada por ponte rolante dentro de galpão industrial.",
    },
];

const usinagemImages = [
    {
        src: "/images/usinagem-1.png",
        alt: "Técnico operando máquina de furação e usinagem de grande porte em oficina industrial.",
    },
    {
        src: "/images/usinagem-2.png",
        alt: "Torno mecânico realizando usinagem de peça metálica de grande porte com acabamento de precisão.",
    },
    {
        src: "/images/usinagem-3.png",
        alt: "Operador utilizando furadeira radial industrial em processo de perfuração de peça metálica de grande porte.",
    },
];

export default function ClientesPage() {
    return (
        <main className="min-h-screen bg-primary">
            <Navbar />

            {/* The background of Navbar is usually transparent or dark, 
          let's ensure ClientsSection sits naturally below it. 
          To match Figma, we might need a dark spacer or use the global layout,
          but the original Figma shows ClientsSection right below a dark header area.
          Since Navbar sits inside a dark bg, we are safe. */}
            <div className="pt-24 lg:pt-[110px] bg-primary">
                <ClientsSection />
            </div>

            <PhotoGallery
                title="Nossa estrutura"
                description="Contamos com estruturas modernas, bases operacionais modernas e uma equipe altamente qualificada para atender demandas complexas de construção, manutenção e integração offshore. Oferecendo inovação, segurança e eficiência em cada projeto."
                images={nossaEstruturaImages}
            />

            <PhotoGallery
                title="Usinagem"
                description="Nossa usinagem é de alta precisão, projetada para atender às rigorosas exigências do setor naval e offshore. Trabalhamos com materiais de alta resistência, como aço inoxidável e ligas especiais, garantindo durabilidade e desempenho em ambientes extremos. Nossa equipe técnica é especializada em usinagem de peças sob medida, oferecendo soluções personalizadas para os nossos clientes."
                images={usinagemImages}
            />

            <ContactCTA
                variant="banner"
                title="Quer saber mais sobre o nosso trabalho?"
                subtitle="Clique aqui embaixo e entre em contato com agente"
                imageSrc="/images/cta-harbor.png"
                imageAlt="Guindastes industriais em operação ao entardecer, representando o setor portuário."
            />

            <Footer />
        </main>
    );
}
