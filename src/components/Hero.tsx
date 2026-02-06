"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import Link from "next/link";

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-3xl opacity-30 animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/20 rounded-full blur-3xl opacity-30 animate-pulse delay-1000" />
            </div>

            <div className="container-custom z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex-1 text-center md:text-left"
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-slate-100/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700 text-cyan-600 dark:text-cyan-400 text-sm font-medium mb-6">
                            Available for Freelance
                        </span>
                        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6 text-foreground">
                            Hi, I'm <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-purple-600">{portfolioData.personalInfo.name}</span>
                        </h1>
                        <h2 className="text-2xl md:text-3xl text-muted-foreground mb-8 font-light">
                            {portfolioData.personalInfo.subtitle}
                        </h2>
                        <p className="text-lg text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto md:mx-0">
                            {portfolioData.personalInfo.bio}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center md:justify-start justify-center gap-4">
                            <Link
                                href="#contact"
                                className="px-8 py-3 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition-all shadow-lg hover:shadow-cyan-500/25"
                            >
                                Contact Me
                            </Link>
                            <Link
                                href="#projects"
                                className="px-8 py-3 rounded-full bg-card border border-border hover:border-cyan-500 text-foreground font-medium transition-all"
                            >
                                View Projects
                            </Link>
                        </div>
                    </motion.div>

                    {/* Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex-1 relative max-w-md w-full"
                    >
                        <div className="relative aspect-square rounded-full overflow-hidden border-4 border-white/50 dark:border-slate-800/50 shadow-2xl shadow-cyan-500/20 bg-slate-100 dark:bg-slate-900">
                            <img
                                src="/images/profil.png"
                                alt={portfolioData.personalInfo.name}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-linear-to-tr from-cyan-500/10 to-purple-500/10 mix-blend-overlay" />
                        </div>

                        {/* Decorative background elements behind image */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-linear-to-r from-cyan-500/20 to-purple-500/20 blur-3xl rounded-full -z-10 animate-pulse" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
