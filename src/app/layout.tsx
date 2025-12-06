import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingCTA from '@/components/ui/FloatingCTA'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Gift Tech - Premium Phones, Gadgets & Expert Repairs',
  description: 'Your trusted destination for authentic smartphones, accessories, and professional repair services in Nigeria. Fast delivery, warranty included.',
  keywords: 'phones, smartphones, gadgets, phone repair, accessories, Nigeria, iPhone, Samsung, screen repair',
  openGraph: {
    title: 'Gift Tech - Premium Phones, Gadgets & Expert Repairs',
    description: 'Your trusted destination for authentic smartphones and professional repair services.',
    type: 'website',
    locale: 'en_NG',
    siteName: 'Gift Tech',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  )
}

