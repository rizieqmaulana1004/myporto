'use client';

import { useEffect, useRef } from 'react';

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
}

export default function RandomLinesBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particles = useRef<Particle[]>([]);
    const mouse = useRef({ x: -1000, y: -1000 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        };

        const initParticles = () => {
            particles.current = []; // Reset dulu biar bersih
            const particleCount = Math.floor((canvas.width * canvas.height) / 10000); // Makin banyak makin rame

            for (let i = 0; i < particleCount; i++) {
                particles.current.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 1, // Kecepatan gerak
                    vy: (Math.random() - 0.5) * 1,
                    size: Math.random() * 2 + 1
                });
            }
        };

        const update = () => {
            if (!ctx || !canvas) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height); // Bersihin canvas dulu

            // Styling buat garis-garisnya
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)'; // Warna slate yang keliatan
            ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
            ctx.lineWidth = 1;

            const connectionDistance = 120;
            const radius = 150; // Seberapa jauh mouse atau sentuhan ngaruh ke partikel

            // Update posisi sama gambar partikelnya
            for (let i = 0; i < particles.current.length; i++) {
                let p = particles.current[i];

                // Gerakin partikelnya
                p.x += p.vx;
                p.y += p.vy;

                // Mantul kalo kena pinggir
                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

                // Interaksi sama mouse
                const dx = mouse.current.x - p.x;
                const dy = mouse.current.y - p.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < radius) {
                    const force = (radius - distance) / radius;
                    const angle = Math.atan2(dy, dx);
                    const push = force * 2; // Dorong pelan aja biar smooth

                    p.x -= Math.cos(angle) * push;
                    p.y -= Math.sin(angle) * push;
                }

                // Gambar titik-titik particles
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();

                // Hubungin sama particles yang deket
                for (let j = i + 1; j < particles.current.length; j++) {
                    let p2 = particles.current[j];
                    const dx2 = p.x - p2.x;
                    const dy2 = p.y - p2.y;
                    const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);

                    if (dist2 < connectionDistance) {
                        ctx.beginPath();
                        // Opacity berdasarkan jarak - makin jauh makin transparan
                        ctx.globalAlpha = 1 - (dist2 / connectionDistance);
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                        ctx.globalAlpha = 1; // Balikin alpha ke normal
                    }
                }
            }

            animationFrameId = requestAnimationFrame(update);
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouse.current = { x: e.clientX, y: e.clientY };
        };

        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('mousemove', handleMouseMove);

        resizeCanvas();
        update();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full -z-10 bg-slate-950 pointer-events-none"
        />
    );
}
