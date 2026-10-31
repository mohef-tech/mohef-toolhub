# Mohef ToolHub — Progress Checklist

Berdasarkan PRD Mohef ToolHub V1.

---

## FASE 0: Project Bootstrap & Foundation
- [x] 0.1 Inisialisasi Vite + React + TypeScript
- [x] 0.2 Instalasi dependensi inti (Tailwind CSS v4, Lucide React, React Router v7, clsx, tailwind-merge, cva)
- [x] 0.3 Instalasi library processing (`pdf-lib`, `pdfjs-dist`, `qrcode`)
- [x] 0.4 Konfigurasi Tailwind CSS, path alias `@/*`, dan CSS base theme
- [x] 0.5 Setup struktur modular (`src/app`, `src/components`, `src/features`, `src/lib`, `src/pages`, `src/types`)
- [x] 0.6 Setup Router dengan lazy loading dan stubs untuk seluruh rute
- [x] 0.7 Layout shell (`Navbar`, `Footer`, `RootLayout`) dengan navigasi responsive
- [x] 0.8 Tools registry (`src/lib/tools-registry.ts`)
- [x] 0.9 Reusable shared components (`FileUpload`, `DownloadButton`, `ProcessingStatus`, `ResetButton`, `ToolWorkspace`)
- [x] 0.10 Verifikasi build TypeScript & Vite (0 error)

---

## FASE 1: Halaman Utama & Navigasi (P0)
- [x] 1.1 Home / Dashboard (Hero section, search tools, kategori tools, daftar tools populer, recently used)
- [ ] 1.2 Integrasi Recently Used Tools di Home Page (Penyempurnaan & testing flow)
- [ ] 1.3 Penyempurnaan Tools Directory Page (`/tools`)
- [ ] 1.4 Verifikasi navigasi & halaman About / Privacy (`/about`)
- [ ] 1.5 Verifikasi 404 Not Found Page (`/*`)

---

## FASE 2: PDF Tools (P0)
- [ ] 2.1 Merge PDF (multi-file upload, reorder, penggabungan client-side via `pdf-lib`, download)
- [ ] 2.2 Split PDF (upload, preview halaman, seleksi range/halaman, split via `pdf-lib`, download)
- [ ] 2.3 Compress PDF (kompresi konten nyata via PDF.js rendering & canvas image downscale, bukan sekadar resave)

---

## FASE 3: Image Tools (P0)
- [ ] 3.1 JPG to PNG (konversi via HTML Canvas API, download PNG)
- [ ] 3.2 PNG to JPG (konversi via HTML Canvas API + background fill, quality control, download JPG)
- [ ] 3.3 Image Compressor (slider kompresi kualitas, preview perbandingan ukuran, download)

---

## FASE 4: Generator Tools (P0)
- [ ] 4.1 QR Code Generator (input URL/teks, preview realtime, download PNG via `qrcode`)
- [ ] 4.2 Password Generator (Web Crypto API, toggle huruf besar/kecil/angka/simbol, length slider, copy to clipboard)

---

## FASE 5: Utility Tools (P0)
- [ ] 5.1 Word Counter (hitung kata, karakter dengan/tanpa spasi, kalimat, paragraf realtime)
- [ ] 5.2 Text Case Converter (uppercase, lowercase, title case, sentence case, copy to clipboard)

---

## FASE 6: PWA & Optimasi (P1)
- [ ] 6.1 Setup Vite PWA Plugin, Service Worker, web app manifest, icon PWA
- [ ] 6.2 Offline caching aset & library processing
- [ ] 6.3 Audit UX & performa Web Worker untuk background processing

---

## FASE 7: Dokumentasi & Definition of Done
- [ ] 7.1 README.md lengkap (overview, fitur, tech stack, cara instalasi/dev, privacy principles)
- [ ] 7.2 Dokumen pendukung repo (`CHANGELOG.md`, `CONTRIBUTING.md`)
- [ ] 7.3 Verifikasi seluruh kriteria Definition of Done (PRD §13)

