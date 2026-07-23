import {
  Hand,
  Footprints,
  Gem,
  Paintbrush,
  Sparkles,
  Scissors,
  Eye,
  Baby,
} from "lucide-react"

const SERVICES = [
  {
    icon: Hand,
    title: "Manicures",
    description:
      "Regular, gel, and deluxe manicures with shaping, cuticle grooming, massage, and long-lasting polish.",
    items: ["Classic Manicure", "Gel Manicure", "Deluxe Spa Manicure"],
  },
  {
    icon: Footprints,
    title: "Pedicures",
    description:
      "From basic spa care to our organic deluxe ritual with hot stone massage, masks, and hot towel wraps.",
    items: ["Spa Pedicure", "Paradise Pedicure", "Organic Deluxe Pedicure"],
  },
  {
    icon: Gem,
    title: "Custom Acrylics",
    description:
      "Full sets and fill-ins in classic, color, ombré, and pink & white — shaped exactly how you like them.",
    items: ["Acrylic Full Set & Fill", "Color Acrylic", "Ombré / Pink & White"],
  },
  {
    icon: Paintbrush,
    title: "Nail Art & Design",
    description:
      "Hand-painted art, French tips, 3D details, charms, and crystals tailored to your inspiration.",
    items: ["Custom Nail Art", "French Tip Design", "3D & Jeweled Accents"],
  },
  {
    icon: Sparkles,
    title: "Finishes & Add-Ons",
    description:
      "Elevate any set with specialty finishes and pampering add-on treatments.",
    items: ["Chrome", "Cat Eye", "Paraffin Wrap"],
  },
  {
    icon: Eye,
    title: "Beauty Care",
    description:
      "Complete your look with lash extensions and precise waxing services.",
    items: ["Eyelash Extensions", "Facial Waxing", "Brow Shaping"],
  },
  {
    icon: Scissors,
    title: "Waxing",
    description:
      "Gentle, professional waxing for smooth, clean results from brows to bikini.",
    items: ["Eyebrow & Lip", "Chin & Full Face", "Bikini"],
  },
  {
    icon: Baby,
    title: "Children's Services",
    description:
      "Sweet, gentle manicures and pedicures for our youngest guests (ages 10 & under).",
    items: ["Kids Manicure", "Kids Pedicure", "Polish Change"],
  },
]

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-secondary/40 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
            Our Services
          </p>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold text-foreground md:text-5xl">
            Everything for your hands, feet & beauty
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            A full menu of pampering treatments and custom nail services,
            performed by experienced technicians who care about the details.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="flex flex-col rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-border/60 pt-4">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-foreground/80"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center md:p-8">
          <p className="font-serif text-lg italic leading-relaxed text-foreground md:text-xl">
            &ldquo;Prices vary based on custom designs, lengths, and specific
            client requests. Please consult with your technician.&rdquo;
          </p>
        </div>
      </div>
    </section>
  )
}
