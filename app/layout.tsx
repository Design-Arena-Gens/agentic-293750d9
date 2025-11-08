import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nodi Verse Lead Research Agent',
  description: 'AI-powered lead research for premium creative brands',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
