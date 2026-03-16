import Image from "next/image";

const cards = [
    {
        icon: "/images/icon-quality.png",
        title: "Sistema de Gestão de Qualidade",
        description:
            "Realizamos auditorias e manutenções frequentes para garantir a qualidade e satisfação dos clientes",
        borderColor: "#1fa49e",
    },
    {
        icon: "/images/icon-iso.png",
        title: "Certificação\nISO 9001:2015",
        description:
            "Desde 2015, a classificação é concedida a empresas que seguem normas de qualidade, controle e planejamento.",
        borderColor: "#20a39e",
    },
    {
        icon: "/images/icon-crc.png",
        title: "CRC\nPetrobras",
        description:
            "Emitido a fornecedores de bens e/ou serviços que atendem aos requisitos e se qualificam obtendo a pontuação exigida.",
        borderColor: "#20a4a0",
    },
];

export default function CertificationCards() {
    return (
        <section className="w-full bg-primary py-12 md:py-16">
            <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-20 justify-items-center">
                {cards.map((card, i) => (
                    <div
                        key={i}
                        className="bg-white rounded-2xl shadow-[8px_8px_25px_rgba(0,0,0,0.25)] w-full max-w-[322px] h-[268px] relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
                        style={{ borderBottom: `12px solid ${card.borderColor}` }}
                    >
                        {/* Icon */}
                        <div className="absolute left-4 top-8 w-[45px] h-[45px]">
                            <Image
                                src={card.icon}
                                alt=""
                                fill
                                className="object-contain"
                            />
                        </div>

                        {/* Content */}
                        <div className="absolute left-4 bottom-7 right-4 flex flex-col gap-5">
                            <h3 className="font-[var(--font-open-sans)] font-bold text-xl text-dark-text leading-6 whitespace-pre-line">
                                {card.title}
                            </h3>
                            <p className="font-[var(--font-open-sans)] font-normal text-sm text-dark-desc leading-[16.8px]">
                                {card.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
