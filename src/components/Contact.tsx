"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import Link from "next/link";
import { FaPaperPlane } from "react-icons/fa";

export default function Contact() {
    return (
        <section id="contact" className="section-padding bg-linear-to-b from-transparent to-slate-100/50 dark:to-slate-900/50">
            <div className="container-custom max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-foreground">Get In Touch</h2>
                    <div className="w-20 h-1 bg-linear-to-r from-cyan-500 to-purple-500 mx-auto rounded-full mb-8" />
                    <p className="text-muted-foreground text-lg">
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center gap-8"
                >


                    <div className="flex gap-6 mt-8">
                        {portfolioData.socialLinks.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url}
                                target="_blank"
                                className="text-muted-foreground hover:text-cyan-400 transition-colors text-3xl"
                            >
                                <link.icon />
                                <span className="sr-only">{link.name}</span>
                            </Link>
                        ))}
                    </div>

                    <footer className="mt-20 text-muted-foreground/80 text-sm">
                        <p>© {new Date().getFullYear()} {portfolioData.personalInfo.name}. All rights reserved.</p>
                    </footer>
                </motion.div>
            </div>
        </section>
    );
}
