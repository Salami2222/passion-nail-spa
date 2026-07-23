import { Phone, MapPin } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-secondary/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-12 text-center md:px-8">
        <div className="flex flex-col leading-none">
          <span className="font-serif text-2xl font-semibold tracking-wide text-foreground">
            Passion
          </span>
          <span className="text-[0.65rem] uppercase tracking-[0.35em] text-primary">
            Nail Spa
          </span>
        </div>

        <div className="flex flex-col items-center gap-2 text-sm text-muted-foreground sm:flex-row sm:gap-6">
          <a
            href="tel:+13017360001"
            className="inline-flex items-center gap-2 transition-colors hover:text-primary"
          >
            <Phone className="h-4 w-4" />
            (301) 736-0001
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            5756 Silver Hill Rd, District Heights, MD 20747
          </span>
        </div>

        <p className="text-xs text-muted-foreground/80">
          &copy; {new Date().getFullYear()} Passion Nail Spa. All rights
          reserved.
        </p>
      </div>
    </footer>
  )
}
