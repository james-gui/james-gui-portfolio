"use client";
import { motion, useSpring } from "framer-motion";
import { useEffect } from "react";
import { useLenis } from "lenis/react";

export default function Hero() {
    const lenis = useLenis();
    const mouseX = useSpring(0, { stiffness: 50, damping: 20 });
    const mouseY = useSpring(0, { stiffness: 50, damping: 20 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX - 250);
            mouseY.set(e.clientY - 250);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <section className="relative h-screen w-full overflow-hidden flex flex-col justify-center items-center" id="home">
            {/* Dynamic Background Grid */}
            <div
                className="absolute inset-0 z-0 opacity-20"
                style={{
                    backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
                    backgroundSize: "50px 50px",
                    maskImage: "radial-gradient(circle at center, black, transparent 80%)",
                }}
            />

            {/* Background Glow Follower */}
            <motion.div
                className="fixed top-0 left-0 w-[500px] h-[500px] bg-neon-cyan/20 rounded-full blur-[100px] pointer-events-none z-0"
                style={{
                    x: mouseX,
                    y: mouseY,
                }}
            />

            {/* Content */}
            <div className="z-10 text-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <span className="text-neon-cyan tracking-[0.2em] uppercase text-sm font-semibold mb-4 block">
                        Robotics & Quant Engineer
                    </span>
                </motion.div>

                <motion.h1
                    className="text-5xl md:text-8xl font-bold font-mono mb-6 text-white"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                >
                    JAMES <span className="text-transparent bg-clip-text bg-linear-to-r from-neon-cyan to-neon-magenta text-glow">GUI</span>
                </motion.h1>

                <motion.p
                    className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl mb-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    Pushing the boundaries of XR, AI, Robotics, and Quantitative Finance.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <button
                        onClick={() => lenis?.scrollTo('#projects')}
                        className="group relative px-8 py-3 bg-transparent border border-neon-cyan text-neon-cyan font-mono uppercase tracking-wider overflow-hidden transition-all hover:text-black hover:bg-neon-cyan hover:shadow-[0_0_20px_rgba(0,243,255,0.5)] cursor-pointer"
                    >
                        <span className="relative z-10">View Projects</span>
                        <div className="absolute inset-0 bg-neon-cyan transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 z-0" />
                    </button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >
                <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-neon-magenta to-transparent" />
            </motion.div>
        </section>
    );
}
