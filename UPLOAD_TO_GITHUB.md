# Panduan Upload ke GitHub

Repository sudah siap untuk di-upload ke GitHub! Berikut langkah-langkahnya:

## Yang Sudah Dilakukan ✅

1. ✅ Folder dan file tidak penting sudah dihapus:
   - `deploy/` (duplikat build files)
   - `htaccess.txt` (tidak relevan untuk Next.js)
   - `.next/` (build artifacts)
   - `out/` (output folder)

2. ✅ `.gitignore` sudah diperbarui untuk mengabaikan:
   - node_modules
   - .next
   - out
   - build
   - .env files
   - IDE files (.vscode, .idea)
   - OS files (.DS_Store, Thumbs.db)
   - dan lainnya

3. ✅ Git repository sudah diinisialisasi
4. ✅ Initial commit sudah dibuat

## Langkah Upload ke GitHub

### 1. Buat Repository Baru di GitHub

1. Buka [GitHub](https://github.com) dan login
2. Klik tombol **"+"** di pojok kanan atas, pilih **"New repository"**
3. Isi detail repository:
   - **Repository name**: `portfolio` (atau nama lain sesuai keinginan)
   - **Description**: "Personal portfolio website built with Next.js"
   - **Visibility**: Pilih **Public** atau **Private**
   - ⚠️ **JANGAN** centang "Initialize this repository with a README" (karena kita sudah punya)
4. Klik **"Create repository"**

### 2. Upload ke GitHub

Setelah repository dibuat, jalankan perintah berikut di terminal (di folder Porto):

```powershell
# Tambahkan remote repository (ganti USERNAME dan REPO_NAME sesuai dengan yang kamu buat)
git remote add origin https://github.com/USERNAME/REPO_NAME.git

# Atau jika mau pakai SSH:
# git remote add origin git@github.com:USERNAME/REPO_NAME.git

# Push ke GitHub
git branch -M main
git push -u origin main
```

**Contoh:**
Jika username GitHub kamu `RizzNara` dan nama repository `portfolio`, maka:

```powershell
git remote add origin https://github.com/RizzNara/portfolio.git
git branch -M main
git push -u origin main
```

### 3. Verifikasi

Setelah push berhasil:
1. Refresh halaman repository di GitHub
2. Pastikan semua file sudah terupload
3. Check apakah README.md ditampilkan dengan benar

## Struktur Repository

```
Porto/
├── .git/                      # Git repository
├── .gitignore                 # File yang diabaikan Git
├── README.md                  # Dokumentasi proyek
├── app/                       # Next.js app directory
│   ├── cv/                    # CV page
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Homepage
├── components/                # React components
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   ├── Projects.tsx
│   ├── RandomLinesBackground.tsx
│   └── TechStack.tsx
├── public/                    # Static assets
│   ├── certificates/          # Certificate images
│   ├── project/               # Project screenshots
│   ├── favicon.png
│   └── foto.png
├── eslint.config.mjs          # ESLint config
├── next.config.ts             # Next.js config
├── package.json               # Dependencies
├── postcss.config.mjs         # PostCSS config
└── tsconfig.json              # TypeScript config
```

## Tips Tambahan

### Update Git Config (Opsional)

Jika mau set git config global untuk semua project:

```powershell
git config --global user.name "Nama Kamu"
git config --global user.email "email@example.com"
```

### Untuk Update Selanjutnya

Setiap kali ada perubahan:

```powershell
# Check status
git status

# Add semua perubahan
git add .

# Commit dengan pesan
git commit -m "Deskripsi perubahan"

# Push ke GitHub
git push
```

## Deployment (Opsional)

Setelah di GitHub, kamu bisa deploy ke:

1. **Vercel** (Recommended untuk Next.js)
   - Kunjungi [vercel.com](https://vercel.com)
   - Import repository dari GitHub
   - Otomatis di-deploy!

2. **Netlify**
   - Kunjungi [netlify.com](https://netlify.com)
   - Import dari GitHub
   - Build command: `npm run build`
   - Publish directory: `out`

3. **GitHub Pages** (untuk static export)
   - Update `next.config.ts`: tambahkan `output: 'export'`
   - Build: `npm run build`
   - Deploy folder `out` ke GitHub Pages

---

**Note:** File ini (`UPLOAD_TO_GITHUB.md`) bisa dihapus setelah berhasil upload ke GitHub, atau biarkan saja sebagai dokumentasi.
