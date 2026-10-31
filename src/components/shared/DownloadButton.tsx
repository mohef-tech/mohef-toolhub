import { cn } from '@/lib/utils'
import { Download } from 'lucide-react'

interface DownloadButtonProps {
  onClick: () => void
  label?: string
  disabled?: boolean
  className?: string
}

export function DownloadButton({
  onClick,
  label = 'Unduh Hasil',
  disabled = false,
  className,
}: DownloadButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors',
        'hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      {label}
    </button>
  )
}

