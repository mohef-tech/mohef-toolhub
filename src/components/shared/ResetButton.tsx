import { cn } from '@/lib/utils'
import { RotateCcw } from 'lucide-react'

interface ResetButtonProps {
  onClick: () => void
  label?: string
  className?: string
}

export function ResetButton({ onClick, label = 'Reset', className }: ResetButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors',
        'hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
        className,
      )}
    >
      <RotateCcw className="h-4 w-4" aria-hidden="true" />
      {label}
    </button>
  )
}

