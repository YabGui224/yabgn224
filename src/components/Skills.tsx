"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Skills() {
    return (
        <section id="skills" className="section-padding bg-slate-50 dark:bg-slate-900/30">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-foreground">Technical Skills</h2>
                    <div className="w-20 h-1 bg-linear-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {portfolioData.skills.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card rounded-2xl p-6 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors"
                        >
                            <h3 className="text-xl font-bold text-cyan-600 dark:text-cyan-400 mb-6 border-b border-border pb-2">
                                {category.category}
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                {category.items.map((skill, i) => (
                                    <div key={i} className="flex items-center space-x-3 text-muted-foreground">
                                        {skill.icon && <skill.icon className="text-xl text-muted-foreground/80" />}
                                        <span className="font-medium">{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
