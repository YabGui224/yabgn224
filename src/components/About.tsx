"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="section-padding relative">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">About Me</h2>
                    <div className="w-20 h-1 bg-linear-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6 text-muted-foreground text-lg leading-relaxed"
                    >
                        <p>
                            I am a passionate Software Engineer with a specialized focus on building scalable backend systems using <strong className="text-cyan-600 dark:text-cyan-400">NestJS</strong> and creating intuitive mobile experiences with <strong className="text-purple-600 dark:text-purple-400">Flutter</strong>.
                        </p>
                        <p>
                            My journey in tech is driven by a deep curiosity about the mathematics behind artificial intelligence. I believe that understanding the core algorithms unlocks the true potential of AI, allowing for more efficient and innovative solutions.
                        </p>
                        <p>
                            Currently, I am open to freelance opportunities where I can leverage my full-stack capabilities to help startups and businesses bring their ideas to life, while continuing my advanced studies in AI and Data Science.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-2xl -z-10" />
                        <div className="glass-card p-8 rounded-2xl border-l-4 border-l-cyan-500">
                            <h3 className="text-2xl font-bold font-display mb-4 text-foreground">Why work with me?</h3>
                            <ul className="space-y-4 text-muted-foreground">
                                <li className="flex items-start">
                                    <span className="text-cyan-600 dark:text-cyan-400 mr-2">▹</span>
                                    Strong architectural patterns (Clean Architecture, DDD)
                                </li>
                                <li className="flex items-start">
                                    <span className="text-cyan-600 dark:text-cyan-400 mr-2">▹</span>
                                    End-to-end development (Database to Mobile UI)
                                </li>
                                <li className="flex items-start">
                                    <span className="text-cyan-600 dark:text-cyan-400 mr-2">▹</span>
                                    Data-driven approach to problem solving
                                </li>
                                <li className="flex items-start">
                                    <span className="text-cyan-600 dark:text-cyan-400 mr-2">▹</span>
                                    Commitment to clean, maintainable code
                                </li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
