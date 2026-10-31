import { Lock, Server, Wifi, Zap } from 'lucide-react'

const principles = [
  { icon: Lock, title: 'Privacy-first', desc: 'File tidak pernah dikirim ke server. Semua pemrosesan terjadi di browser Anda.' },
  { icon: Server, title: 'Tanpa Backend', desc: 'Tidak ada database, tidak ada cloud processing. Murni client-side.' },
  { icon: Zap, title: 'Cepat & Ringan', desc: 'Library hanya dimuat saat dibutuhkan. Tidak ada beban yang tidak perlu.' },
  { icon: Wifi, title: 'Offline-ready', desc: 'Setelah kunjungan pertama, tools utama dapat digunakan tanpa koneksi internet.' },
]

export function AboutPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900">Tentang Mohef ToolHub</h1>
      <p className="mt-3 text-gray-600">
        Mohef ToolHub adalah platform kumpulan tools online gratis. Tidak perlu registrasi, tidak perlu install aplikasi.
        Buka browser, gunakan tools, selesai.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-gray-900">Prinsip Kami</h2>
      <ul className="mt-4 space-y-4" aria-label="Prinsip Mohef ToolHub">
        {principles.map(p => (
          <li key={p.title} className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-4">
            <div className="rounded-lg bg-blue-50 p-2 shrink-0">
              <p.icon className="h-5 w-5 text-blue-600" aria-hidden="true" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">{p.title}</p>
              <p className="mt-0.5 text-sm text-gray-600">{p.desc}</p>
            </div>
          </li>
        ))}
      </ul>

      <h2 className="mt-8 text-lg font-semibold text-gray-900">Kebijakan Privasi</h2>
      <p className="mt-3 text-sm text-gray-600">
        Mohef ToolHub tidak mengumpulkan, menyimpan, atau mengirimkan file Anda ke manapun.
        Semua pemrosesan terjadi sepenuhnya di browser. Tidak ada analytics yang membaca konten file Anda.
        Data preferensi (tema, tools terakhir digunakan) hanya disimpan di perangkat Anda melalui localStorage.
      </p>
    </main>
  )
}

