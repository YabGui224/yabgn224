"use client";

import { motion, AnimatePresence } from "framer-motion";
import { HiX } from "react-icons/hi";

interface ImageViewerProps {
    isOpen: boolean;
    onClose: () => void;
    src: string;
    alt: string;
}

export default function ImageViewer({ isOpen, onClose, src, alt }: ImageViewerProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4"
                    onClick={onClose}
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-slate-800/50 hover:bg-slate-700/80 rounded-full text-white transition-colors z-[110]"
                    >
                        <HiX size={30} />
                    </button>

                    <motion.img
                        src={src}
                        alt={alt}
                        className="max-w-full max-h-[90vh] object-contain rounded-md shadow-2xl"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
