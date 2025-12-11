'use client';

import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaArrowLeft } from 'react-icons/fa';
import Link from 'next/link';
import Image from 'next/image';

const experiences = [
    {
        title: "Fullstack Developer",
        company: "Freelance",
        period: "2022 - Present",
        description: "Building custom web applications for various clients. Handling both frontend and backend development using modern tech stack."
    },
    {
        title: "Frontend Developer",
        company: "Web Agency",
        period: "2021 - 2022",
        description: "Developed responsive websites and landing pages. Collaborated with designers to implement pixel-perfect UI."
    },
    {
        title: "Junior Web Developer",
        company: "Startup",
        period: "2020 - 2021",
        description: "Started my career building web applications. Learned best practices in web development and version control."
    },
];

const education = [
    {
        degree: "Bachelor of Software Enginner",
        school: "University",
        period: "2019 - 2023",
        description: "Focused on software engineering and web technologies."
    },
];

const skills = {
    languages: ["JavaScript", "TypeScript", "PHP", "Python", "Go", "Java", "Kotlin", "C#"],
    frontend: ["React", "Next.js", "Vue.js", "Angular", "Flutter", "Tailwind CSS"],
    backend: ["Node.js", "Express", "Laravel", "Django", "Spring Boot", ".NET"],
    database: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Firebase", "Prisma"],
    tools: ["Git", "Docker", "Kubernetes", "AWS", "Linux", "Nginx", "Vercel"],
};

export default function CVPage() {
    return (
        <main className="min-h-screen py-20 px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
                {/* Back Button */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-8"
                >
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                    >
                        <FaArrowLeft /> Back to Home
                    </Link>
                </motion.div>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-6 md:p-8 rounded-2xl mb-8"
                >
                    <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                        {/* Foto profil */}
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-slate-800 overflow-hidden relative flex-shrink-0">
                            <Image
                                src="/foto.png"
                                alt="Foto Rizieq"
                                fill
                                sizes="128px"
                                className="object-cover"
                            />
                        </div>

                        <div className="flex-1">
                            <h1 className="text-3xl md:text-4xl font-bold mb-2">Rizieq</h1>
                            <p className="text-xl text-purple-400 mb-4">Web Developer</p>

                            <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                                <span className="flex items-center gap-2">
                                    <FaMapMarkerAlt /> Indonesia
                                </span>
                                <a href="mailto:mail@rinarahost.site" className="flex items-center gap-2 hover:text-white transition-colors">
                                    <FaEnvelope /> mail@rinarahost.site
                                </a>
                                <a href="https://github.com/rizieqmaulana1004" className="flex items-center gap-2 hover:text-white transition-colors">
                                    <FaGithub /> GitHub
                                </a>
                                <a href="https://www.linkedin.com/in/rizieq-maulana-976a89363/" className="flex items-center gap-2 hover:text-white transition-colors">
                                    <FaLinkedin /> LinkedIn
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Summary */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card p-6 md:p-8 rounded-2xl mb-8"
                >
                    <h2 className="text-xl font-bold mb-4 text-purple-400">About</h2>
                    <p className="text-gray-300 leading-relaxed">
                        A passionate Web Developer with 3+ years of experience building modern web applications.
                        Focused on React/Next.js ecosystem and Node.js backend development.
                        I enjoy solving problems and creating user-friendly digital experiences.
                    </p>
                </motion.div>

                {/* Skills */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-card p-6 md:p-8 rounded-2xl mb-8"
                >
                    <h2 className="text-xl font-bold mb-6 text-purple-400">Skills</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="text-sm font-semibold text-gray-400 mb-3">Languages</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.languages.map(skill => (
                                    <span key={skill} className="px-3 py-1 bg-blue-500/20 rounded-full text-sm text-blue-300">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold text-gray-400 mb-3">Frontend</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.frontend.map(skill => (
                                    <span key={skill} className="px-3 py-1 bg-purple-500/20 rounded-full text-sm text-purple-300">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold text-gray-400 mb-3">Backend</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.backend.map(skill => (
                                    <span key={skill} className="px-3 py-1 bg-pink-500/20 rounded-full text-sm text-pink-300">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold text-gray-400 mb-3">Database</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.database.map(skill => (
                                    <span key={skill} className="px-3 py-1 bg-green-500/20 rounded-full text-sm text-green-300">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="md:col-span-2">
                            <h3 className="text-sm font-semibold text-gray-400 mb-3">Tools & DevOps</h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.tools.map(skill => (
                                    <span key={skill} className="px-3 py-1 bg-slate-500/20 rounded-full text-sm text-slate-300">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Experience */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass-card p-6 md:p-8 rounded-2xl mb-8"
                >
                    <h2 className="text-xl font-bold mb-6 text-purple-400">Experience</h2>

                    <div className="space-y-6">
                        {experiences.map((exp, index) => (
                            <div key={index} className="border-l-2 border-purple-500/30 pl-4">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                                    <h3 className="font-semibold text-white">{exp.title}</h3>
                                    <span className="text-sm text-gray-500">{exp.period}</span>
                                </div>
                                <p className="text-purple-400 text-sm mb-2">{exp.company}</p>
                                <p className="text-gray-400 text-sm">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Education */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="glass-card p-6 md:p-8 rounded-2xl mb-8"
                >
                    <h2 className="text-xl font-bold mb-6 text-purple-400">Education</h2>

                    <div className="space-y-6">
                        {education.map((edu, index) => (
                            <div key={index} className="border-l-2 border-pink-500/30 pl-4">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                                    <h3 className="font-semibold text-white">{edu.degree}</h3>
                                    <span className="text-sm text-gray-500">{edu.period}</span>
                                </div>
                                <p className="text-pink-400 text-sm mb-2">{edu.school}</p>
                                <p className="text-gray-400 text-sm">{edu.description}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Certificates - sertifikat yang udah lu dapet */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 }}
                    className="glass-card p-6 md:p-8 rounded-2xl mb-8"
                >
                    <h2 className="text-xl font-bold mb-6 text-purple-400">Certificates</h2>

                    <div className="text-gray-400 text-center py-8">
                        <p>Add your certificates here</p>
                    </div>
                </motion.div>

                {/* Print/Download Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-center"
                >
                    <button
                        onClick={() => window.print()}
                        className="px-8 py-3 bg-purple-500 hover:bg-purple-600 rounded-full font-semibold transition-colors"
                    >
                        Print / Download PDF
                    </button>
                </motion.div>
            </div>
        </main>
    );
}
