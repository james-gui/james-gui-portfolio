"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useLenis } from "lenis/react";

const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
];

export default function FloatingNavbar() {
    const [activeTab, setActiveTab] = useState("Home");
    const lenis = useLenis();

    useEffect(() => {
        const handleScroll = () => {
            const sections = navLinks.map(link => document.querySelector(link.href));

            let currentSection = "";

            // Check which section is most visible
            sections.forEach((section) => {
                if (section instanceof HTMLElement) {
                    const rect = section.getBoundingClientRect();
                    // Logic: If top of section is within the top half of viewport
                    // or if bottom of section is still in viewport
                    if (rect.top <= window.innerHeight / 3 && rect.bottom >= window.innerHeight / 3) {
                        const matchingLink = navLinks.find(link => link.href === `#${section.id}`);
                        if (matchingLink) currentSection = matchingLink.name;
                    }
                }
            });

            if (currentSection) setActiveTab(currentSection);
        };

        window.addEventListener("scroll", handleScroll);
        // Call once to set initial state
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (target: string, name: string) => {
        setActiveTab(name);
        const element = document.querySelector(target);
        if (element instanceof HTMLElement) {
            lenis?.scrollTo(element);
        }
    };

    return (
        <div className="fixed top-8 left-0 right-0 z-50 flex justify-center px-4">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-full p-1.5 shadow-2xl flex items-center gap-1">
                {navLinks.map((link) => (
                    <button
                        key={link.name}
                        onClick={() => scrollToSection(link.href, link.name)}
                        className={`
              relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300
              ${activeTab === link.name ? "text-black" : "text-white hover:text-white/80"}
            `}
                    >
                        {activeTab === link.name && (
                            <motion.div
                                layoutId="active-pill"
                                className="absolute inset-0 bg-neon-cyan rounded-full"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                style={{ zIndex: -1 }}
                            />
                        )}
                        <span className="relative z-10">{link.name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
