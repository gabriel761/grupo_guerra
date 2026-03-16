"use client";

import { useState } from "react";
import Image from "next/image";

const navLinks = [
    { label: "Início", href: "/" },
    { label: "Sobre nós", href: "/sobre" },
    { label: "Clientes e estruturas", href: "/clientes" },
    { label: "Contato", href: "/contato" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="w-full bg-primary/90 backdrop-blur-sm sticky top-0 z-50">
            <div className="max-w-[1280px] mx-auto flex items-center justify-between px-6 py-4 md:py-6 md:justify-center">
                {/* Mobile logo */}
                <div className="md:hidden w-10 h-10 relative">
                    <Image
                        src="/images/logo.png"
                        alt="Grupo Guerra"
                        fill
                        className="object-contain"
                    />
                </div>

                {/* Desktop nav links */}
                <ul className="hidden md:flex items-center gap-12 lg:gap-20">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className="font-[var(--font-inter)] font-light text-white text-base tracking-tight hover:text-secondary transition-colors duration-300"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Hamburger */}
                <button
                    className="md:hidden flex flex-col gap-1.5 p-2"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Menu"
                >
                    <span
                        className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
                    />
                    <span
                        className={`block w-6 h-0.5 bg-white transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`}
                    />
                    <span
                        className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
                    />
                </button>
            </div>

            {/* Mobile menu */}
            <div
                className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"}`}
            >
                <ul className="flex flex-col items-center gap-4 pb-6">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className="font-light text-white text-lg tracking-tight hover:text-secondary transition-colors"
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
