import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Gallery } from "@/components/gallery"
import { Services } from "@/components/services"
import { Visit } from "@/components/visit"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <Gallery />
      <Services />
      <Visit />
      <SiteFooter />
    </main>
  )
}
