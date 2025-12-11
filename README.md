# 🌐 Portfolio Website - Rizieq

Website portofolio personal yang dibangun dengan teknologi modern untuk menampilkan profil, keahlian, dan proyek-proyek yang telah dikerjakan.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Fitur Utama

- **🎨 Desain Modern** - UI/UX minimalis dengan efek glassmorphism dan animasi halus
- **📱 Responsif** - Tampilan optimal di semua ukuran layar (mobile, tablet, desktop)
- **⚡ Performa Tinggi** - Dibangun dengan Next.js 15 untuk loading cepat dan SEO optimal
- **🎭 Animasi Interaktif** - Efek typing, animated background lines, dan micro-interactions
- **📄 Halaman CV** - CV digital lengkap dengan opsi cetak/download PDF
- **🌊 Tech Stack Marquee** - Infinite scrolling showcase untuk teknologi yang dikuasai
- **🌌 Animated Background** - Random lines background dengan efek interaktif

---

## 🛠️ Teknologi yang Digunakan

| Kategori | Teknologi |
|----------|-----------|
| **Framework** | Next.js 15 (App Router) |
| **Bahasa** | TypeScript |
| **Styling** | Tailwind CSS |
| **Animasi** | Framer Motion |
| **Ikon** | React Icons |
| **Deployment** | Vercel / Netlify |

---

## 📦 Instalasi & Penggunaan

### Prasyarat
- Node.js 18+ 
- npm atau yarn atau pnpm

### Langkah Instalasi

```bash
# 1. Clone repository
git clone https://github.com/yourusername/portfolio.git

# 2. Masuk ke direktori proyek
cd portfolio

# 3. Install dependencies
npm install
# atau
yarn install
# atau
pnpm install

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
portfolio/
├── 📂 app/
│   ├── 📂 cv/
│   │   └── page.tsx            # Halaman CV
│   ├── favicon.ico
│   ├── favicon.png
│   ├── globals.css             # Style global
│   ├── layout.tsx              # Layout utama
│   └── page.tsx                # Halaman beranda
│
├── 📂 components/
│   ├── About.tsx               # Komponen about section
│   ├── Contact.tsx             # Komponen contact section
│   ├── Hero.tsx                # Komponen hero section
│   ├── Navbar.tsx              # Komponen navigation bar
│   ├── Projects.tsx            # Komponen projects showcase
│   ├── RandomLinesBackground.tsx  # Animated background
│   └── TechStack.tsx           # Tech stack marquee
│
├── 📂 public/
│   ├── favicon.png
│   └── 📂 project/             # Screenshot project
│       ├── agen.png
│       ├── company.png
│       └── toko.png
│
├── .gitignore
├── eslint.config.mjs           # ESLint config
├── next.config.ts              # Next.js config
├── package.json
├── postcss.config.mjs          # PostCSS config
├── tailwind.config.ts          # Tailwind config (jika ada)
├── tsconfig.json               # TypeScript config
└── README.md
```

---

## 🎨 Kustomisasi

### Mengubah Data Personal

1. **Hero Section** - Edit `components/Hero.tsx`:
   - Ubah nama di line 50
   - Ubah roles array di line 8

2. **About Section** - Edit `components/About.tsx`:
   - Tambahkan foto profil ke `/public/foto.png`
   - Ubah deskripsi personal
   - Ubah statistik (years coding, projects built)

3. **Projects** - Edit `components/Projects.tsx`:
   - Tambahkan screenshot project ke `/public/project/`
   - Ubah data projects array
   - Sesuaikan link GitHub dan live demo

4. **Contact** - Edit `components/Contact.tsx`:
   - Ubah link GitHub (line 38)
   - Ubah link LinkedIn (line 41)
   - Ubah email (line 44)

5. **CV Page** - Edit `app/cv/page.tsx`:
   - Ubah nama, email, dan link sosmed di header section
   - Edit experiences array (line 8-27)
   - Edit education array (line 29-36)
   - Edit skills object (line 38-44)
   - Tambahkan sertifikat jika ada

### Menambahkan Foto Profil

Untuk menambahkan foto profil:

1. Siapkan foto dengan format `.png` atau `.jpg`
2. Upload foto ke `/public/foto.png`
3. Foto akan otomatis tampil di:
   - About section (komponen About.tsx)
   - CV page header (app/cv/page.tsx)

### Menambahkan Sertifikat

1. Upload gambar sertifikat ke `/public/certificates/`
2. Edit `app/cv/page.tsx` dan uncomment bagian certificates
3. Tambahkan data sertifikat ke array

### Mengubah Warna Tema

Edit file `app/globals.css` untuk menyesuaikan:
- Primary color: `purple` (default)
- Secondary color: `pink` (default)
- Background: gradient dark theme

---

## 🚀 Deployment

### Deploy ke Vercel (Rekomendasi)

1. Push repository ke GitHub
2. Kunjungi [vercel.com](https://vercel.com) dan login
3. Klik **New Project**
4. Import repository dari GitHub
5. Deploy otomatis! ✨

Vercel akan otomatis detect Next.js dan konfigurasi deployment.

### Deploy ke Netlify

1. Build command: `npm run build`
2. Publish directory: `.next`
3. Deploy

### Deploy Manual

```bash
# Build
npm run build

# Start production server
npm start
```

---

## 🔧 Scripts yang Tersedia

```bash
npm run dev      # Jalankan development server
npm run build    # Build untuk production
npm start        # Start production server
npm run lint     # Jalankan ESLint
```

---

## 📝 Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE). Bebas untuk digunakan dan dimodifikasi.

---

## 👤 About Developer

**Rizieq** - Web Developer

- 🐙 GitHub: [github.com/rizieqmaulana1004](https://github.com/rizieqmaulana1004)
- 💼 LinkedIn: [linkedin.com/in/rizieq-maulana-976a89363](https://www.linkedin.com/in/rizieq-maulana-976a89363/)
- 📧 Email: mail@rinarahost.site

---

## 🙏 Acknowledgments

- Design inspiration dari berbagai portfolio modern
- Icons dari [React Icons](https://react-icons.github.io/react-icons/)
- Animasi menggunakan [Framer Motion](https://www.framer.com/motion/)

---

<p align="center">
  Dibuat dengan ❤️ menggunakan Next.js & TypeScript
</p>
