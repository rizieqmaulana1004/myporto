'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export default function Contact() {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Message sent! (Demo only)");
    };

    return (
        <section id="contact" className="py-20 px-6">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-3xl md:text-4xl font-bold mb-16 text-center"
                >
                    Get In Touch
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Info kontak gw */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h3 className="text-2xl font-semibold">Let's Build Something Great</h3>
                        <p className="text-gray-400">
                            Whether you're launching a new product, scaling an existing platform, or need technical consultation — I'm here to help.
                            Currently open to freelance projects, full-time opportunities, and exciting collaborations.
                        </p>

                        <div className="flex gap-4">
                            <a href="https://github.com/rizieqmaulana1004/" className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors hover:text-purple-400">
                                <FaGithub size={24} />
                            </a>
                            <a href="https://www.linkedin.com/in/rizieq-maulana-976a89363/" className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors hover:text-blue-400">
                                <FaLinkedin size={24} />
                            </a>
                            <a href="mailto:mail@rinarahost.site" className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors hover:text-pink-400">
                                <FaEnvelope size={24} />
                            </a>
                        </div>
                    </motion.div>

                    {/* Form buat kirim pesan */}
                    <motion.form
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-gray-300">Name</label>
                            <input
                                type="text"
                                id="name"
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors"
                                placeholder="John Doe"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-gray-300">Email</label>
                            <input
                                type="email"
                                id="email"
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors"
                                placeholder="john@example.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
                            <textarea
                                id="message"
                                rows={4}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                                placeholder="Your message..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg font-bold transition-all"
                        >
                            Send Message
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
}
