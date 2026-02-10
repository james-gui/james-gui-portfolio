"use client";
import { motion } from "framer-motion";

const experiences = [
    {
        company: "University of Southern California",
        role: "Researcher",
        period: "Oct 2025 - Dec 2025",
        description: "Assistant researcher at the Ultrafast Quantum Opto-Spintronics Group.",
    },
    {
        company: "Bastion Trading",
        role: "Research Intern",
        period: "Aug 2025",
        description: "Developed delta-neutral pair trading models achieving 20% annualized returns (Sharpe 2.81). Leveraged statistical arbitrage, Monte Carlo simulations, and Engle-Granger tests using Python and Backtrader.",
    },
    {
        company: "Booster Robotics",
        role: "Engineer Intern",
        period: "Jul 2025",
        description: "Tested humanoid robots focusing on locomotion, gait analysis, and dynamic behaviors. Validated firmware and debugged control systems to ensure robust performance.",
    },
];

export default function Experience() {
    return (
        <section className="min-h-screen py-20 px-4 flex flex-col items-center justify-center relative bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" id="experience">
            <div className="max-w-4xl w-full">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-mono font-bold text-white mb-20 pl-8"
                >
                    <span className="text-neon-cyan">03.</span> Experience
                </motion.h2>

                <div className="relative border-l border-white/20 ml-8 md:ml-12 space-y-16">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative pl-8 md:pl-12"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-neon-magenta rounded-full shadow-[0_0_10px_#ff00ff]" />

                            <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                            <p className="text-neon-cyan font-mono text-sm mb-4">
                                {exp.company} <span className="text-slate-500">|</span> {exp.period}
                            </p>
                            <p className="text-slate-400 max-w-2xl leading-relaxed">
                                {exp.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
