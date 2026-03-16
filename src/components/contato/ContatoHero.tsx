import Image from "next/image";

export default function ContatoHero() {
    return (
        <section className="relative w-full h-[calc(100vh-110px)] min-h-[600px] flex items-center justify-center p-4 lg:p-10">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/contato-bg.png"
                    alt="Vista aérea de porto com navios conteineiros e rebocadores no fim da tarde, ilustrando área de atuação do Grupo Guerra."
                    fill
                    className="object-cover"
                    priority
                />
            </div>

            {/* Center Plaque (Gradient Overlay) */}
            <div className="relative z-10 bg-gradient-to-t from-[#111140] to-[#373678] w-full max-w-[768px] rounded-2xl flex flex-col items-center justify-center pt-16 pb-20 px-6 sm:px-12 md:px-16 shadow-2xl">
                <h1 className="font-[var(--font-open-sans)] font-bold text-4xl sm:text-5xl md:text-[48px] text-white tracking-[-2px] text-center leading-tight mb-10 md:mb-14">
                    Entre em Contato
                </h1>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full">
                    <div className="relative shrink-0 w-[48px] h-[48px]">
                        <Image
                            src="/images/icon-mail.svg"
                            alt="Ícone de envelope de e-mail"
                            fill
                            className="object-contain"
                        />
                    </div>
                    <a
                        href="mailto:joaoneto@grupoguerrabr.com.br"
                        className="font-[var(--font-open-sans)] font-light text-xl sm:text-2xl md:text-[32px] text-white tracking-[-0.4px] text-center hover:opacity-80 transition-opacity"
                    >
                        joaoneto@grupoguerrabr.com.br
                    </a>
                </div>
            </div>
        </section>
    );
}
