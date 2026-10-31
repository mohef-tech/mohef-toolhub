import { addRecentTool } from '@/lib/recent-tools'
import { ALL_TOOLS, TOOL_CATEGORIES } from '@/lib/tools-registry'
import { cn } from '@/lib/utils'
import { ArrowRight, Filter, Search, Wrench, X } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'

export function ToolsPage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const cat = params.get('cat') ?? ''

  function updateSearch(newQ: string) {
    const next = new URLSearchParams(params)
    if (newQ.trim()) {
      next.set('q', newQ)
    } else {
      next.delete('q')
    }
    setParams(next, { replace: true })
  }

  function updateCategory(newCat: string) {
    const next = new URLSearchParams(params)
    if (newCat) {
      next.set('cat', newCat)
    } else {
      next.delete('cat')
    }
    setParams(next, { replace: true })
  }

  function resetFilters() {
    setParams({}, { replace: true })
  }

  const filtered = ALL_TOOLS.filter(t => {
    const matchQ = q
      ? t.name.toLowerCase().includes(q.toLowerCase()) ||
        t.description.toLowerCase().includes(q.toLowerCase()) ||
        t.keywords.some(k => k.includes(q.toLowerCase()))
      : true
    const matchCat = cat ? t.category === cat : true
    return matchQ && matchCat
  })

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      {/* Header Directory */}
      <div className="border-b border-gray-200 pb-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
              Direktori Tools
            </h1>
            <p className="mt-2 text-sm text-gray-600 sm:text-base max-w-2xl">
              Semua alat utilitas harian gratis tanpa instalasi dan tanpa registrasi. Seluruh pemrosesan berjalan langsung di browser Anda.
            </p>
          </div>

          {/* Search Input On Page */}
          <div className="w-full md:w-80">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={q}
                onChange={e => updateSearch(e.target.value)}
                placeholder="Cari alat di direktori..."
                aria-label="Cari alat di direktori"
                className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-10 pr-9 text-sm text-gray-900 placeholder:text-gray-400 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
              {q && (
                <button
                  type="button"
                  onClick={() => updateSearch('')}
                  aria-label="Hapus kata kunci pencarian"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filter Kategori Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter kategori alat">
          <button
            type="button"
            role="tab"
            aria-selected={!cat}
            onClick={() => updateCategory('')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1',
              !cat
                ? 'bg-blue-600 text-white shadow-xs'
                : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50',
            )}
          >
            <span>Semua</span>
            <span
              className={cn(
                'rounded-full px-1.5 py-0.2 text-[10px]',
                !cat ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-600',
              )}
            >
              {ALL_TOOLS.length}
            </span>
          </button>

          {Object.entries(TOOL_CATEGORIES).map(([key, val]) => {
            const count = ALL_TOOLS.filter(t => t.category === key).length
            const isSelected = cat === key

            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => updateCategory(isSelected ? '' : key)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1',
                  isSelected
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50',
                )}
              >
                <span>{val.label}</span>
                <span
                  className={cn(
                    'rounded-full px-1.5 py-0.2 text-[10px]',
                    isSelected ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-600',
                  )}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Counter bar & active filters summary */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
        <p>
          Menampilkan <strong className="font-semibold text-gray-900">{filtered.length}</strong> dari{' '}
          <strong className="font-semibold text-gray-900">{ALL_TOOLS.length}</strong> tools
          {q && (
            <span>
              {' '}untuk pencarian <span className="text-gray-900 font-medium">"{q}"</span>
            </span>
          )}
        </p>

        {(q || cat) && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-800 focus-visible:outline-none focus-visible:underline"
          >
            <Filter className="h-3 w-3" aria-hidden="true" />
            <span>Reset semua filter</span>
          </button>
        )}
      </div>

      {/* Grid of Tools */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
            <Wrench className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-bold text-gray-900">Tidak ada tools yang ditemukan</h2>
          <p className="mt-1 text-sm text-gray-500">
            Tidak ada alat yang cocok dengan kata kunci atau filter yang Anda pilih.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Lihat Semua Tools
          </button>
        </div>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Daftar alat">
          {filtered.map(tool => (
            <li key={tool.id}>
              <Link
                to={tool.path}
                onClick={() => addRecentTool(tool.id)}
                className="group flex h-full flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-blue-400 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                      <tool.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded bg-gray-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gray-600">
                      {tool.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500 leading-relaxed">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-1 text-xs font-semibold text-blue-600 pt-3 border-t border-gray-100">
                  <span>Buka tool</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
