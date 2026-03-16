import Image from "next/image";

const logos = [
    { src: "/images/logos/logo-10-tormene.png", alt: "Tormene Group" },
    { src: "/images/logos/logo-1-aker.png", alt: "Aker Solutions" },
    { src: "/images/logos/logo-9-shell.png", alt: "Shell" },
    { src: "/images/logos/logo-8-ph.png", alt: "PH Hydraulics & Engineering" },
    { src: "/images/logos/logo-7-petrobras.png", alt: "Petrobras" },
    { src: "/images/logos/logo-11-weatherford.png", alt: "Weatherford" },
    { src: "/images/logos/logo-5-atlantico.png", alt: "Estaleiro Atlântico Sul" },
    { src: "/images/logos/logo-2-baker.png", alt: "Baker Hughes" },
    { src: "/images/logos/logo-6-brasfels.png", alt: "BrasFELS" },
    { src: "/images/logos/logo-3-halliburton.png", alt: "Halliburton" },
    { src: "/images/logos/logo-4-oilequip.png", alt: "Oil Equip" },
];

export default function ClientsSection() {
    return (
        <section id="clientes" className="w-full bg-white py-16 md:py-24">
            <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-12 md:gap-20">
                <h2 className="font-[var(--font-open-sans)] font-bold text-2xl md:text-3xl lg:text-[40px] text-primary text-center">
                    Clientes satisfeitos
                </h2>

                {/* Logos Container */}
                <div className="w-full px-4 overflow-x-auto no-scrollbar">
                    {/* 
            Desktop/Tablet: Flex wrap centered 
            Mobile: Horizontal scroll (flex nowrap)
          */}
                    <div className="flex flex-nowrap md:flex-wrap items-center justify-start md:justify-center gap-6 md:gap-x-12 md:gap-y-10 min-w-max md:min-w-0 mx-auto max-w-[1152px]">
                        {logos.map((logo, index) => (
                            <div
                                key={index}
                                className="relative h-16 sm:h-20 md:h-[84px] w-[140px] sm:w-[160px] md:w-[178px] shrink-0 flex items-center justify-center filter grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
                            >
                                <Image
                                    src={logo.src}
                                    alt={logo.alt}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
