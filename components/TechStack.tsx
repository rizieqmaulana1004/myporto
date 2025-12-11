'use client';

import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaGitAlt, FaDocker, FaAws, FaPython, FaFigma, FaJs, FaPhp, FaVuejs, FaJava, FaLinux, FaAngular } from 'react-icons/fa';
import { SiNextdotjs, SiTypescript, SiTailwindcss, SiPostgresql, SiMongodb, SiFirebase, SiGraphql, SiPrisma, SiRedis, SiVercel, SiLaravel, SiMysql, SiGo, SiExpress, SiDjango, SiSpring, SiFlutter, SiKotlin, SiSharp, SiDotnet, SiNginx, SiKubernetes, SiRubyonrails } from 'react-icons/si';

const technologies = [
    // Frontend - framework buat bikin UI
    { name: 'React', icon: FaReact, color: '#61DAFB' },
    { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
    { name: 'Vue.js', icon: FaVuejs, color: '#4FC08D' },
    { name: 'Angular', icon: FaAngular, color: '#DD0031' },
    { name: 'Flutter', icon: SiFlutter, color: '#02569B' },

    // Bahasa pemrograman yang lu kuasain
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    { name: 'JavaScript', icon: FaJs, color: '#F7DF1E' },
    { name: 'PHP', icon: FaPhp, color: '#777BB4' },
    { name: 'Python', icon: FaPython, color: '#3776AB' },
    { name: 'Go', icon: SiGo, color: '#00ADD8' },
    { name: 'Java', icon: FaJava, color: '#ED8B00' },
    { name: 'Kotlin', icon: SiKotlin, color: '#7F52FF' },
    { name: 'C#', icon: SiSharp, color: '#512BD4' },

    // Backend Frameworks - buat server side
    { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
    { name: 'Express', icon: SiExpress, color: '#ffffff' },
    { name: 'Laravel', icon: SiLaravel, color: '#FF2D20' },
    { name: 'Django', icon: SiDjango, color: '#092E20' },
    { name: 'Spring Boot', icon: SiSpring, color: '#6DB33F' },
    { name: '.NET', icon: SiDotnet, color: '#512BD4' },
    { name: 'Rails', icon: SiRubyonrails, color: '#CC0000' },

    // Styling & Database - buat tampilan sama nyimpen data
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38B2AC' },
    { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'Redis', icon: SiRedis, color: '#DC382D' },
    { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
    { name: 'Prisma', icon: SiPrisma, color: '#2D3748' },
    { name: 'GraphQL', icon: SiGraphql, color: '#E10098' },

    // DevOps & Tools - buat deploy sama workflow
    { name: 'Docker', icon: FaDocker, color: '#2496ED' },
    { name: 'Kubernetes', icon: SiKubernetes, color: '#326CE5' },
    { name: 'AWS', icon: FaAws, color: '#FF9900' },
    { name: 'Nginx', icon: SiNginx, color: '#009639' },
    { name: 'Linux', icon: FaLinux, color: '#FCC624' },
    { name: 'Vercel', icon: SiVercel, color: '#ffffff' },
    { name: 'Git', icon: FaGitAlt, color: '#F05032' },
    { name: 'Figma', icon: FaFigma, color: '#F24E1E' },
];

export default function TechStack() {
    // Duplikat array biar scrollnya mulus tanpa putus
    const duplicatedTech = [...technologies, ...technologies];

    return (
        <section id="tech" className="py-12 md:py-20 overflow-hidden">
            <div className="max-w-6xl mx-auto text-center px-4 md:px-6 mb-8 md:mb-12">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-2xl md:text-3xl lg:text-4xl font-bold"
                >
                    Tech Stack
                </motion.h2>
            </div>

            {/* Marquee yang jalan terus tanpa henti */}
            <div className="relative">
                {/* Gradient biar keliatan fade di pinggir dan dibikin lebih kecil di mobile */}
                <div className="absolute left-0 top-0 bottom-0 w-8 md:w-24 lg:w-32 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-8 md:w-24 lg:w-32 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

                {/* Container yang gerak terus */}
                <motion.div
                    className="flex gap-3 md:gap-6 lg:gap-8"
                    animate={{
                        x: [0, -50 * technologies.length * 2],
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 25,
                            ease: "linear",
                        },
                    }}
                >
                    {duplicatedTech.map((tech, index) => (
                        <div
                            key={`${tech.name}-${index}`}
                            className="flex-shrink-0 glass-card px-3 py-2 md:px-5 md:py-3 lg:px-6 lg:py-4 rounded-lg md:rounded-xl flex items-center gap-2 md:gap-3 hover:border-purple-500/50 transition-all cursor-pointer group hover:scale-105"
                        >
                            <tech.icon
                                className="text-xl md:text-2xl lg:text-3xl transition-colors duration-300"
                                style={{ color: tech.color }}
                            />
                            <span className="font-medium text-xs md:text-sm lg:text-base text-gray-300 group-hover:text-white whitespace-nowrap">
                                {tech.name}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
