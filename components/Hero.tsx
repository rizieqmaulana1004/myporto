'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FaFileAlt } from 'react-icons/fa';
import Link from 'next/link';

const roles = ["Web Developer", "Frontend Developer", "Backend Developer"];

export default function Hero() {
    const [mounted, setMounted] = useState(false);
    const [roleIndex, setRoleIndex] = useState(0);
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;

        const currentRole = roles[roleIndex];
        const timeout = setTimeout(() => {
            if (!isDeleting) {
                setText(currentRole.substring(0, text.length + 1));
                if (text.length === currentRole.length) {
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                setText(currentRole.substring(0, text.length - 1));
                if (text.length === 0) {
                    setIsDeleting(false);
                    setRoleIndex((prev) => (prev + 1) % roles.length);
                }
            }
        }, isDeleting ? 50 : 150);

        return () => clearTimeout(timeout);
    }, [text, isDeleting, roleIndex, mounted]);

    return (
        <section id="hero" className="h-screen flex flex-col justify-center items-center text-center relative overflow-hidden" translate="no">

            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-bold mb-4"
            >
                Hello, I'm <span className="text-purple-400">Rizieq</span>
            </motion.h1>

            <div className="text-2xl md:text-3xl font-light text-gray-300 h-10 mb-8 min-h-[40px] notranslate" translate="no">
                I am a <span className="notranslate">{mounted ? text : ""}</span><span className="animate-pulse">|</span>
            </div>

            <Link href="/cv">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-8 py-3 bg-white/10 glass-card rounded-full text-white font-semibold hover:bg-white/20 transition-all"
                >
                    <FaFileAlt />
                    View CV
                </motion.button>
            </Link>
        </section>
    );
}
