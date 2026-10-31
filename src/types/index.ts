import type { LucideIcon } from 'lucide-react'

export type ToolCategory = 'pdf' | 'image' | 'generator' | 'utility'

export interface Tool {
  id: string
  name: string
  description: string
  category: ToolCategory
  path: string
  icon: LucideIcon
  keywords: string[]
}

export interface ProcessingState {
  status: 'idle' | 'processing' | 'done' | 'error'
  progress?: number
  error?: string
}

export interface FileWithPreview {
  file: File
  preview?: string
}

