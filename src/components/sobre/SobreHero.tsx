import Image from "next/image";

export default function SobreHero() {
    return (
        <section className="w-full bg-primary">
            <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-[192px] pt-12 md:pt-16 pb-0 flex flex-col gap-10 md:gap-16">
                {/* Text block */}
                <div className="flex flex-col gap-3 text-center md:text-left">
                    <h1 className="font-[var(--font-open-sans)] font-bold text-4xl md:text-5xl lg:text-[46px] text-white leading-[1.2] tracking-tight">
                        Sobre nós.
                    </h1>
                    <p className="font-[var(--font-open-sans)] font-normal text-sm md:text-base text-white leading-[1.6] max-w-[603px] mx-auto md:mx-0">
                        Somos uma empresa de ponta no fornecimento de serviços de
                        engenharia, construção e manutenção para o setor industrial.
                        Fabricação e montagem de equipamentos sob medidas para a indústria,
                        mercado de óleo e gás, MRO e fabricação de PSV&apos;s.
                    </p>
                </div>

                {/* Full-width ship image */}
                <div className="relative w-full aspect-[896/456] rounded-2xl overflow-hidden">
                    <Image
                        src="/images/sobre-ship.png"
                        alt="Navio petroleiro navegando em alto-mar, representando operações navais e offshore da Grupo Guerra."
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
            </div>
        </section>
    );
}
