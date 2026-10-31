import { cn } from '@/lib/utils'
import { Upload } from 'lucide-react'
import { useRef, useState } from 'react'

interface FileUploadProps {
  accept: string
  multiple?: boolean
  maxSizeMb?: number
  onFiles: (files: File[]) => void
  label?: string
  hint?: string
}

export function FileUpload({
  accept,
  multiple = false,
  maxSizeMb = 50,
  onFiles,
  label = 'Klik atau seret file ke sini',
  hint,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function validate(files: File[]): File[] | null {
    const maxBytes = maxSizeMb * 1024 * 1024
    const oversized = files.find(f => f.size > maxBytes)
    if (oversized) {
      setError(`File "${oversized.name}" melebihi batas ${maxSizeMb} MB.`)
      return null
    }
    setError(null)
    return files
  }

  function handleFiles(raw: FileList | null) {
    if (!raw || raw.length === 0) return
    const files = Array.from(raw)
    const valid = validate(files)
    if (valid) onFiles(valid)
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  return (
    <div className="space-y-2">
      <div
        role="button"
        tabIndex={0}
        aria-label={label}
        onClick={() => inputRef.current?.click()}
        onKeyDown={e => e.key === 'Enter' || e.key === ' ' ? inputRef.current?.click() : undefined}
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          'flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-10 transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
          dragging
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50/50',
        )}
      >
        <Upload className="h-8 w-8 text-gray-400" aria-hidden="true" />
        <div className="text-center">
          <p className="text-sm font-medium text-gray-700">{label}</p>
          {hint && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
          <p className="mt-1 text-xs text-gray-400">Maks. {maxSizeMb} MB per file</p>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="sr-only"
        aria-hidden="true"
        onChange={e => handleFiles(e.target.files)}
      />

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

