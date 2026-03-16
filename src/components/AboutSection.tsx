import Image from "next/image";

export default function AboutSection() {
    return (
        <section id="sobre" className="relative w-full">
            {/* Background image with overlay */}
            <div className="relative w-full h-[400px] md:h-[500px] lg:h-[528px] overflow-hidden">
                <Image
                    src="/images/about-ship.png"
                    alt="Um navio de carga gigante ancorado"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-[rgba(14,14,48,0.75)]" />
            </div>

            {/* Text content overlaid */}
            <div className="bg-primary">
                <div className="max-w-[934px] mx-auto flex flex-col items-center gap-6 md:gap-8 py-14 md:py-16 px-6">
                    <h2 className="font-[var(--font-open-sans)] font-bold text-2xl md:text-[32px] text-white text-center leading-tight">
                        Quem somos
                    </h2>
                    <p className="font-[var(--font-open-sans)] font-normal text-sm text-white text-center tracking-tight leading-relaxed max-w-[934px]">
                        Somos uma empresa de referência em engenharia, construção e
                        manutenção industrial, com fabricação e montagem sob medida para os
                        setores de óleo e gás, MRO e PSV&apos;s.
                    </p>
                    <a
                        href="#sobre"
                        className="bg-secondary text-white font-bold text-sm py-4 px-10 rounded-none hover:brightness-110 transition-all duration-300 font-[var(--font-inter)]"
                    >
                        Mais sobre nós
                    </a>
                </div>
            </div>
        </section>
    );
}
