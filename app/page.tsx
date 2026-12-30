import { ActionBar } from "@/components/action-bar"
import { Gallery } from "@/components/gallery"
import { Hero } from "@/components/hero"
import { LooksProvider } from "@/components/looks"
import { PolishPicker } from "@/components/polish-picker"
import { Services } from "@/components/services"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Story } from "@/components/story"
import { StructuredData } from "@/components/structured-data"
import { Visit } from "@/components/visit"

export default function Page() {
  return (
    <LooksProvider>
      <StructuredData />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <PolishPicker />
        <Gallery />
        <Services />
        <Story />
        <Visit />
      </main>
      <SiteFooter />
      <ActionBar />
    </LooksProvider>
  )
}
