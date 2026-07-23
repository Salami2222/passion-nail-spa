import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Passion Nail Spa | Custom Nail Art in District Heights, MD',
  description:
    'Passion Nail Spa in District Heights, MD specializes in high-quality custom nail designs, acrylics, manicures, and pedicures. Walk-ins welcome. Call to book: (301) 736-0001.',
  generator: 'v0.app',
  keywords: [
    'nail salon',
    'custom nail art',
    'acrylic nails',
    'manicure',
    'pedicure',
    'District Heights MD',
    'Passion Nail Spa',
  ],
  openGraph: {
    title: 'Passion Nail Spa | Custom Nail Art in District Heights, MD',
    description:
      'High-quality custom nail designs, acrylics, manicures, and pedicures. Walk-ins welcome.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f0ea',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`light ${cormorant.variable} ${jost.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
