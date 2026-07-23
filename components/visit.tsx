import { MapPin, Clock, Phone, CreditCard, Navigation } from "lucide-react"

const HOURS = [
  { day: "Monday – Friday", time: "10:00 AM – 8:00 PM" },
  { day: "Saturday", time: "9:00 AM – 7:00 PM" },
  { day: "Sunday", time: "11:00 AM – 5:00 PM" },
]

const MAPS_URL =
  "https://maps.google.com/?q=5756+Silver+Hill+Rd,+District+Heights,+MD+20747"

export function Visit() {
  return (
    <section id="visit" className="scroll-mt-20 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
            Visit Us
          </p>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold text-foreground md:text-5xl">
            We can&apos;t wait to see you
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Location */}
          <div className="flex flex-col rounded-3xl border border-border/60 bg-card p-8 shadow-sm">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <MapPin className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-serif text-2xl font-semibold text-foreground">
              Our Location
            </h3>
            <address className="mt-2 not-italic leading-relaxed text-muted-foreground">
              5756 Silver Hill Rd
              <br />
              District Heights, MD 20747
            </address>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-transform hover:scale-[1.03]"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
            </a>

            <div className="mt-8 flex items-start gap-3 border-t border-border/60 pt-6">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  Call to Book
                </p>
                <a
                  href="tel:+13017360001"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  (301) 736-0001
                </a>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="flex flex-col rounded-3xl border border-border/60 bg-card p-8 shadow-sm">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 text-accent-foreground">
              <Clock className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-serif text-2xl font-semibold text-foreground">
              Hours of Operation
            </h3>
            <ul className="mt-4 divide-y divide-border/60">
              {HOURS.map((row) => (
                <li
                  key={row.day}
                  className="flex items-center justify-between py-3.5"
                >
                  <span className="font-medium text-foreground">{row.day}</span>
                  <span className="text-muted-foreground">{row.time}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent/10 p-4">
              <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-accent-foreground" />
              <p className="text-sm leading-relaxed text-foreground/80">
                Please note: all payments are processed{" "}
                <span className="font-medium text-foreground">in person</span>.
                We&apos;re unable to accept online payments at this time. Thank
                you for understanding!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
