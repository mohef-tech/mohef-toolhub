import { RootLayout } from '@/components/layout/RootLayout'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'tools',
        lazy: () => import('@/pages/ToolsPage').then(m => ({ Component: m.ToolsPage })),
      },
      {
        path: 'tools/merge-pdf',
        lazy: () => import('@/features/pdf/components/MergePdfPage').then(m => ({ Component: m.MergePdfPage })),
      },
      {
        path: 'tools/split-pdf',
        lazy: () => import('@/features/pdf/components/SplitPdfPage').then(m => ({ Component: m.SplitPdfPage })),
      },
      {
        path: 'tools/compress-pdf',
        lazy: () => import('@/features/pdf/components/CompressPdfPage').then(m => ({ Component: m.CompressPdfPage })),
      },
      {
        path: 'tools/jpg-to-png',
        lazy: () => import('@/features/image/components/JpgToPngPage').then(m => ({ Component: m.JpgToPngPage })),
      },
      {
        path: 'tools/png-to-jpg',
        lazy: () => import('@/features/image/components/PngToJpgPage').then(m => ({ Component: m.PngToJpgPage })),
      },
      {
        path: 'tools/image-compressor',
        lazy: () => import('@/features/image/components/ImageCompressorPage').then(m => ({ Component: m.ImageCompressorPage })),
      },
      {
        path: 'tools/qr-generator',
        lazy: () => import('@/features/generator/components/QrGeneratorPage').then(m => ({ Component: m.QrGeneratorPage })),
      },
      {
        path: 'tools/password-generator',
        lazy: () => import('@/features/generator/components/PasswordGeneratorPage').then(m => ({ Component: m.PasswordGeneratorPage })),
      },
      {
        path: 'tools/word-counter',
        lazy: () => import('@/features/utility/components/WordCounterPage').then(m => ({ Component: m.WordCounterPage })),
      },
      {
        path: 'tools/text-case',
        lazy: () => import('@/features/utility/components/TextCasePage').then(m => ({ Component: m.TextCasePage })),
      },
      {
        path: 'about',
        lazy: () => import('@/pages/AboutPage').then(m => ({ Component: m.AboutPage })),
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}

