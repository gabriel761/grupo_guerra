import Image from "next/image";

interface PhotoGalleryProps {
    title: string;
    description: string;
    images: {
        src: string;
        alt: string;
        // Optional aspect ratio hints for desktop: "portrait", "landscape", "panoramic"
        type?: "portrait" | "landscape" | "panoramic";
    }[];
}

export default function PhotoGallery({
    title,
    description,
    images,
}: PhotoGalleryProps) {
    // We expect exactly 3 images based on the design
    const [img1, img2, img3] = images;

    return (
        <section className="w-full bg-primary py-12 md:py-16 lg:py-20">
            <div className="max-w-[1040px] mx-auto px-4 md:px-6 flex flex-col items-center gap-12 lg:gap-20">

                {/* Header Text */}
                <div className="flex flex-col items-center text-center gap-4 lg:gap-6 max-w-[717px]">
                    <h2 className="font-[var(--font-open-sans)] font-bold text-3xl md:text-4xl lg:text-[40px] text-white leading-tight">
                        {title}
                    </h2>
                    <p className="font-[var(--font-open-sans)] font-normal text-sm md:text-base text-white/90 leading-relaxed text-balance">
                        {description}
                    </p>
                </div>

                {/* Gallery Grid */}
                <div className="w-full flex flex-col gap-4 md:gap-5">
                    {/* Top Row: Portrait + Landscape */}
                    <div className="flex flex-col lg:flex-row gap-4 md:gap-5">
                        <div className="relative w-full lg:w-[373px] h-[300px] sm:h-[400px] lg:h-[470px] rounded-2xl overflow-hidden shrink-0">
                            <Image
                                src={img1.src}
                                alt={img1.alt}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="relative w-full lg:flex-1 h-[300px] sm:h-[400px] lg:h-[470px] rounded-2xl overflow-hidden shrink-0">
                            <Image
                                src={img2.src}
                                alt={img2.alt}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>

                    {/* Bottom Row: Panoramic */}
                    <div className="relative w-full h-[250px] sm:h-[350px] lg:h-[455px] rounded-2xl overflow-hidden shrink-0">
                        <Image
                            src={img3.src}
                            alt={img3.alt}
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}
