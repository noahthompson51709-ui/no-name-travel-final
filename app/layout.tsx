import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { SiteNav } from '@/components/site-nav'
import { Toaster } from '@/components/ui/sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'No Name — Travel, together',
  description: 'No Name is a travel platform: share in-the-moment photos, drop custom map pins, plan trips, chat with an AI travel guide, shop essentials and vacation packages, and learn the local language.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background antialiased`}>
        <SiteNav />
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  )
}
