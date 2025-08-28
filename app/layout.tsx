import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-manrope',
})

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
      <body className={`antialiased ${manrope.variable}`}>{children}</body>
    </html>
  )
}
