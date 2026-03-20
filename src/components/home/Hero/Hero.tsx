import Image from "next/image";
import styles from './Hero.module.css'

export default function Hero() {
    return (
        <section
            id="inicio"
            className="relative w-full bg-gradient-to-b from-primary from-[48%] to-primary-light to-[115%] overflow-hidden"
        >
            <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-center lg:items-center gap-8 px-6 md:px-10 py-12 lg:py-20 relative lg:min-h-[600px] xl:min-h-[700px]">
                {/* Left content */}
                <div className="flex flex-col items-center lg:items-start gap-8 lg:gap-12 w-full lg:w-[480px] shrink-0 z-10 relative">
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
                <div className="relative lg:absolute lg:right-[1%] xl:right-[1%] lg:top-1/2 lg:-translate-y-1/2 w-full lg:w-[700px] xl:w-[850px] h-[300px] sm:h-[400px] lg:h-[600px] xl:h-[700px] pointer-events-none mt-8 lg:mt-0">

                    <Image
                        src="/images/hero-ship-1.png"
                        alt="Sea and sky background"
                        fill
                        className={`object-contain ${styles.seaAndSkyBackground}`}
                        priority
                    />
                    <div className={`${styles.backGrid}`}>
                        <Image
                            src="/images/hero-ship-2.png"
                            alt="Back grid"
                            fill
                            className={`object-contain`}
                            priority
                        />
                    </div>

                    <div className={`${styles.bottomGrid}`}>
                        <Image
                            src="/images/hero-ship-3.png"
                            alt="Bottom grid"
                            fill
                            className={`object-contain `}
                            priority
                        />
                    </div>
                    <div className={`${styles.boat}`}>
                        <Image
                            src="/images/hero-ship-4.png"
                            alt="Boat"
                            fill
                            className={`object-contain `}
                            priority
                        />
                    </div>

                    <div className={`${styles.boatGrid}`}>
                        <Image
                            src="/images/hero-ship-5.png"
                            alt="Boat grid"
                            fill
                            className="object-contain  "
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
