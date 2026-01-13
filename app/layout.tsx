import type { Metadata } from 'next'
import { Cantarell, Playfair_Display } from 'next/font/google'
import './globals.css'

const cantarell = Cantarell({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-cantarell',
})

const playfair = Playfair_Display({
  weight: ['400', '700', '900'],
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'RVU Fest - RV University',
  description: 'Annual festival of RV University',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cantarell.variable} ${playfair.variable}`}>
      <body className="bg-black text-[rgb(215,172,84)] min-h-screen">{children}</body>
    </html>
  )
}
