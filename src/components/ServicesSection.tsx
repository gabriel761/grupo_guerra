import Image from "next/image";

export default function ServicesSection() {
    return (
        <section className="w-full bg-primary py-16 md:py-20 px-4 md:px-8">
            <div className="max-w-[1100px] mx-auto">
                <div className="relative w-full aspect-[1066/779] rounded-lg overflow-hidden">
                    <Image
                        src="/images/services.png"
                        alt="Seção Nossos serviços apresentando os serviços oferecidos pela empresa, como projetos navais, infraestrutura, reparo naval, tubulação de alta pressão, ar condicionado, sopradores, escoramentos, navegação, armazenamento e construção naval."
                        fill
                        className="object-contain"
                    />
                </div>
            </div>
        </section>
    );
}
