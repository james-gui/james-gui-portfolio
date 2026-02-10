"use client";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

export default function Contact() {
    return (
        <section className="min-h-[80vh] py-20 px-4 flex flex-col items-center justify-center relative bg-gradient-to-t from-neon-cyan/5 to-transparent" id="contact">
            <div className="max-w-2xl w-full text-center">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-neon-cyan font-mono mb-6"
                >
                    04. What's Next?
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-6xl font-bold text-white mb-8"
                >
                    Get In Touch
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-slate-400 text-lg mb-12 leading-relaxed"
                >
                    I'm currently looking for new opportunities across the tech spectrum,
                    with a focus on <span className="text-neon-cyan">XR</span>,
                    <span className="text-neon-magenta"> Robotics</span>, and
                    <span className="text-neon-cyan"> Quant</span>.
                    Whether you have a question or just want to say hi, my inbox is always open.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                >
                    <a
                        href="mailto:jamesgui@usc.edu"
                        className="inline-block px-10 py-4 border border-neon-cyan text-neon-cyan font-mono lowercase tracking-wider hover:bg-neon-cyan hover:text-black transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,243,255,0.4)]"
                    >
                        jamesgui@usc.edu
                    </a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="mt-24 flex justify-center gap-8 text-slate-500"
                >
                    <a href="https://github.com/james-gui" target="_blank" rel="noopener noreferrer">
                        <FaGithub size={24} className="hover:text-neon-cyan transition-colors" />
                    </a>
                    <a href="https://www.linkedin.com/in/james-gui-a13379219/" target="_blank" rel="noopener noreferrer">
                        <FaLinkedinIn size={24} className="hover:text-neon-cyan transition-colors" />
                    </a>
                    <a href="https://x.com/james_gui67" target="_blank" rel="noopener noreferrer">
                        <FaXTwitter size={24} className="hover:text-neon-cyan transition-colors" />
                    </a>
                </motion.div>

                <footer className="mt-20 text-xs font-mono text-slate-600">
                    <p>Designed & Built by James</p>
                </footer>
            </div>
        </section>
    );
}
