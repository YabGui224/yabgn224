"use client";

import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiCalendar, HiLocationMarker } from "react-icons/hi";
import { useState } from "react";
import ImageViewer from "./ImageViewer";

interface EventModalProps {
    isOpen: boolean;
    onClose: () => void;
    event: {
        title: string;
        date: string;
        description: string;
        location: string;
        image: string;
        gallery?: string[];
        details: string;
    } | null;
}

export default function EventModal({ isOpen, onClose, event }: EventModalProps) {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    if (!event) return null;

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
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
                        />

                        {/* Modal Container */}
                        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                className="bg-card border border-border/50 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto pointer-events-auto shadow-2xl shadow-cyan-900/20"
                            >
                                <div className="relative h-64 w-full group">
                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="w-full h-full object-cover cursor-pointer transition-transform hover:scale-105 duration-500"
                                        onClick={() => setSelectedImage(event.image)}
                                    />
                                    <button
                                        onClick={onClose}
                                        className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors backdrop-blur-md z-10"
                                    >
                                        <HiX size={20} />
                                    </button>
                                    <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent pointer-events-none" />
                                    <div className="absolute bottom-6 left-6 right-6 pointer-events-none">
                                        <h2 className="text-3xl font-display font-bold text-white mb-2">{event.title}</h2>
                                        <div className="flex flex-wrap gap-4 text-slate-300">
                                            <div className="flex items-center gap-1.5">
                                                <HiCalendar className="text-cyan-400" />
                                                <span className="text-sm">{event.date}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <HiLocationMarker className="text-purple-400" />
                                                <span className="text-sm">{event.location}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-8">
                                    <h3 className="text-lg font-semibold text-cyan-600 dark:text-cyan-400 mb-2">About the Event</h3>
                                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                                        {event.description}
                                    </p>

                                    <h3 className="text-lg font-semibold text-purple-600 dark:text-purple-400 mb-2">My Participation</h3>
                                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                                        {event.details}
                                    </p>

                                    {event.gallery && event.gallery.length > 0 && (
                                        <>
                                            <h3 className="text-lg font-semibold text-cyan-600 dark:text-cyan-400 mb-4">Event Gallery</h3>
                                            <div className="grid grid-cols-2 gap-4">
                                                {event.gallery.slice(0, 4).map((img, index) => (
                                                    <div key={index} className="aspect-video rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-pointer group" onClick={() => setSelectedImage(img)}>
                                                        <img
                                                            src={img}
                                                            alt={`Event gallery ${index + 1}`}
                                                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                                        />
                                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                                                    </div>
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </div>
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>

            <ImageViewer
                isOpen={!!selectedImage}
                onClose={() => setSelectedImage(null)}
                src={selectedImage || ""}
                alt="Event full screen view"
            />
        </>
    );
}
