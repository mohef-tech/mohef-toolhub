import {
  AlertTriangle,
  ArrowRight,
  Cpu,
  EyeOff,
  Feather,
  HardDrive,
  KeyRound,
  Layers,
  Lock,
  ShieldCheck,
  UserX,
  Wifi,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const principles = [
  {
    icon: Lock,
    title: 'Privacy-First',
    desc: 'File dan dokumen Anda tidak pernah diunggah ke server mana pun. Privasi terlindungi 100%.',
  },
  {
    icon: Cpu,
    title: 'Client-Side Processing',
    desc: 'Semua komputasi dan pemrosesan file berjalan langsung di mesin browser Anda.',
  },
  {
    icon: Wifi,
    title: 'Offline-Ready',
    desc: 'Setelah halaman dan aset pertama kali dimuat, tools utama dapat digunakan bahkan saat tanpa internet.',
  },
  {
    icon: UserX,
    title: 'Tanpa Akun & Login',
    desc: 'Langsung pakai tanpa registrasi, tanpa password, dan tanpa pengumpulan data pribadi.',
  },
  {
    icon: Feather,
    title: 'Ringan & Efisien',
    desc: 'Library hanya dimuat ketika tool bersangkutan dibuka, menjaga konsumsi memori tetap hemat.',
  },
  {
    icon: Layers,
    title: 'Arsitektur Modular',
    desc: 'Setiap kategori tool beroperasi mandiri dan terisolasi sehingga stabil serta mudah dikembangkan.',
  },
]

const limitations = [
  {
    title: 'Kompresi PDF',
    desc: 'Hasil kompresi bergantung pada struktur PDF. File yang didominasi teks vektor tidak akan berkurang banyak dibanding file dengan gambar beresolusi tinggi.',
  },
  {
    title: 'Kompresi Gambar',
    desc: 'Pengurangan ukuran file foto atau gambar dilakukan melalui penyesuaian kualitas visual menggunakan Canvas API.',
  },
  {
    title: 'Konversi Format Gambar',
    desc: 'Konversi format (seperti JPG ke PNG) mempertahankan kualitas yang ada, namun tidak memulihkan detail visual yang sudah hilang dari kompresi awal.',
  },
  {
    title: 'Kapasitas File Besar',
    desc: 'Karena seluruh pemrosesan menggunakan memori browser, batas ukuran file bergantung pada spesifikasi RAM perangkat Anda.',
  },
]

export function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:py-16">
      {/* Overview */}
      <div className="border-b border-gray-200 pb-10 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          <span>Platform Utilitas Berbasis Web</span>
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Tentang Mohef ToolHub
        </h1>
        <p className="mt-4 text-base text-gray-600 sm:text-lg leading-relaxed max-w-3xl">
          Mohef ToolHub adalah platform kumpulan tools online gratis yang dirancang untuk membantu kebutuhan digital harian Anda: mulai dari manipulasi dokumen PDF, konversi dan kompresi gambar, pembuatan QR Code, password generator berstandar kriptografi, hingga analisis teks.
        </p>
      </div>

      {/* Prinsip Utama */}
      <section className="py-10 border-b border-gray-200" aria-labelledby="principles-heading">
        <h2 id="principles-heading" className="text-xl font-bold text-gray-900 sm:text-2xl">
          Prinsip Inti Produk
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Prinsip dasar yang menjadi pedoman dalam pengembangan seluruh fitur di Mohef ToolHub.
        </p>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Daftar prinsip inti produk">
          {principles.map(item => (
            <li
              key={item.title}
              className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 transition-shadow hover:shadow-xs"
            >
              <div>
                <div className="inline-flex rounded-lg bg-blue-50 p-2.5 text-blue-600">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-base font-bold text-gray-900">{item.title}</h3>
                <p className="mt-1 text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Kebijakan Privasi Detail */}
      <section className="py-10 border-b border-gray-200" aria-labelledby="privacy-heading">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-green-50 p-2 text-green-700">
            <EyeOff className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h2 id="privacy-heading" className="text-xl font-bold text-gray-900 sm:text-2xl">
              Kebijakan Privasi & Keamanan
            </h2>
            <p className="text-xs text-gray-500">Transparansi penuh atas data dan privasi Anda</p>
          </div>
        </div>

        <div className="mt-6 space-y-4 text-sm text-gray-600 leading-relaxed">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <HardDrive className="h-4 w-4 text-blue-600" aria-hidden="true" />
              Tidak Ada Penyimpanan Server
            </h3>
            <p className="mt-1.5 text-xs text-gray-600">
              Mohef ToolHub beroperasi tanpa backend server untuk file processing. Berkas Anda (baik PDF maupun gambar) hanya berada di memori sementara browser selama tab dibuka, dan langsung dilepaskan setelah selesai diunduh.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-blue-600" aria-hidden="true" />
              Keamanan Acak Kriptografis
            </h3>
            <p className="mt-1.5 text-xs text-gray-600">
              Tool Password Generator memanfaatkan Web Crypto API bawaan browser (crypto.getRandomValues), bukan fungsi Math.random biasa, sehingga menghasilkan deret karakter yang kuat dan aman dari prediksi.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-blue-600" aria-hidden="true" />
              Penyimpanan Lokal Terbatas
            </h3>
            <p className="mt-1.5 text-xs text-gray-600">
              Kami hanya menggunakan penyimpanan lokal browser (localStorage) untuk menyimpan preferensi tampilan dan daftar riwayat tools terakhir digunakan. Data ini tidak pernah dikirimkan ke pihak mana pun dan dapat Anda hapus kapan saja.
            </p>
          </div>
        </div>
      </section>

      {/* Batasan Teknis */}
      <section className="py-10 border-b border-gray-200" aria-labelledby="limitations-heading">
        <div className="flex items-center gap-2 text-amber-700">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          <h2 id="limitations-heading" className="text-xl font-bold text-gray-900">
            Batasan Teknis
          </h2>
        </div>
        <p className="mt-2 text-sm text-gray-600">
          Agar pengguna mendapatkan ekspektasi yang jelas, berikut adalah beberapa batasan teknis dari pemrosesan murni sisi klien:
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {limitations.map(lim => (
            <div key={lim.title} className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
              <h3 className="text-xs font-bold text-amber-900">{lim.title}</h3>
              <p className="mt-1 text-xs text-amber-800 leading-relaxed">{lim.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Bottom */}
      <div className="pt-10 text-center">
        <p className="text-sm text-gray-600">Siap untuk mencoba berbagai tools kami?</p>
        <Link
          to="/tools"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          <span>Buka Direktori Tools</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </main>
  )
}
