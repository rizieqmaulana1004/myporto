import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import RandomLinesBackground from '@/components/RandomLinesBackground';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Rizieq | Fullstack Developer',
  description: 'Portfolio of a passionate Fullstack Developer and UI/UX enthusiast.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${inter.className} notranslate`} translate="no">
        <RandomLinesBackground />
        <Navbar />
        {children}
        <footer className="py-8 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Porto. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
