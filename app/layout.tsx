import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Advanced Age Calculator - Calculate Your Age Precisely',
  description: 'Calculate your age in years, months, days, hours, minutes, and seconds with our advanced age calculator. Beautiful UI with detailed insights.',
  keywords: 'age calculator, calculate age, age in days, age in hours, birth date calculator',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
