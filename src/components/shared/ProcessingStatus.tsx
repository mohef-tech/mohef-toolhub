import { cn } from '@/lib/utils'
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react'

interface ProcessingStatusProps {
  status: 'idle' | 'processing' | 'done' | 'error'
  progress?: number
  error?: string
  doneMessage?: string
}

export function ProcessingStatus({
  status,
  progress,
  error,
  doneMessage = 'Selesai! File siap diunduh.',
}: ProcessingStatusProps) {
  if (status === 'idle') return null

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex items-start gap-3 rounded-lg border p-4 text-sm',
        status === 'processing' && 'border-blue-200 bg-blue-50 text-blue-800',
        status === 'done' && 'border-green-200 bg-green-50 text-green-800',
        status === 'error' && 'border-red-200 bg-red-50 text-red-800',
      )}
    >
      {status === 'processing' && (
        <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
      )}
      {status === 'done' && (
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      {status === 'error' && (
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      )}

      <div className="flex-1">
        {status === 'processing' && (
          <>
            <p className="font-medium">Memproses...</p>
            {progress !== undefined && (
              <div className="mt-2">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-blue-200">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                    aria-valuenow={progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    role="progressbar"
                  />
                </div>
              </div>
            )}
          </>
        )}
        {status === 'done' && <p className="font-medium">{doneMessage}</p>}
        {status === 'error' && (
          <>
            <p className="font-medium">Terjadi kesalahan</p>
            {error && <p className="mt-0.5 text-red-700">{error}</p>}
          </>
        )}
      </div>
    </div>
  )
}

