import Navbar from "@/components/home/Navbar";
import ContatoHero from "@/components/contato/ContatoHero";
import Footer from "@/components/home/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contato | Grupo Guerra",
    description:
        "Entre em contato conosco por e-mail para orçamentos e mais informações sobre nossos serviços e especializações estruturais.",
};

export default function ContatoPage() {
    return (
        <main className="min-h-screen bg-primary flex flex-col">
            <Navbar />

            {/* Spacer so the hero doesn't hide under the fixed/absolute nav - adjusting cleanly */}
            <div className="pt-[76px] lg:pt-[110px] flex-1">
                <ContatoHero />
            </div>

            <Footer />
        </main>
    );
}
