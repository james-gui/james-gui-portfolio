"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "py-4 bg-[#030014]/80 backdrop-blur-md border-b border-white/5" : "py-6 bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <Link href="/" className="text-xl font-mono font-bold text-white group">
                    <span className="text-neon-cyan group-hover:text-neon-magenta transition-colors">&lt;</span>
                    James
                    <span className="text-neon-cyan group-hover:text-neon-magenta transition-colors">/&gt;</span>
                </Link>

                <nav className="hidden md:flex gap-8">
                    {navLinks.map((link, index) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-mono text-slate-400 hover:text-neon-cyan transition-colors"
                        >
                            <span className="text-neon-magenta mr-1">0{index + 1}.</span> {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Menu Placeholder - keeping it simple for now */}
                <div className="md:hidden">
                    <button className="text-white hover:text-neon-cyan">
                        Menu
                    </button>
                </div>
            </div>
        </motion.header>
    );
}
