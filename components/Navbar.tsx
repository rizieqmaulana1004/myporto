'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

// Daftar menu navigasi
const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Tech', href: '#tech' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Cek posisi scroll buat ngubah style navbar
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Tutup menu mobile kalo ukuran layar berubah jadi desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setMobileMenuOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Kunci scroll body kalo menu mobile lagi kebuka
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [mobileMenuOpen]);

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={clsx(
                    'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex justify-between items-center',
                    scrolled ? 'bg-slate-900/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
                )}
            >
                <Link href="/" className="text-2xl font-bold font-mono text-white">
                    MyPorto
                </Link>

                {/* Menu desktop - cuma keliatan di layar gede */}
                <ul className="hidden md:flex gap-8">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link
                                href={link.href}
                                className="text-gray-300 hover:text-white transition-colors"
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Tombol hamburger buat mobile */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden p-2 text-white hover:text-purple-400 transition-colors"
                    aria-label="Toggle menu"
                >
                    {mobileMenuOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
                </button>
            </motion.nav>

            {/* Menu mobile - muncul dari kanan */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        {/* Overlay buat nutup menu kalo diklik di luar */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileMenuOpen(false)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
                        />

                        {/* Panel menu-nya */}
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'tween', duration: 0.3 }}
                            className="fixed top-0 right-0 h-full w-72 bg-slate-900/20 backdrop-blur-xl z-50 md:hidden border-l border-white/10"
                        >
                            {/* Header menu mobile */}
                            <div className="flex justify-between items-center p-6 border-b border-white/10">
                                <span className="text-xl font-bold text-white">Menu</span>
                                <button
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="p-2 text-white hover:text-purple-400 transition-colors"
                                    aria-label="Close menu"
                                >
                                    <HiX size={24} />
                                </button>
                            </div>

                            {/* List menu-nya */}
                            <ul className="p-6 space-y-4">
                                {navLinks.map((link, index) => (
                                    <motion.li
                                        key={link.name}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="block py-3 px-4 text-lg text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.li>
                                ))}
                            </ul>

                            {/* Tombol CV di menu mobile */}
                            <div className="absolute bottom-8 left-6 right-6">
                                <Link
                                    href="/cv"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block w-full py-3 text-center bg-purple-500 hover:bg-purple-600 rounded-lg font-semibold transition-colors"
                                >
                                    View CV
                                </Link>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
