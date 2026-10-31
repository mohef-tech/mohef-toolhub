import { POPULAR_TOOLS } from '@/lib/tools-registry'
import { ArrowRight, FileQuestion, Home, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 sm:py-24 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 sm:h-20 sm:w-20">
        <FileQuestion className="h-8 w-8 sm:h-10 sm:w-10" aria-hidden="true" />
      </div>

      <span className="mt-6 text-sm font-bold tracking-wider text-blue-600 uppercase">
        Error 404
      </span>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-3 max-w-md text-sm text-gray-600 sm:text-base">
        Maaf, tautan yang Anda tuju mungkin salah ketik, telah dihapus, atau dipindahkan ke alamat lain.
      </p>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </Link>
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-xs transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <Wrench className="h-4 w-4" aria-hidden="true" />
          <span>Direktori Tools</span>
        </Link>
      </div>

      {/* Rekomendasi Tools Populer */}
      <div className="mt-14 w-full max-w-xl border-t border-gray-200 pt-8 text-left">
        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400">
          Atau cari salah satu tool populer ini:
        </h2>
        <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2" aria-label="Rekomendasi tool populer">
          {POPULAR_TOOLS.slice(0, 4).map(tool => (
            <li key={tool.id}>
              <Link
                to={tool.path}
                className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-700 hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div className="flex items-center gap-2">
                  <tool.icon className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                  <span>{tool.name}</span>
                </div>
                <ArrowRight className="h-3 w-3 text-gray-400" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
