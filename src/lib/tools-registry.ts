import {
  ArrowLeftRight,
  FileArchive,
  FileMinus,
  FilePlus,
  Image,
  ImageDown,
  KeyRound,
  QrCode,
  Type,
  WholeWord,
} from 'lucide-react'
import type { Tool } from '@/types'

export const TOOLS: Tool[] = [
  {
    id: 'merge-pdf',
    name: 'Merge PDF',
    description: 'Gabungkan beberapa file PDF menjadi satu dokumen.',
    category: 'pdf',
    path: '/tools/merge-pdf',
    icon: FilePlus,
    keywords: ['merge', 'gabung', 'pdf', 'combine', 'join'],
  },
  {
    id: 'split-pdf',
    name: 'Split PDF',
    description: 'Pisahkan halaman PDF sesuai pilihan Anda.',
    category: 'pdf',
    path: '/tools/split-pdf',
    icon: FileMinus,
    keywords: ['split', 'pisah', 'pdf', 'halaman', 'page'],
  },
  {
    id: 'compress-pdf',
    name: 'Compress PDF',
    description: 'Kurangi ukuran file PDF tanpa mengirim ke server.',
    category: 'pdf',
    path: '/tools/compress-pdf',
    icon: FileArchive,
    keywords: ['compress', 'kompres', 'pdf', 'kecilkan', 'ukuran', 'size'],
  },
  {
    id: 'jpg-to-png',
    name: 'JPG to PNG',
    description: 'Konversi gambar JPG ke format PNG.',
    category: 'image',
    path: '/tools/jpg-to-png',
    icon: ArrowLeftRight,
    keywords: ['jpg', 'jpeg', 'png', 'convert', 'konversi', 'gambar', 'image'],
  },
  {
    id: 'png-to-jpg',
    name: 'PNG to JPG',
    description: 'Konversi gambar PNG ke format JPG.',
    category: 'image',
    path: '/tools/png-to-jpg',
    icon: ArrowLeftRight,
    keywords: ['png', 'jpg', 'jpeg', 'convert', 'konversi', 'gambar', 'image'],
  },
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    description: 'Kurangi ukuran gambar dengan pengaturan kualitas.',
    category: 'image',
    path: '/tools/image-compressor',
    icon: ImageDown,
    keywords: ['compress', 'kompres', 'gambar', 'image', 'kecilkan', 'size', 'ukuran'],
  },
  {
    id: 'qr-generator',
    name: 'QR Code Generator',
    description: 'Buat QR Code dari URL atau teks apapun.',
    category: 'generator',
    path: '/tools/qr-generator',
    icon: QrCode,
    keywords: ['qr', 'qr code', 'barcode', 'url', 'link', 'generator'],
  },
  {
    id: 'password-generator',
    name: 'Password Generator',
    description: 'Buat password acak yang kuat secara kriptografis.',
    category: 'generator',
    path: '/tools/password-generator',
    icon: KeyRound,
    keywords: ['password', 'sandi', 'generator', 'random', 'acak', 'secure', 'aman'],
  },
  {
    id: 'word-counter',
    name: 'Word Counter',
    description: 'Hitung kata, karakter, kalimat, dan paragraf dalam teks.',
    category: 'utility',
    path: '/tools/word-counter',
    icon: WholeWord,
    keywords: ['word', 'kata', 'counter', 'hitung', 'karakter', 'character', 'text', 'teks'],
  },
  {
    id: 'text-case',
    name: 'Text Case Converter',
    description: 'Ubah teks ke UPPERCASE, lowercase, Title Case, atau Sentence case.',
    category: 'utility',
    path: '/tools/text-case',
    icon: Type,
    keywords: ['text', 'teks', 'case', 'uppercase', 'lowercase', 'title', 'sentence', 'konversi'],
  },
  {
    id: 'image-placeholder',
    name: 'Image Tools',
    description: 'Kompres dan konversi gambar langsung di browser.',
    category: 'image',
    path: '/tools/image-compressor',
    icon: Image,
    keywords: ['image', 'gambar'],
  },
]

export const TOOL_CATEGORIES = {
  pdf: { label: 'PDF Tools', color: 'text-red-600' },
  image: { label: 'Image Tools', color: 'text-blue-600' },
  generator: { label: 'Generator Tools', color: 'text-green-600' },
  utility: { label: 'Utility Tools', color: 'text-purple-600' },
} as const

// Unique tools only (no placeholder)
export const ALL_TOOLS = TOOLS.filter(t => t.id !== 'image-placeholder')

export const POPULAR_TOOL_IDS = [
  'merge-pdf',
  'image-compressor',
  'qr-generator',
  'compress-pdf',
  'password-generator',
  'word-counter',
]

export const POPULAR_TOOLS = ALL_TOOLS.filter(t => POPULAR_TOOL_IDS.includes(t.id))

export function getToolById(id: string): Tool | undefined {
  return ALL_TOOLS.find(t => t.id === id)
}

export function searchTools(query: string): Tool[] {
  const q = query.toLowerCase().trim()
  if (!q) return ALL_TOOLS
  return ALL_TOOLS.filter(
    t =>
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.keywords.some(k => k.includes(q)),
  )
}

export function getToolsByCategory(category: string): Tool[] {
  return ALL_TOOLS.filter(t => t.category === category)
}

