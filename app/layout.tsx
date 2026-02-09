import type { Metadata, Viewport } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

export const metadata: Metadata = {
  title: 'Spanish Flashcards',
  description: 'Learn 2000 Spanish nouns and 300 idioms with flashcards',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Spanish Cards',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#E52421' },
    { media: '(prefers-color-scheme: dark)', color: '#0D0D0D' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className="bg-[#FFF5F5] dark:bg-[#0D0D0D] text-gray-900 dark:text-white min-h-screen transition-colors duration-300">
        <ThemeProvider>
          <main className="min-h-screen safe-top safe-bottom">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
