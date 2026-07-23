import Image from "next/image"
import { Phone, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/gallery-1.png"
          alt="Close-up of intricate custom nail art designs"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/55 to-background/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/20 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-28 pb-16 md:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            District Heights, MD
          </span>

          <h1 className="mt-6 text-balance font-serif text-5xl font-semibold leading-[1.05] text-foreground sm:text-6xl md:text-7xl">
            Custom nail artistry, crafted with passion.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-foreground/75">
            From delicate hand-painted designs to bold, jeweled statement sets —
            your vision, brought to life by our skilled technicians.
          </p>

          <p className="mt-4 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Walk-ins Welcome &nbsp;|&nbsp; Phone Appointments Available
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="tel:+13017360001"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-primary px-7 py-4 text-base font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:scale-[1.03]"
            >
              <Phone className="h-5 w-5" />
              Call to Book: (301) 736-0001
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center justify-center rounded-full border border-foreground/20 bg-background/60 px-7 py-4 text-base font-medium text-foreground backdrop-blur-sm transition-colors hover:border-primary/50 hover:text-primary"
            >
              View Our Work
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
