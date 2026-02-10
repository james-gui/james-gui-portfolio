"use client";
import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import Image from "next/image";

const projects = [
    {
        title: "R-EYE-DER",
        description: "Hands-free, real-time visual attention coaching for drivers. Prevents fatigue and target fixation using gaze tracking and object detection on Raven AR glasses.",
        tags: ["Python", "Raven Framework", "YOLOv7", "OpenCV"],
        image: "/images/r-eye-der.jpg",
        github: "https://github.com/thejellyshroom/r-eye-der",
        demo: "https://devpost.com/software/r-eye-der#updates",
    },
    {
        title: "Focus Guardian",
        description: "AI-powered desktop app for ADHD focus monitoring. Uses webcam and screen analysis to detect distraction in real-time and provide gentle interventions. Features emotion awareness via Hume AI.",
        tags: ["Python", "PyQt6", "OpenAI Vision", "Hume AI"],
        image: "/images/focus-guardian.jpg",
        github: "https://github.com/Hilo-Hilo/Memories-AI-Hackathon",
        demo: "https://www.youtube.com/watch?v=hQMT0d7uPpw",
    },
    {
        title: "HarrowMe",
        description: "A comprehensive school management mobile app managed attendance, prefect sanctions, and gym tracking. Built with Flutter and Firebase for seamless real-time data updates.",
        tags: ["Flutter", "Firebase", "Dart", "Mobile"],
        image: "/images/HarrowMe.jpg",
        github: "#",
        demo: "https://www.youtube.com/watch?v=xNBrXMS64as",
    },
];

export default function Projects() {
    return (
        <section className="min-h-screen py-20 px-4 flex flex-col items-center justify-center bg-gradient-to-b from-transparent via-black/80 to-transparent" id="projects">
            <div className="max-w-6xl w-full">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-mono font-bold text-white mb-16"
                >
                    <span className="text-neon-cyan">02.</span> Selected Projects
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group relative bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden hover:border-neon-cyan/50 transition-colors duration-300 flex flex-col"
                        >
                            {/* Image Placeholder or Actual Image */}
                            <div className="h-48 w-full relative overflow-hidden group-hover:opacity-80 transition-opacity">
                                {project.image.startsWith("/") ? (
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover"
                                    />
                                ) : (
                                    <div className={`absolute inset-0 ${project.image}`} />
                                )}
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                            </div>

                            {/* Content */}
                            <div className="p-6 relative z-10 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-2xl font-bold text-white group-hover:text-neon-cyan transition-colors">
                                        {project.title}
                                    </h3>
                                    <div className="flex gap-4 text-slate-400">
                                        {project.github && project.github !== "#" && (
                                            <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                                <FiGithub size={22} />
                                            </a>
                                        )}
                                        {project.demo && project.demo !== "#" && (
                                            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                                <FiExternalLink size={22} />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <p className="text-slate-400 mb-6 line-clamp-4 leading-relaxed flex-grow">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-xs font-mono text-neon-magenta bg-neon-magenta/10 px-2 py-1 rounded-sm border border-neon-magenta/20">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Hover Glow */}
                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-neon-cyan/20 rounded-2xl pointer-events-none transition-all duration-500" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
