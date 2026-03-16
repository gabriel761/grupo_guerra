import Image from "next/image";

const navLinks = [
    { label: "Início", href: "/" },
    { label: "Sobre nós", href: "/sobre" },
    { label: "Clientes e estruturas", href: "/clientes" },
    { label: "Contato", href: "/contato" },
];

export default function Footer() {
    return (
        <footer className="w-full bg-primary border-t-2 border-b-4 border-secondary rounded-bl-3xl rounded-br-3xl">
            <div className="max-w-[1149px] mx-auto px-6 md:px-10 py-10 md:py-12">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-16 lg:gap-40">
                    {/* Logo */}
                    <div className="relative w-[100px] h-[100px] md:w-[138px] md:h-[138px] shrink-0">
                        <Image
                            src="/images/logo.png"
                            alt="Grupo Guerra"
                            fill
                            className="object-contain"
                        />
                    </div>

                    {/* Nav links */}
                    <nav className="flex flex-col items-center md:items-start gap-4 md:gap-6 lg:gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="font-[var(--font-inter)] font-light text-white text-base md:text-xl tracking-tight hover:text-secondary transition-colors duration-300"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Contact info */}
                    <div className="flex flex-col items-center md:items-start gap-3 md:gap-4">
                        <span className="font-[var(--font-open-sans)] font-bold text-white text-xl">
                            Email
                        </span>
                        <span className="font-[var(--font-open-sans)] font-light text-white text-xl tracking-tight">
                            joaoneto@grupoguerra.com.br
                        </span>
                    </div>
                </div>
            </div>

            {/* Bottom line */}
            <div className="text-center py-4">
                <p className="font-[var(--font-inter)] font-light text-white text-sm md:text-base tracking-tight">
                    @Todos os direitos reservados
                </p>
            </div>
        </footer>
    );
}
