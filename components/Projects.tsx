'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import Image from 'next/image';

// Data proyek-proyek lu masukin sini
const projects = [
    {
        title: "Tourism Booking Platform",
        description: "A tourism website for a diving resort featuring booking system, schedule management, and admin dashboard. Built with modern web technologies for optimal performance.",
        tags: ["Next.js", "PostgreSQL", "REST API", "Tailwind CSS"],
        github: "https://github.com/rizieqmaulana1004/rumahselamlembeh",
        demo: "https://rumahselamlembeh.com/en",
        image: "/project/agen.png"
    },
    {
        title: "E-Commerce Platform",
        description: "Full-featured online store with product catalog, shopping cart, payment integration, and order management. Responsive design that works on all devices.",
        tags: ["React", "Node.js", "MongoDB", "Stripe"],
        github: "#",
        demo: "#",
        image: "/project/toko.png"
    },
    {
        title: "Company Profile Website",
        description: "Modern company website with dynamic content management, contact form integration, and SEO optimization. Clean design focused on user experience.",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
        github: "#",
        demo: "#",
        image: "/project/company.png"
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-20 px-6">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-3xl md:text-4xl font-bold mb-16 text-center"
                >
                    Featured Projects
                </motion.h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card rounded-xl overflow-hidden flex flex-col h-full group"
                        >
                            {/* Gambar thumbnail proyek */}
                            <div className="h-48 w-full bg-slate-800 overflow-hidden relative">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                                <p className="text-gray-400 mb-4 flex-1">{project.description}</p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-xs px-3 py-1 bg-white/5 rounded-full border border-white/5 text-gray-300">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-4">
                                    <a href={project.github} className="flex items-center gap-2 text-sm font-medium hover:text-purple-400 transition-colors">
                                        <FaGithub size={18} /> Code
                                    </a>
                                    <a href={project.demo} className="flex items-center gap-2 text-sm font-medium hover:text-pink-400 transition-colors">
                                        <FaExternalLinkAlt size={16} /> Live Demo
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
