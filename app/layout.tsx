import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '16pads',
  description: 'Free sound packs designed for pad controllers',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
