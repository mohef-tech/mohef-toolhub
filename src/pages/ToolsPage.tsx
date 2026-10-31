import { addRecentTool } from '@/lib/recent-tools'
import { ALL_TOOLS } from '@/lib/tools-registry'
import { TOOL_CATEGORIES } from '@/lib/tools-registry'
import { cn } from '@/lib/utils'
import { Link, useSearchParams } from 'react-router-dom'

export function ToolsPage() {
  const [params] = useSearchParams()
  const q = params.get('q') ?? ''
  const cat = params.get('cat') ?? ''

  const filtered = ALL_TOOLS.filter(t => {
    const matchQ = q
      ? t.name.toLowerCase().includes(q.toLowerCase()) ||
        t.keywords.some(k => k.includes(q.toLowerCase()))
      : true
    const matchCat = cat ? t.category === cat : true
    return matchQ && matchCat
  })

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900">
        {q ? `Hasil pencarian: "${q}"` : 'Semua Tools'}
      </h1>

      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          to="/tools"
          className={cn(
            'rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
            !cat ? 'border-blue-600 bg-blue-600 text-white' : 'border-gray-300 text-gray-600 hover:border-blue-400',
          )}
        >
          Semua
        </Link>
        {Object.entries(TOOL_CATEGORIES).map(([key, val]) => (
          <Link
            key={key}
            to={`/tools?cat=${key}`}
            className={cn(
              'rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
              cat === key
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-gray-300 text-gray-600 hover:border-blue-400',
            )}
          >
            {val.label}
          </Link>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-16 text-center text-gray-500">
          <p className="text-lg font-medium">Tidak ada tools yang ditemukan.</p>
          <p className="mt-1 text-sm">Coba kata kunci yang berbeda.</p>
        </div>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Daftar tools">
          {filtered.map(tool => (
            <li key={tool.id}>
              <Link
                to={tool.path}
                onClick={() => addRecentTool(tool.id)}
                className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 transition-colors hover:border-blue-300 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <div className="rounded-lg bg-blue-50 p-2.5 shrink-0">
                  <tool.icon className="h-5 w-5 text-blue-600" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{tool.name}</p>
                  <p className="mt-0.5 text-sm text-gray-500">{tool.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

