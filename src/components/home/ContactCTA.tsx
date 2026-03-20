import Image from "next/image";

interface ContactCTAProps {
    title?: string;
    subtitle?: string;
    imageSrc?: string;
    imageAlt?: string;
    /** "two-col" = image on right (Home page style), "banner" = image as bg (Sobre nós style) */
    variant?: "two-col" | "banner";
}

export default function ContactCTA({
    title = "Interessado em saber mais? Entre em contato com o nosso time",
    subtitle,
    imageSrc = "/images/oil-rig.png",
    imageAlt = "Plataforma de petróleo em alto-mar",
    variant = "two-col",
}: ContactCTAProps) {
    if (variant === "banner") {
        return (
            <section id="contato" className="w-full bg-primary px-4 md:px-8 py-12 md:py-16">
                <div className="max-w-[1280px] mx-auto rounded-3xl overflow-hidden relative h-[420px] md:h-[480px]">
                    {/* Background image */}
                    <Image
                        src={imageSrc}
                        alt={imageAlt}
                        fill
                        className="object-cover"
                    />
                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-[#0b0b0d]/60" />
                    {/* Border */}
                    <div className="absolute inset-0 rounded-3xl border border-[#19191a]" />

                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-8 text-center">
                        <h2 className="font-[var(--font-open-sans)] font-bold text-2xl md:text-[32px] text-white leading-tight max-w-[650px]">
                            {title}
                        </h2>
                        {subtitle && (
                            <p className="font-[var(--font-open-sans)] font-normal text-base text-white/90">
                                {subtitle}
                            </p>
                        )}
                        <a
                            href="#contato"
                            className="bg-accent text-white font-[var(--font-open-sans)] font-bold text-sm text-center py-4 px-8 rounded-2xl w-fit hover:brightness-110 transition-all duration-300 mt-2"
                        >
                            Entre em contato
                        </a>
                    </div>
                </div>
            </section>
        );
    }

    // Default: "two-col" variant (Home page)
    return (
        <section id="contato" className="w-full bg-primary px-4 md:px-8 py-12 md:py-20">
            <div className="max-w-[974px] mx-auto bg-secondary rounded-tl-3xl rounded-br-3xl overflow-hidden">
                <div className="flex flex-col lg:flex-row items-center gap-8 p-8 md:p-12 lg:px-12 lg:py-6">
                    {/* Text */}
                    <div className="flex flex-col gap-10 lg:gap-16 flex-1">
                        <h2 className="font-[var(--font-open-sans)] font-bold text-2xl md:text-[32px] text-white leading-tight">
                            {title}
                        </h2>
                        {subtitle && (
                            <p className="font-[var(--font-open-sans)] font-normal text-base text-white/90">
                                {subtitle}
                            </p>
                        )}
                        <a
                            href="#contato"
                            className="bg-accent text-white font-[var(--font-open-sans)] font-bold text-sm text-center py-5 px-8 rounded-2xl w-fit hover:brightness-110 transition-all duration-300"
                        >
                            Entre em contato
                        </a>
                    </div>

                    {/* Image */}
                    <div className="relative w-full max-w-[355px] h-[300px] md:h-[400px] lg:h-[469px] rounded-3xl overflow-hidden shrink-0">
                        <Image
                            src={imageSrc}
                            alt={imageAlt}
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
