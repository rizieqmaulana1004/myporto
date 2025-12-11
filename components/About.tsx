'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function About() {
    return (
        <section id="about" className="py-20 px-6 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="grid md:grid-cols-2 gap-12 items-center"
            >
                <div className="relative">
                    <div className="w-full aspect-square rounded-2xl bg-white/10 p-1">
                        <div className="w-full h-full bg-slate-900 rounded-xl overflow-hidden relative">
                            <Image
                                src="/foto.png"
                                alt="Foto Rizieq"
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>
                    {/* Elemen dekoratif biar keliatan estetik */}
                    <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full border border-white/10 rounded-2xl" />
                </div>

                <div className="space-y-6">
                    <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
                    <p className="text-gray-300 leading-relaxed text-lg">
                        I'm a Web Developer passionate about building clean, functional, and user-friendly websites.
                        I enjoy turning ideas into reality through code and always strive to write maintainable solutions.
                    </p>
                    <p className="text-gray-300 leading-relaxed text-lg">
                        My focus is on the React/Next.js ecosystem for frontend and Node.js for backend.
                        I'm still learning and growing every day, but I always give my best on every project I work on.
                    </p>

                    <div className="flex gap-4 pt-4">
                        <div className="glass-card px-6 py-4 rounded-xl text-center">
                            <h3 className="text-2xl font-bold text-purple-400">3+</h3>
                            <p className="text-sm text-gray-400">Years Coding</p>
                        </div>
                        <div className="glass-card px-6 py-4 rounded-xl text-center">
                            <h3 className="text-2xl font-bold text-pink-400">20+</h3>
                            <p className="text-sm text-gray-400">Projects Built</p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
