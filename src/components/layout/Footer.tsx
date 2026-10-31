import { Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2">
            <Wrench className="h-4 w-4 text-blue-600" aria-hidden="true" />
            <span className="text-sm font-semibold text-gray-900">Mohef ToolHub</span>
          </div>

          <p className="text-center text-xs text-gray-500">
            Semua pemrosesan dilakukan di browser Anda. File tidak dikirim ke server.
          </p>

          <nav aria-label="Footer" className="flex items-center gap-4">
            <Link
              to="/tools"
              className="text-xs text-gray-500 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500 focus-visible:rounded"
            >
              Tools
            </Link>
            <Link
              to="/about"
              className="text-xs text-gray-500 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500 focus-visible:rounded"
            >
              Tentang
            </Link>
          </nav>
        </div>

        <p className="mt-4 text-center text-xs text-gray-400">
          &copy; {year} Mohef ToolHub. Gratis, tanpa registrasi.
        </p>
      </div>
    </footer>
  )
}

