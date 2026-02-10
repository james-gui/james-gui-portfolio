"use client";
import { motion } from "framer-motion";
import { FaUnity, FaPython, FaCode } from "react-icons/fa";
import { SiOpencv, SiFlutter, SiFirebase, SiDart, SiMongodb } from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

const techStack = [
    { name: "Unity", icon: FaUnity, color: "hover:text-white" },
    { name: "Python", icon: FaPython, color: "hover:text-[#3776AB]" },
    { name: "OpenCV", icon: SiOpencv, color: "hover:text-[#5C3EE8]" },
    { name: "Flutter", icon: SiFlutter, color: "hover:text-[#02569B]" },
    { name: "Firebase", icon: SiFirebase, color: "hover:text-[#FFCA28]" },
    { name: "Dart", icon: SiDart, color: "hover:text-[#0175C2]" },
    { name: "MongoDB", icon: SiMongodb, color: "hover:text-[#47A248]" },
    { name: "Raven", icon: FaCode, color: "hover:text-neon-cyan" },
    { name: "C#", icon: TbBrandCSharp, color: "hover:text-[#239120]" },
];

export default function About() {
    return (
        <section className="min-h-screen flex items-center justify-center py-20 px-4 relative z-10" id="about">
            <div className="max-w-6xl w-full">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
                >
                    {/* Text Content */}
                    <div className="space-y-6">
                        <h2 className="text-4xl md:text-5xl font-mono font-bold text-white mb-8">
                            <span className="text-neon-cyan">01.</span> About Me
                        </h2>
                        <div className="glass-panel p-8 rounded-2xl md:p-10 space-y-4 text-slate-300 text-lg leading-relaxed shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                            <p>
                                Hello! I'm James, a multidisciplinary engineer bridging the gap between digital intelligence and physical reality.
                            </p>
                            <p>
                                My work spans
                                <span className="text-neon-cyan"> Immersive XR</span>,
                                <span className="text-neon-magenta"> Autonomous Robotics</span>, and
                                <span className="text-neon-cyan"> Algorithmic Trading</span>.
                            </p>
                            <p>
                                Whether I'm training neural networks or designing low-latency systems, I'm driven by the challenge of complex problems.
                            </p>
                        </div>
                    </div>

                    {/* Tech Grid */}
                    <div className="grid grid-cols-3 gap-4">
                        {techStack.map((tech, index) => (
                            <motion.div
                                key={tech.name}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className={`flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-xl hover:border-neon-cyan/50 hover:bg-white/10 transition-all duration-300 group cursor-pointer ${tech.color}`}
                            >
                                <tech.icon className="text-4xl mb-3 transition-transform group-hover:scale-110" />
                                <span className="text-sm font-mono text-slate-400 group-hover:text-white">{tech.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
