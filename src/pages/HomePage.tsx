import { useRecentTools } from '@/hooks/useRecentTools'
import {
  ALL_TOOLS,
  POPULAR_TOOLS,
  TOOL_CATEGORIES,
} from '@/lib/tools-registry'
import { cn } from '@/lib/utils'
import { ArrowRight, History, Lock, RotateCcw, Search, ShieldCheck, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export function HomePage() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const { recentTools, recordUsage, clearHistory } = useRecentTools()

  const searchResults = searchQuery.trim()
    ? ALL_TOOLS.filter(t =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.keywords.some(k => k.includes(searchQuery.toLowerCase())),
      ).slice(0, 6)
    : []

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/tools?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  return (
    <div className="flex flex-col gap-12 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-gray-200 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-medium text-blue-700">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>100% Client-Side: File tidak diunggah ke server</span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Semua tools harian Anda, dalam satu tempat.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg">
            Konversi gambar, olah PDF, hasilkan QR Code, buat password aman, dan kelola teks gratis langsung di browser Anda.
          </p>

          {/* Search Bar */}
          <div className="mx-auto mt-8 max-w-xl">
            <form onSubmit={handleSearchSubmit} role="search" className="relative">
              <label htmlFor="home-search" className="sr-only">
                Cari tools yang Anda butuhkan
              </label>
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-4 h-5 w-5 text-gray-400"
                  aria-hidden="true"
                />
                <input
                  id="home-search"
                  type="search"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Cari tool (contoh: Merge PDF, Kompres Gambar, QR)..."
                  className="w-full rounded-xl border border-gray-300 bg-white py-3.5 pl-12 pr-28 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm transition-all focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
                <button
                  type="submit"
                  className="absolute right-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1"
                >
                  Cari
                </button>
              </div>

              {/* Instant Search Dropdown */}
              {searchQuery.trim() && (
                <div className="absolute left-0 right-0 top-full z-20 mt-2 rounded-xl border border-gray-200 bg-white p-2 shadow-xl text-left">
                  {searchResults.length > 0 ? (
                    <ul role="listbox" aria-label="Hasil pencarian langsung">
                      {searchResults.map(tool => (
                        <li key={tool.id} role="option" aria-selected="false">
                          <Link
                            to={tool.path}
                            onClick={() => recordUsage(tool.id)}
                            className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 focus-visible:bg-blue-50 focus-visible:outline-none"
                          >
                            <div className="flex items-center gap-3">
                              <tool.icon className="h-4 w-4 text-blue-600 shrink-0" aria-hidden="true" />
                              <span className="font-medium text-gray-900">{tool.name}</span>
                              <span className="text-xs text-gray-500 hidden sm:inline">{tool.description}</span>
                            </div>
                            <ArrowRight className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="px-3 py-3 text-center text-xs text-gray-500">
                      Tidak ada tool yang cocok dengan "{searchQuery}".
                    </p>
                  )}
                </div>
              )}
            </form>
          </div>

          {/* Quick Categories Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-medium text-gray-500">Kategori:</span>
            {Object.entries(TOOL_CATEGORIES).map(([catKey, catVal]) => (
              <Link
                key={catKey}
                to={`/tools?cat=${catKey}`}
                className="inline-flex items-center rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {catVal.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Used Tools */}
      {recentTools.length > 0 && (
        <section className="mx-auto w-full max-w-6xl px-4" aria-labelledby="recent-tools-heading">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <div className="flex items-center gap-2">
              <History className="h-5 w-5 text-gray-500" aria-hidden="true" />
              <h2 id="recent-tools-heading" className="text-lg font-bold text-gray-900">
                Terakhir Digunakan
              </h2>
            </div>
            <button
              type="button"
              onClick={clearHistory}
              className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded px-1.5 py-0.5"
              title="Hapus riwayat alat terakhir digunakan"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Bersihkan riwayat</span>
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {recentTools.map(tool => (
              <Link
                key={tool.id}
                to={tool.path}
                onClick={() => recordUsage(tool.id)}
                className="group flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white p-4 text-center transition-all hover:border-blue-400 hover:shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <tool.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="mt-2 text-xs font-semibold text-gray-900 line-clamp-1">{tool.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Kategori Utama Grid */}
      <section className="mx-auto w-full max-w-6xl px-4" aria-labelledby="categories-heading">
        <div className="flex items-center justify-between border-b border-gray-200 pb-3">
          <h2 id="categories-heading" className="text-xl font-bold text-gray-900">
            Jelajahi Berdasarkan Kategori
          </h2>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 focus-visible:outline-none focus-visible:underline"
          >
            Lihat semua
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(TOOL_CATEGORIES).map(([catKey, catVal]) => {
            const count = ALL_TOOLS.filter(t => t.category === catKey).length
            return (
              <Link
                key={catKey}
                to={`/tools?cat=${catKey}`}
                className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-blue-500 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div>
                  <span className={cn('text-xs font-bold uppercase tracking-wider', catVal.color)}>
                    {catVal.label}
                  </span>
                  <p className="mt-2 text-sm text-gray-600">
                    {catKey === 'pdf' && 'Kompres, gabungkan, dan pisahkan file PDF secara instan.'}
                    {catKey === 'image' && 'Konversi JPG/PNG dan kompresi ukuran gambar dengan mudah.'}
                    {catKey === 'generator' && 'Buat QR Code dan hasilkan kata sandi acak yang aman.'}
                    {catKey === 'utility' && 'Hitung statistik kata dan ubah format penulisan teks.'}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs font-medium text-gray-500 group-hover:text-blue-600">
                  <span>{count} Tools tersedia</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Tools Populer */}
      <section className="mx-auto w-full max-w-6xl px-4" aria-labelledby="popular-tools-heading">
        <div className="flex items-center justify-between border-b border-gray-200 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-500" aria-hidden="true" />
            <h2 id="popular-tools-heading" className="text-xl font-bold text-gray-900">
              Tools Populer
            </h2>
          </div>
          <span className="text-xs text-gray-500">Paling sering digunakan</span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {POPULAR_TOOLS.map(tool => (
            <Link
              key={tool.id}
              to={tool.path}
              onClick={() => recordUsage(tool.id)}
              className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-blue-400 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="rounded-lg bg-blue-50 p-3 shrink-0 text-blue-600">
                <tool.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-gray-900 truncate">{tool.name}</h3>
                  <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-semibold text-gray-600 uppercase">
                    {tool.category}
                  </span>
                </div>
                <p className="mt-1 text-xs text-gray-500 line-clamp-2">{tool.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Privacy Guarantee Banner */}
      <section className="mx-auto w-full max-w-6xl px-4" aria-label="Jaminan Privasi">
        <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-white p-2.5 shadow-xs text-blue-600">
                <Lock className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900">Privasi Anda Terjaga Sepenuhnya</h3>
                <p className="mt-1 text-xs sm:text-sm text-gray-600">
                  Dokumen dan gambar Anda tidak pernah diunggah ke server kami. Seluruh komputasi dilakukan secara lokal di perangkat Anda melalui WebAssembly, Web Crypto API, dan Canvas.
                </p>
              </div>
            </div>
            <Link
              to="/about"
              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-4 py-2 text-xs font-semibold text-gray-800 shadow-xs border border-gray-200 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Pelajari Lebih Lanjut
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
