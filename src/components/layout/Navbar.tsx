import { addRecentTool } from '@/lib/recent-tools'
import { ALL_TOOLS } from '@/lib/tools-registry'
import { cn } from '@/lib/utils'
import { Menu, Search, Wrench, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const navigate = useNavigate()
  const searchRef = useRef<HTMLInputElement>(null)

  const suggestions = searchQuery.trim()
    ? ALL_TOOLS.filter(t =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.keywords.some(k => k.includes(searchQuery.toLowerCase())),
      ).slice(0, 5)
    : []

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/tools?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setShowSuggestions(false)
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 font-bold text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:rounded"
          aria-label="Mohef ToolHub - Halaman Utama"
        >
          <Wrench className="h-5 w-5 text-blue-600" aria-hidden="true" />
          <span>Mohef ToolHub</span>
        </Link>

        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <form onSubmit={handleSearchSubmit} role="search">
            <label htmlFor="nav-search" className="sr-only">
              Cari tools
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                aria-hidden="true"
              />
              <input
                ref={searchRef}
                id="nav-search"
                type="search"
                value={searchQuery}
                onChange={e => {
                  setSearchQuery(e.target.value)
                  setShowSuggestions(true)
                }}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Cari tools..."
                className="w-full rounded-lg border border-gray-200 bg-gray-50 py-1.5 pl-9 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </form>

          {showSuggestions && suggestions.length > 0 && (
            <ul
              role="listbox"
              aria-label="Saran pencarian"
              className="absolute top-full mt-1 w-full rounded-lg border border-gray-200 bg-white py-1 shadow-lg"
            >
              {suggestions.map(tool => (
                <li key={tool.id} role="option" aria-selected="false">
                  <Link
                    to={tool.path}
                    className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 focus:bg-gray-50 focus:outline-none"
                    onClick={() => {
                      addRecentTool(tool.id)
                      setSearchQuery('')
                      setShowSuggestions(false)
                    }}
                  >
                    <tool.icon className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav className="ml-auto hidden items-center gap-1 sm:flex" aria-label="Navigasi utama">
          <Link
            to="/tools"
            className="rounded-md px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Semua Tools
          </Link>
          <Link
            to="/about"
            className="rounded-md px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Tentang
          </Link>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(o => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          className="ml-auto rounded-md p-2 text-gray-600 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          'border-t border-gray-100 bg-white sm:hidden',
          menuOpen ? 'block' : 'hidden',
        )}
      >
        <nav aria-label="Menu mobile" className="flex flex-col px-4 py-3 gap-1">
          <Link
            to="/tools"
            onClick={() => setMenuOpen(false)}
            className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Semua Tools
          </Link>
          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
            className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Tentang
          </Link>
        </nav>
      </div>
    </header>
  )
}

