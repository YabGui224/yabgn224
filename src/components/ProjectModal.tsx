"use client";

import { motion, AnimatePresence } from "framer-motion";
import { HiX } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";
import { useState } from "react";
import ImageViewer from "./ImageViewer";

interface ProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    project: {
        title: string;
        type?: string;
        category?: string;
        description: string;
        techStack: string[];
        githubUrl: string;
        tags: string[];
        image?: string;
        gallery?: string[];
    } | null;
}

export default function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    if (!project) return null;

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={onClose}
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
                        />

                        {/* Modal Container */}
                        <div className="fixed inset-0 z-50 overflow-y-auto">
                            <div className="flex min-h-full items-center justify-center p-4">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                    onClick={(e) => e.stopPropagation()}
                                    className="bg-card border border-border/50 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl shadow-cyan-900/20 relative"
                                >
                                    <div className="relative h-64 w-full bg-slate-800 group">
                                        {project.image ? (
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="w-full h-full object-cover cursor-pointer transition-transform hover:scale-105 duration-500"
                                                onClick={() => setSelectedImage(project.image!)}
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-900">
                                                <span className="text-4xl">🚀</span>
                                            </div>
                                        )}

                                        <button
                                            onClick={onClose}
                                            className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors backdrop-blur-md z-10"
                                        >
                                            <HiX size={20} />
                                        </button>
                                        <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent pointer-events-none" />
                                        <div className="absolute bottom-6 left-6 right-6 pointer-events-none">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="px-2 py-1 text-xs font-semibold bg-cyan-900/50 text-cyan-400 border border-cyan-700/50 rounded-full backdrop-blur-md">
                                                    {project.category || "Project"}
                                                </span>
                                                {project.type === "private" && (
                                                    <span className="px-2 py-1 text-xs font-semibold bg-red-900/50 text-red-400 border border-red-700/50 rounded-full backdrop-blur-md">
                                                        Private
                                                    </span>
                                                )}
                                            </div>
                                            <h2 className="text-3xl font-display font-bold text-white mb-2">{project.title}</h2>
                                        </div>
                                    </div>

                                    <div className="p-8">
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {project.techStack.map((tech, i) => (
                                                <span
                                                    key={i}
                                                    className="px-3 py-1 text-xs font-medium rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>

                                        <h3 className="text-lg font-semibold text-cyan-600 dark:text-cyan-400 mb-2">About the Project</h3>
                                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8 text-lg">
                                            {project.description}
                                        </p>

                                        {project.gallery && project.gallery.length > 0 && (
                                            <div className="mb-8">
                                                <h3 className="text-lg font-semibold text-purple-600 dark:text-purple-400 mb-4">Gallery</h3>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    {project.gallery.map((img, index) => (
                                                        <div
                                                            key={index}
                                                            className="aspect-video rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/50 cursor-pointer group relative"
                                                            onClick={() => setSelectedImage(img)}
                                                        >
                                                            <img
                                                                src={img}
                                                                alt={`${project.title} gallery ${index + 1}`}
                                                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                                            />
                                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        <div className="flex justify-end pt-6 border-t border-border">
                                            <a
                                                href={project.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${project.type === 'private'
                                                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                                                    : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg hover:shadow-cyan-500/25'
                                                    }`}
                                                onClick={(e) => project.type === 'private' && e.preventDefault()}
                                            >
                                                <FaGithub size={20} />
                                                {project.type === 'private' ? 'Source Private' : 'View Code'}
                                            </a>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </>
                )}
            </AnimatePresence>

            <ImageViewer
                key={selectedImage}
                isOpen={!!selectedImage}
                onClose={() => setSelectedImage(null)}
                src={selectedImage || ""}
                alt="Full screen view"
            />
        </>
    );
}
