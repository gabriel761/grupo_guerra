import Image from "next/image";

export default function Hero() {
    return (
        <section
            id="inicio"
            className="relative w-full bg-gradient-to-b from-primary from-[48%] to-primary-light to-[115%] overflow-hidden"
        >
            <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-8 px-6 md:px-10 py-10 lg:py-12">
                {/* Left content */}
                <div className="flex flex-col items-center lg:items-start gap-8 lg:gap-12 w-full lg:w-[480px] shrink-0 z-10">
                    {/* Logo */}
                    <div className="w-[140px] h-[150px] md:w-[160px] md:h-[170px] lg:w-[190px] lg:h-[201px] relative">
                        <Image
                            src="/images/logo.png"
                            alt="Logotipo do Grupo Guerra, com o ícone de uma engrenagem contendo um navio no centro e o nome GRUPO GUERRA escrito abaixo em letras estilizadas."
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>

                    {/* Subtitle */}
                    <p className="font-[var(--font-inter)] font-light text-white text-base md:text-lg leading-7 tracking-tight text-center lg:text-left max-w-[480px]">
                        Transformando embarcações com engenharia de precisão,
                        <br className="hidden lg:block" /> inovação e excelência
                        inigualável.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 lg:gap-16 w-full sm:w-auto">
                        <a
                            href="#sobre"
                            className="group relative text-white font-[var(--font-open-sans)] font-semibold text-sm text-center py-4 px-8 hover:opacity-80 transition-opacity"
                        >
                            Saiba mais
                            <span className="absolute bottom-2 left-0 w-full h-1 bg-white rounded-full" />
                        </a>
                        <a
                            href="#contato"
                            className="bg-secondary text-white font-[var(--font-open-sans)] font-semibold text-sm text-center py-4 px-8 rounded-lg hover:brightness-110 transition-all duration-300"
                        >
                            Entre em Contato
                        </a>
                    </div>
                </div>

                {/* Right hero images */}
                <div className="relative w-full max-w-[750px] h-[260px] sm:h-[320px] md:h-[400px] lg:h-[480px]">
                    <Image
                        src="/images/hero-ship-4.png"
                        alt="Navio no alto mar com wireframes de engenharia"
                        fill
                        className="object-contain object-center"
                        priority
                    />
                    <Image
                        src="/images/hero-ship-5.png"
                        alt=""
                        fill
                        className="object-contain object-center mix-blend-screen opacity-60"
                        priority
                    />
                </div>
            </div>
        </section>
    );
}
