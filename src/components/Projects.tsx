"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import Link from "next/link";
import { FaGithub, FaEye } from "react-icons/fa";
import ProjectModal from "./ProjectModal";

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

interface Project {
    title: string;
    type?: string;
    category?: string;
    description: string;
    techStack: string[];
    githubUrl: string;
    tags: string[];
    image?: string;
    gallery?: string[];
}

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleProjectClick = (project: any) => {
        if (project.category !== "Backend") {
            setSelectedProject(project);
            setIsModalOpen(true);
        }
    };

    return (
        <section id="projects" className="section-padding relative">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-foreground">Featured Projects</h2>
                    <div className="w-20 h-1 bg-linear-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {portfolioData.projects.map((project, index) => {
                        const isBackend = project.category === "Backend";

                        return (
                            <motion.div
                                key={index}
                                variants={item}
                                className={`glass-card rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-colors group flex flex-col`}
                            >
                                {!isBackend && project.image && (
                                    <div
                                        className="relative h-48 w-full overflow-hidden bg-slate-800 cursor-pointer"
                                        onClick={() => handleProjectClick(project)}
                                    >
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-linear-to-t from-background/90 via-transparent to-transparent" />
                                        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                            <FaEye className="text-white" />
                                        </div>
                                    </div>
                                )}

                                <div className="p-6 flex flex-col">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <span className="text-xs font-semibold text-cyan-400 mb-2 block tracking-wider uppercase">
                                                {project.category || "Project"}
                                            </span>
                                            <h3 className="text-xl font-bold font-display text-foreground group-hover:text-cyan-400 transition-colors">
                                                {project.title}
                                            </h3>
                                        </div>
                                        {/* Show generic link or badge */}
                                        {isBackend && (
                                            project.type === "public" ? (
                                                <Link href={project.githubUrl} target="_blank" className="text-muted-foreground hover:text-foreground transition-colors" onClick={(e) => e.stopPropagation()}>
                                                    <FaGithub size={20} />
                                                </Link>
                                            ) : (
                                                <span className="px-2 py-1 text-xs font-semibold bg-muted text-muted-foreground border border-border rounded-full flex items-center gap-1">
                                                    Private
                                                </span>
                                            )
                                        )}
                                    </div>

                                    <div className="mb-6 max-h-[150px] overflow-y-auto pr-2 scrollbar-hide">
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            {project.description}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {project.techStack.map((tech: string, i: number) => (
                                            <span
                                                key={i}
                                                className="px-3 py-1 text-xs font-medium rounded-full bg-muted text-muted-foreground border border-border"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                <div className="mt-8 text-center">
                    <Link
                        href={portfolioData.personalInfo.github}
                        target="_blank"
                        className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-card border border-border hover:border-cyan-500 text-foreground hover:text-cyan-400 transition-all group"
                    >
                        <span>More projects on GitHub</span>
                        <FaGithub className="group-hover:scale-110 transition-transform" />
                    </Link>
                </div>
            </div>

            <ProjectModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                project={selectedProject}
            />
        </section>
    );
}
