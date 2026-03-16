import Image from "next/image";

const tabs = [
    {
        title: "Nossos serviços",
        description:
            "Corpo técnico de inspeção com profissionais qualificados nas especialidades: Inspetores de solda Nivel 1 e 2, LP e PM. Também realizamos testes hidrostáticos até 15.000 PSI em spolls e equipamentos, testes de tração até 800 Toneladas.",
        image: "/images/tab-services.png",
        alt: "Estaleiro industrial ao pôr do sol, com grandes guindastes amarelos usados para construção e reparo de navios.",
        extraText: null,
    },
    {
        title: "Desenvolvimento de Projetos",
        description:
            "Estudo, análise e desenvolvimento de projetos de engenharia nas áreas de estruturas metálicas, tubulação, vasos de pressão, contentores norma DNV e equipamentos em geral.",
        image: "/images/tab-projects.png",
        alt: "Equipamentos industriais de grande porte pintados de azul, transportados sobre uma carreta de múltiplos eixos.",
        extraText: null,
    },
    {
        title: "Processos especiais de soldagem",
        description:
            "Extenso acervo técnico de procedimentos operacionais e inspeção de solda em normas AWS D1.1, ASME 1X e ANSI para aços carbono, alta liga, entre outros. Também executamos trabalhos em PEAD (polietileno de alta densidade) através de solda em eletro fusão.",
        image: "/images/tab-welding.png",
        alt: "Soldador em ação com máscara de proteção, emitindo faíscas azuis intensas durante processo industrial.",
        extraText: null,
    },
    {
        title: "Desenvolvimento",
        description:
            "Possuímos equipe técnica com capacidade no desenvolvimento de projetos de engenharia nas áreas de estrutura metálica, vasos de pressão, NR-13, tubulação industrial e no desenvolvimento de equipamentos para indústria petroquímica e de Óleo e gás.",
        image: "/images/tab-development.png",
        alt: "Modelo 3D de uma máquina de soldar metais com detalhes de engrenagens grandes dentro de uma fábrica.",
        extraText:
            "Possuímos programas específicos para elaboração e modelagem de projetos em 3D, desenvolvemos memorias de cálculo por elementos finitos, assegurando confiabilidade e segurança em nossos projetos.",
    },
];

export default function SobreServiceTabs() {
    return (
        <section className="w-full bg-primary py-16 md:py-24">
            <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col gap-16 md:gap-24 lg:gap-32">
                {tabs.map((tab, i) => (
                    <div
                        key={i}
                        className="flex flex-col lg:flex-row items-start gap-8 md:gap-10 lg:gap-[70px]"
                    >
                        {/* Image */}
                        <div className="relative w-full max-w-full lg:w-[570px] lg:min-w-[570px] h-[260px] sm:h-[320px] md:h-[380px] lg:h-[420px] rounded-2xl overflow-hidden shrink-0">
                            <Image
                                src={tab.image}
                                alt={tab.alt}
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>

                        {/* Text */}
                        <div className="flex flex-col gap-5 md:gap-6 flex-1 justify-center lg:min-h-[420px]">
                            <h2 className="font-[var(--font-open-sans)] font-bold text-2xl md:text-3xl text-white leading-tight">
                                {tab.title}
                            </h2>
                            <p className="font-[var(--font-open-sans)] font-normal text-base text-white/90 leading-relaxed">
                                {tab.description}
                            </p>
                            {tab.extraText && (
                                <p className="font-[var(--font-open-sans)] font-normal text-base text-white/90 leading-relaxed">
                                    {tab.extraText}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
