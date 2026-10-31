import { addRecentTool } from '@/lib/recent-tools'
import { cn } from '@/lib/utils'
import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'

interface ToolWorkspaceProps {
  toolId?: string
  title: string
  description: string
  children: React.ReactNode
  className?: string
}

export function ToolWorkspace({
  toolId,
  title,
  description,
  children,
  className,
}: ToolWorkspaceProps) {
  useEffect(() => {
    if (toolId) {
      addRecentTool(toolId)
    }
  }, [toolId])

  return (
    <main className={cn('mx-auto max-w-3xl px-4 py-8 sm:py-10', className)}>
      <div className="mb-6">
        <Link
          to="/tools"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-gray-900 focus-visible:outline-none focus-visible:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Kembali ke Semua Tools</span>
        </Link>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          {title}
        </h1>
        <p className="mt-1.5 text-sm text-gray-600 sm:text-base">{description}</p>
      </div>

      <div className="space-y-6">{children}</div>
    </main>
  )
}
