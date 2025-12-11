# 🌐 Portfolio Website - Rizieq

Website portofolio personal yang dibangun dengan teknologi modern untuk menampilkan profil, keahlian, dan proyek-proyek yang telah dikerjakan.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Fitur Utama

- **🎨 Desain Modern** - UI/UX minimalis dengan efek glassmorphism dan animasi halus
- **📱 Responsif** - Tampilan optimal di semua ukuran layar (mobile, tablet, desktop)
- **⚡ Performa Tinggi** - Dibangun dengan Next.js 14 untuk loading cepat dan SEO optimal
- **🎭 Animasi Interaktif** - Efek typing, parallax background, dan micro-interactions
- **📄 Halaman CV** - CV digital lengkap dengan opsi cetak/download PDF
- **🌊 Tech Stack Marquee** - Infinite scrolling showcase untuk teknologi yang dikuasai

---

## 🛠️ Teknologi yang Digunakan

| Kategori | Teknologi |
|----------|-----------|
| **Framework** | Next.js 14 (App Router) |
| **Bahasa** | TypeScript |
| **Styling** | Tailwind CSS |
| **Animasi** | Framer Motion |
| **Ikon** | React Icons |
| **Deployment** | Vercel |

---

## 📦 Instalasi & Penggunaan

### Prasyarat
- Node.js 18+ 
- npm atau yarn

### Langkah Instalasi

```bash
# 1. Clone repository
git clone https://github.com/username/portfolio.git

# 2. Masuk ke direktori proyek
cd portfolio

# 3. Install dependencies
npm install

# 4. Jalankan development server
npm run dev

# 5. Buka browser
# http://localhost:3000
```

### Build untuk Production

```bash
# Build aplikasi
npm run build

# Jalankan production server
npm start
```

---

## 📁 Struktur Proyek

```
├── 📂 app/
│   ├── 📂 cv/
│   │   └── page.tsx        # Halaman CV
│   ├── favicon.ico
│   ├── globals.css         # Style global
│   ├── layout.tsx          # Layout utama
│   └── page.tsx            # Halaman beranda
│
├── 📂 components/
│   ├── About.tsx           # Komponen tentang saya
│   ├── Contact.tsx         # Komponen kontak
│   ├── Hero.tsx            # Komponen hero section
│   ├── Navbar.tsx          # Komponen navigasi
│   ├── Projects.tsx        # Komponen proyek
│   ├── RandomLinesBackground.tsx  # Background animasi
│   └── TechStack.tsx       # Komponen tech stack marquee
│
├── 📂 public/              # Asset statis
├── next.config.ts          # Konfigurasi Next.js
├── tailwind.config.ts      # Konfigurasi Tailwind
├── tsconfig.json           # Konfigurasi TypeScript
└── package.json
```

---

## 🎨 Kustomisasi

### Mengubah Data Personal

1. **Hero Section** - Edit `components/Hero.tsx` untuk mengubah nama dan role
2. **About** - Edit `components/About.tsx` untuk mengubah bio dan statistik
3. **Projects** - Edit `components/Projects.tsx` untuk menambah/mengubah proyek
4. **Contact** - Edit `components/Contact.tsx` untuk mengubah informasi kontak
5. **CV** - Edit `app/cv/page.tsx` untuk mengubah pengalaman, pendidikan, dan skills

### Mengubah Warna Tema

Edit file `app/globals.css` atau `tailwind.config.ts` untuk menyesuaikan skema warna.

---

## 🚀 Deployment

### Deploy ke Vercel (Rekomendasi)

1. Push kode ke GitHub
2. Hubungkan repository ke [Vercel](https://vercel.com)
3. Deploy otomatis setiap push ke branch main

### Deploy Manual

```bash
npm run build
npm start
```

---

## 📝 Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE).

---

## 👤 Kontak

**Rizieq** - Web Developer

- 🌐 Website: [portfolio-url.com](#)
- 💼 LinkedIn: [linkedin.com/in/username](#)
- 🐙 GitHub: [github.com/username](#)
- 📧 Email: hello@example.com

---

<p align="center">
  Dibuat dengan ❤️ menggunakan Next.js
</p>
