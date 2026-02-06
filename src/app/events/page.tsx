"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import Navbar from "@/components/Navbar";
import EventModal from "@/components/EventModal";
import { HiCalendar, HiLocationMarker } from "react-icons/hi";

export default function EventsPage() {
    const [selectedEvent, setSelectedEvent] = useState<typeof portfolioData.events[0] | null>(null);

    return (
        <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-900 selection:text-cyan-50">
            <Navbar />

            <section className="pt-32 pb-20 px-4">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
                            Tech Events & Conferences
                        </h1>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                            Presentations, workshops, and community events where I share knowledge and learn from others.
                        </p>
                        <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full mt-8" />
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {portfolioData.events.map((event, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                onClick={() => setSelectedEvent(event)}
                                className="group cursor-pointer"
                            >
                                <div className="glass-card rounded-2xl overflow-hidden h-full flex flex-col hover:border-cyan-500/50 transition-colors">
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={event.image}
                                            alt={event.title}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                                        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                                            <div className="flex items-center gap-2 text-xs font-medium bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full border border-slate-700">
                                                <HiCalendar className="text-cyan-400" />
                                                <span>{event.date}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-6 flex-grow flex flex-col">
                                        <h3 className="text-xl font-bold font-display mb-3 group-hover:text-cyan-400 transition-colors">
                                            {event.title}
                                        </h3>
                                        <p className="text-slate-400 text-sm mb-4 flex-grow">
                                            {event.description}
                                        </p>
                                        <div className="flex items-center gap-2 text-slate-500 text-sm mt-auto">
                                            <HiLocationMarker />
                                            <span>{event.location}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <EventModal
                isOpen={!!selectedEvent}
                onClose={() => setSelectedEvent(null)}
                event={selectedEvent}
            />
        </main>
    );
}
