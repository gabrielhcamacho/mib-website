"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
    { label: "Home", href: "/" },
    { label: "Serviços", href: "/servicos" },
    { label: "Processos", href: "/processos" },
    { label: "Cases", href: "/cases" },
    { label: "Sobre", href: "/sobre" },
    { label: "Contato", href: "/contato" },
];

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                    ? "bg-white/95 backdrop-blur-md shadow-sm py-4"
                    : "bg-transparent py-6"
                }`}
        >
            <div className="container-mib flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="relative z-10">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold tracking-tight">MIB</span>
                        <span className="hidden sm:block text-sm text-gray-500 font-medium">
                            Make It Better
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`relative text-sm font-medium transition-colors duration-300 hover:text-[#0038FF] ${pathname === item.href ? "text-[#0038FF]" : "text-gray-700"
                                }`}
                        >
                            {item.label}
                            {pathname === item.href && (
                                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#0038FF]" />
                            )}
                        </Link>
                    ))}
                </nav>

                {/* CTA Button */}
                <div className="hidden lg:block">
                    <Link
                        href="/contato"
                        className="inline-flex items-center justify-center px-6 py-3 bg-[#0038FF] text-white text-sm font-medium rounded-none transition-all duration-300 hover:bg-[#0030DD] hover:scale-[1.02]"
                    >
                        Falar com especialista
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="lg:hidden relative z-10 p-2"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <div className="w-6 h-5 flex flex-col justify-between">
                        <span
                            className={`block h-0.5 w-full bg-black transition-transform duration-300 origin-center ${isMobileMenuOpen ? "rotate-45 translate-y-2" : ""
                                }`}
                        />
                        <span
                            className={`block h-0.5 w-full bg-black transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-0" : ""
                                }`}
                        />
                        <span
                            className={`block h-0.5 w-full bg-black transition-transform duration-300 origin-center ${isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                                }`}
                        />
                    </div>
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`lg:hidden fixed inset-0 bg-white transition-all duration-500 ${isMobileMenuOpen
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                    }`}
                style={{ top: "80px" }}
            >
                <nav className="container-mib py-8 flex flex-col gap-6">
                    {navItems.map((item, index) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`text-2xl font-medium transition-all duration-300 ${isMobileMenuOpen
                                    ? "opacity-100 translate-x-0"
                                    : "opacity-0 -translate-x-4"
                                } ${pathname === item.href ? "text-[#0038FF]" : "text-black"}`}
                            style={{ transitionDelay: `${index * 50}ms` }}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <Link
                        href="/contato"
                        className={`mt-4 inline-flex items-center justify-center px-8 py-4 bg-[#0038FF] text-white text-lg font-medium transition-all duration-300 ${isMobileMenuOpen
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-4"
                            }`}
                        style={{ transitionDelay: "300ms" }}
                    >
                        Falar com especialista
                    </Link>
                </nav>
            </div>
        </header>
    );
}
