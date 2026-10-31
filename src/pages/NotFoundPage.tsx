import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-20">
      <h1 className="text-6xl font-bold text-gray-200">404</h1>
      <p className="mt-4 text-lg font-medium text-gray-900">Halaman tidak ditemukan</p>
      <p className="mt-1 text-gray-500">Halaman yang Anda cari tidak ada atau telah dipindahkan.</p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        Kembali ke Beranda
      </Link>
    </main>
  )
}

