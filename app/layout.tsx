import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Figtree, Gloock } from "next/font/google"
import { SITE_URL } from "@/data/business"
import "./globals.css"

const gloock = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-gloock", display: "swap" })
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" })

const title = "Passion Nails Spa | Nail Salon in District Heights, MD"
const description =
  "Nail salon on Silver Hill Rd in District Heights, MD. Manicures, pedicures, acrylics and custom nail art. Walk in seven days a week or call (301) 736-0001."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Passion Nails Spa", locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title, description },
}

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#6d0c24",
  viewportFit: "cover",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${gloock.variable} ${figtree.variable}`}>
      <body>
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
